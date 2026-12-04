import assert from 'node:assert/strict';
import test from 'node:test';
import { speakWithLive } from '../worker/live.mjs';
import { runOpenConversation } from '../worker/openai.mjs';
import { fromBase64, toBase64 } from '../docs/wav.js';

const PCM_PER_MS = 48;
const REPLY = '麋鹿會吃地衣和嫩枝喔。';

function liveFixture(afterClose = () => {}, { holdFinalization = false } = {}) {
  const socket = new EventTarget();
  let resolveReady;
  const ready = new Promise((resolve) => { resolveReady = resolve; });
  const state = { audioMs: 0, closeAt: null, session: null };
  const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));

  function audio(milliseconds, level = 0) {
    const pcm = new Uint8Array(milliseconds * PCM_PER_MS);
    const samples = new DataView(pcm.buffer);
    for (let i = 0; level && i < pcm.length; i += 2) samples.setInt16(i, (i % 4) ? level : -level, true);
    state.audioMs += milliseconds;
    emit({ type: 'session.output_audio.delta', delta: toBase64(pcm) });
  }

  function caption(text, times = { start_ms: 100, end_ms: 350 }) {
    emit({ type: 'session.output_transcript.delta', delta: text, ...times });
  }

  function finalize(reason = 'close_requested') {
    emit({ type: 'session.closed', reason, usage: { seconds: 3 } });
  }

  socket.accept = () => {};
  socket.close = () => {};
  socket.send = (raw) => {
    const event = JSON.parse(raw);
    if (event.type === 'session.start') {
      state.session = event.session;
      queueMicrotask(() => emit({ type: 'session.started', session: event.session }));
    } else if (event.type === 'session.input_audio.append') {
      resolveReady();
    } else {
      assert.equal(event.type, 'session.close');
      assert.equal(state.closeAt, null);
      state.closeAt = state.audioMs;
      queueMicrotask(() => {
        afterClose({ audio, caption });
        if (!holdFinalization) finalize();
      });
    }
  };
  return { ready, response: { status: 101, webSocket: socket }, audio, caption, finalize, state };
}

async function driveLive(drive, afterClose, options = {}) {
  const fixture = liveFixture(afterClose);
  const reply = speakWithLive(async () => fixture.response, { instructions: 'test', input: [], ...options });
  await fixture.ready;
  drive(fixture);
  for (let i = 0; fixture.state.closeAt === null && i < 15; i++) fixture.audio(100);
  assert.notEqual(fixture.state.closeAt, null);
  return { result: await reply, closeAt: fixture.state.closeAt };
}

test('a settled, timed, single sentence closes after 600 ms of quiet PCM', async () => {
  const { result, closeAt } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption(REPLY);
  });
  assert.equal(closeAt - 320, 600);
  assert.equal(result.transcript, REPLY);
  assert.ok(result.audio);
  assert.equal(result.cost, 2500);
});

test('a long internal pause and a late terminal delta do not cut off the neighboring word', async () => {
  const { result, closeAt } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption('麋鹿會吃地衣', { start_ms: 100, end_ms: 260 });
    audio(490);
    caption('和嫩枝喔。', { start_ms: 380, end_ms: 550 });
    audio(270);
    audio(180, 1400);
  });
  assert.equal(closeAt - 1260, 600);
  assert.equal(result.transcript, REPLY);
  const samples = fromBase64(result.audio);
  assert.equal(Math.abs(new DataView(samples.buffer, samples.byteOffset).getInt16(44 + 1255 * PCM_PER_MS, true)), 1400);
});

test('a half-second pause after punctuation leaves room for a second part of the answer', async () => {
  const first = '故事裡的麋鹿會飛。';
  const second = '真的麋鹿只會奔跑。';
  const { result } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption(first);
    audio(500);
    caption(second, { start_ms: 380, end_ms: 680 });
    audio(320, 2000);
  });
  assert.equal(result.transcript, first + second);
  assert.ok(result.audio);
});

test('the supplement keeps verified speech across a longer pause at its last phrase', async () => {
  const first = '那時激素會改變。';
  const ending = '鹿角就鬆了。';
  const { result } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption(first);
    audio(700);
    audio(260, 1600);
    caption(ending, { start_ms: 1000, end_ms: 1280 });
  }, undefined, { shortReplyTail: false });
  assert.equal(result.transcript, first + ending);
  assert.ok(result.audio);
});

test('unpunctuated or untimed speech keeps the corresponding conservative quiet window', async () => {
  for (const [text, timestamps, expected] of [
    [REPLY.slice(0, -1), { start_ms: 100, end_ms: 350 }, 1300],
    [REPLY, {}, 900],
    ['麋鹿會吃地衣。牠們也會吃嫩枝。', { start_ms: 100, end_ms: 350 }, 900],
  ]) {
    const { result, closeAt } = await driveLive(({ audio, caption }) => {
      audio(320, 2000);
      caption(text, timestamps);
    });
    assert.equal(closeAt - 320, expected);
    assert.equal(result.transcript, text);
    assert.ok(result.audio);
  }
});

test('in-flight speech after session.close invalidates the early end but keeps final usage', async () => {
  const { result } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption(REPLY);
  }, ({ audio }) => audio(110, 1800));
  assert.equal(Boolean(result.audio), false);
  assert.equal(result.transcript, '');
  assert.equal(result.cost, 2500);
  assert.equal(result.blocked, false);
});

test('untranscribed speech after a stable sentence and pause is not played', async () => {
  const { result, closeAt } = await driveLive(({ audio, caption }) => {
    audio(320, 2000);
    caption(REPLY);
    audio(450);
    audio(190, 1600);
  });
  assert.equal(closeAt - 960, 1300);
  assert.equal(result.transcript, '');
  assert.equal(Boolean(result.audio), false);
  assert.equal(result.cost, 2500);
});

test('first turn plays the reviewed words when Cedar leaves out the requested name', async () => {
  const fixture = liveFixture();
  const moderation = [];
  let liveCalls = 0;
  let finishModeration;
  let beginModeration;
  let released = false;
  const reviewPending = new Promise((resolve) => { beginModeration = resolve; });
  const approve = new Promise((resolve) => { finishModeration = resolve; });
  const question = '麋鹿在冬天吃什麼？';
  const turn = runOpenConversation({
    apiKey: 'test', question, history: [],
    fetchImpl: async (url, request) => {
      if (new URL(url).pathname.endsWith('/moderations')) {
        const { input } = JSON.parse(request.body);
        moderation.push(input);
        if (moderation.length === 2) {
          beginModeration();
          await approve;
        }
        return Response.json({ results: input.map(() => ({ flagged: false })) });
      }
      liveCalls++;
      assert.deepEqual(moderation, [[question]]);
      return fixture.response;
    },
  }).then((value) => { released = true; return value; });
  await fixture.ready;
  fixture.audio(340, 2100);
  fixture.caption(REPLY);
  for (let i = 0; fixture.state.closeAt === null && i < 15; i++) fixture.audio(100);
  await reviewPending;
  assert.equal(released, false);
  finishModeration();
  const result = await turn;
  assert.equal(liveCalls, 1);
  assert.deepEqual(moderation, [[question], [REPLY]]);
  assert.equal(result.reply, REPLY);
  assert.ok(result.audio);
  assert.match(fixture.state.session.instructions, /4 到 7 字/);
  assert.match(fixture.state.session.instructions, /小萊姆/);
});

function turnFixture({ afterClose, holdFinalization, review = () => Response.json({ results: [{ flagged: false }] }) }) {
  const fixture = liveFixture(afterClose, { holdFinalization });
  const question = '麋鹿在冬天吃什麼？';
  const moderation = [];
  const timings = [];
  let released = false;
  const turn = runOpenConversation({
    apiKey: 'test', question, history: [], onTiming: (phase) => timings.push(phase),
    fetchImpl: async (url, request) => {
      if (!new URL(url).pathname.endsWith('/moderations')) return fixture.response;
      const { input } = JSON.parse(request.body);
      moderation.push(input);
      return review(input[0], moderation.length);
    },
  }).then((value) => { released = true; return value; });

  async function say(text = REPLY) {
    await fixture.ready;
    fixture.audio(320, 2200);
    fixture.caption(text);
    for (let i = 0; fixture.state.closeAt === null && i < 15; i++) fixture.audio(100);
    await new Promise((resolve) => setImmediate(resolve));
    assert.notEqual(fixture.state.closeAt, null);
  }

  return { question, fixture, say, turn, moderation, timings, released: () => released };
}

test('a reply that has not started closes after six seconds and can be requested again', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  const trial = turnFixture({
    afterClose: ({ audio, caption }) => {
      audio(320, 2_200);
      caption(REPLY);
    },
  });
  await trial.fixture.ready;
  t.mock.timers.tick(5_900);
  assert.equal(trial.fixture.state.closeAt, null);
  t.mock.timers.tick(100);
  const closeAt = trial.fixture.state.closeAt;
  if (closeAt === null) t.mock.timers.tick(18_000);
  const result = await trial.turn;
  assert.equal(closeAt, 0);
  assert.equal(result.retryVoice, true);
  assert.equal(result.audio, null);
  assert.equal(result.cost, 2500);
  assert.deepEqual(trial.moderation, [[trial.question]]);
});

test('reply audio that starts in time can finish beyond the six-second start deadline', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  const trial = turnFixture({});
  await trial.fixture.ready;
  t.mock.timers.tick(5_800);
  trial.fixture.audio(320, 2_200);
  t.mock.timers.tick(400);
  assert.equal(trial.fixture.state.closeAt, null);
  await trial.say();
  const result = await trial.turn;
  assert.equal(result.retryVoice, undefined);
  assert.equal(result.reply, REPLY);
  assert.ok(result.audio);
});

test('a stable sentence is reviewed once while the connection is still finalizing', async () => {
  const trial = turnFixture({ holdFinalization: true });
  await trial.say();
  const beforeFinalization = trial.moderation.slice();
  const releasedEarly = trial.released();
  trial.fixture.finalize();
  const result = await trial.turn;

  assert.deepEqual(beforeFinalization, [[trial.question], [REPLY]]);
  assert.equal(releasedEarly, false);
  assert.deepEqual(trial.moderation, beforeFinalization);
  assert.equal(result.reply, REPLY);
  assert.ok(result.audio);
  assert.equal(result.cost, 2500);
  assert.ok(trial.timings.indexOf('moderate-output-prefetch') < trial.timings.indexOf('live-finalize'));
  assert.match(trial.fixture.state.session.input.at(-1).content[0].text, /4 到 7 字/);
});

test('the complete sentence starts review during audio generation while playback still waits for finalization', async () => {
  const trial = turnFixture({ holdFinalization: true });
  await trial.fixture.ready;
  trial.fixture.audio(320, 2200);
  trial.fixture.caption(REPLY);
  const duringSpeech = trial.moderation.slice();
  assert.equal(trial.fixture.state.closeAt, null);
  trial.fixture.audio(260, 1700);
  for (let i = 0; trial.fixture.state.closeAt === null && i < 15; i++) trial.fixture.audio(100);
  const releasedEarly = trial.released();
  trial.fixture.finalize();
  const result = await trial.turn;

  assert.deepEqual(duringSpeech, [[trial.question], [REPLY]]);
  assert.equal(releasedEarly, false);
  assert.deepEqual(trial.moderation, duringSpeech);
  const pcm = fromBase64(result.audio);
  assert.equal(Math.abs(new DataView(pcm.buffer, pcm.byteOffset).getInt16(44 + 575 * PCM_PER_MS, true)), 1700);
});

test('a different final transcript is reviewed verbatim despite an approved earlier candidate', async () => {
  const trial = turnFixture({
    afterClose: ({ caption }) => caption('！', { start_ms: 350, end_ms: 370 }),
    review: (text) => Response.json({ results: [{ flagged: text === `${REPLY}！` }] }),
  });
  await trial.say();
  const result = await trial.turn;
  assert.deepEqual(trial.moderation, [[trial.question], [REPLY], [`${REPLY}！`]]);
  assert.equal(result.endSession, true);
  assert.equal(Boolean(result.audio), false);
});

test('a prefetched approval cannot release audio when the session blocks or more speech arrives', async () => {
  for (const [reason, afterClose, endSession] of [
    ['content', undefined, true],
    ['close_requested', ({ audio }) => audio(110, 2000), false],
    ['close_requested', ({ caption }) => caption('還要多說一句', { start_ms: 350, end_ms: 470 }), false],
  ]) {
    const trial = turnFixture({ holdFinalization: true, afterClose });
    await trial.say();
    trial.fixture.finalize(reason);
    const result = await trial.turn;
    assert.deepEqual(trial.moderation, [[trial.question], [REPLY]]);
    assert.equal(Boolean(result.audio), false);
    assert.equal(result.endSession, endSession);
    assert.equal(result.cost, 2500);
    assert.notEqual(result.reply, REPLY);
  }
});

test('a failed output review rejects the turn without retrying the same final text', async () => {
  const trial = turnFixture({
    holdFinalization: true,
    review: (_text, call) => call > 1
      ? new Response(null, { status: 502 })
      : Response.json({ results: [{ flagged: false }] }),
  });
  const rejected = assert.rejects(trial.turn, /OpenAI HTTP 502/);
  await trial.say();
  const beforeFinalization = trial.moderation.slice();
  trial.fixture.finalize();
  await rejected;
  assert.deepEqual(beforeFinalization, [[trial.question], [REPLY]]);
  assert.deepEqual(trial.moderation, beforeFinalization);
});
