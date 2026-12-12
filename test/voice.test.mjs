import assert from 'node:assert/strict';
import test from 'node:test';
import { SantaBudget, APPLICATION_LIMIT } from '../worker/budget.mjs';
import { cleanWords, TURN_RESERVATION } from '../worker/openai.mjs';
import { createWorker } from '../worker/worker.mjs';
import { MAX_RECORD_SECONDS, RECORD_RATE, fromBase64, toBase64 } from '../docs/wav.js';
import * as capture from '../docs/voice-recorder.js';
import { heardTopic } from '../docs/voice-keywords.js';

const ORIGIN = 'https://ulis0701-del.github.io';
const TEST_KEY = 'fixture-provider-key-for-local-tests';
const SANTA = '你喜歡麋鹿呀。牠的腳印像什麼呢？';
const samples48k = Float32Array.from({ length: 48_000 }, (_, i) => Math.sin(i * 0.04) * 0.15);
const captured = toBase64(new Uint8Array(16_000));
const TOPIC_PATH = 'public-voice/turn';
const OPEN_CHAT_PATH = 'open-chat/turn';
const FIRST_TOPIC = { topic: 'reindeer', recent: [] };
const LIVE_PATH = '/v1/live/sessions';
const quietPcm = toBase64(new Uint8Array(4_800));
const voicedPcm = toBase64(new Uint8Array(Int16Array.from({ length: 2_400 },
  (_, i) => Math.round(4_000 * Math.sin(i * .07))).buffer));

function ledger(total = 0) {
  const budget = new Map([['total', total]]);
  let tail = Promise.resolve();
  const storage = {
    transaction(task) {
      const transaction = tail.then(async () => {
        const pending = new Map(budget);
        const ok = await task({
          get: (key) => pending.get(key),
          put: (key, value) => pending.set(key, value),
          delete: (key) => pending.delete(key),
        });
        budget.clear();
        for (const [key, value] of pending) budget.set(key, value);
        return ok;
      });
      tail = transaction.catch(() => {});
      return transaction;
    },
  };
  const object = new SantaBudget({ storage });
  const stub = { fetch: (url, options) => object.fetch(new Request(url, options)) };
  const binding = { idFromName: (name) => name, get: () => stub };
  return { budget, binding, stub };
}

function providerFixture({
  flaggedInput = false, flaggedOutput = false, outage = false, noTranscript = false, replyText = SANTA,
  usageSeconds = 3, loseFinalUsage = false,
} = {}) {
  const calls = [];
  let capturedRequest;
  function fakeVoice() {
    const socket = new EventTarget();
    const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    let startedSpeaking = false;
    socket.accept = () => {};
    socket.close = () => {};
    socket.send = (raw) => {
      const event = JSON.parse(raw);
      if (event.type === 'session.start') {
        capturedRequest = event.session;
        assert.equal(event.session.model, 'gpt-live-1.1');
        assert.equal(event.session.store, false);
        assert.deepEqual(event.session.audio, {
          format: { type: 'audio/pcm', rate: 24_000 }, output: { voice: 'cedar' },
        });
        assert.deepEqual(event.session.delegation, { type: 'client' });
        queueMicrotask(() => emit({ type: 'session.started', session: event.session }));
      } else if (event.type === 'session.input_audio.append') {
        assert.equal(event.audio, quietPcm);
        if (startedSpeaking) return;
        startedSpeaking = true;
        queueMicrotask(() => {
          if (!noTranscript) {
            emit({ type: 'session.output_transcript.delta', delta: replyText.slice(0, 6), start_ms: 100, end_ms: 200 });
          }
          emit({ type: 'session.output_audio.delta', delta: voicedPcm });
          if (!noTranscript) {
            emit({ type: 'session.output_transcript.delta', delta: replyText.slice(6), start_ms: 200, end_ms: 400 });
          }
          for (let i = 0; i < 15; i++) emit({ type: 'session.output_audio.delta', delta: quietPcm });
        });
      } else {
        assert.equal(event.type, 'session.close');
        queueMicrotask(() => {
          if (loseFinalUsage) socket.dispatchEvent(new Event('close'));
          else emit({ type: 'session.closed', reason: 'close_requested', usage: { seconds: usageSeconds } });
        });
      }
    };
    return { status: 101, webSocket: socket };
  }
  const fetchImpl = async (url, request) => {
    assert.equal(request.headers.get('Authorization'), `Bearer ${TEST_KEY}`);
    assert.equal(request.redirect, 'manual');
    const path = new URL(url).pathname;
    calls.push(path);
    if (path.endsWith('/moderations')) {
      const { input } = JSON.parse(request.body);
      const flagged = capturedRequest ? flaggedOutput : flaggedInput;
      return Response.json({ results: input.map(() => ({ flagged })) });
    }
    if (path === LIVE_PATH) {
      assert.equal(new URL(url).search, '');
      assert.equal(request.headers.get('Upgrade'), 'websocket');
      return outage ? new Response(null, { status: 502 }) : fakeVoice();
    }
    throw new Error(`Unexpected provider call ${path}`);
  };
  return { calls, fetchImpl, chat: () => capturedRequest };
}

function setup(options = {}) {
  const book = ledger(options.total);
  const fixture = providerFixture(options);
  const handler = createWorker(fixture);
  const rateChecks = [];
  const env = {
    SITE_ORIGIN: ORIGIN, OPENAI_API_KEY: options.noKey ? undefined : TEST_KEY,
    TOPIC_VOICE_ENABLED: options.disabled ? 'false' : 'true', BUDGET: book.binding,
    OPEN_CHAT_ENABLED: options.openChat ? 'true' : 'false',
    OPEN_CHAT_REALTIME_ENABLED: String(Boolean(options.realtime)),
    VOICE_RATE_LIMITER: { limit: async ({ key }) => {
      rateChecks.push(key);
      return { success: !options.rateLimited };
    } },
  };
  function request(path, { method = 'POST', body = {}, origin = ORIGIN } = {}) {
    return handler.fetch(new Request(`https://worker.example/${path}`, {
      method, headers: { Origin: origin, 'CF-Connecting-IP': '192.0.2.10', 'Content-Type': 'application/json' },
      body: ['GET', 'OPTIONS'].includes(method) ? undefined : JSON.stringify(body),
    }), env);
  }
  return { request, book, fixture, rateChecks };
}

test('44.1/48 kHz audio is resampled to bounded PCM for in-browser recognition', () => {
  const clip = capture.resampleSpeech([samples48k], 48_000);
  assert.ok(clip instanceof Float32Array);
  assert.equal(clip.length, RECORD_RATE);
  const clip44k = capture.resampleSpeech([new Float32Array(44_100).fill(.04)], 44_100);
  assert.equal(clip44k.length, clip.length);
  assert.ok(Math.abs(clip44k[8_000] - .04) < 1e-5);
  const long = new Float32Array(RECORD_RATE * (MAX_RECORD_SECONDS + 1)).fill(1.5);
  const trimmed = capture.resampleSpeech([long], RECORD_RATE);
  assert.equal(trimmed.length, RECORD_RATE * MAX_RECORD_SECONDS);
  assert.equal(trimmed[0], 1);
  assert.equal(capture.resampleSpeech([new Float32Array(RECORD_RATE * 11)], RECORD_RATE, 18).length,
    RECORD_RATE * 11);
});

test('topic selection skips private or unknown phrases and interprets food as a reindeer follow-up', () => {
  assert.equal(heardTopic(['reindeer'], []), 'reindeer');
  assert.equal(heardTopic(['snow', 'reindeer_food'], ['reindeer']), 'reindeer_food');
  assert.equal(heardTopic(['reindeer_food'], ['snow']), null);
  assert.equal(heardTopic(['private', 'reindeer'], ['reindeer']), null);
  assert.equal(heardTopic(['句子的原文', 'constructor'], []), null);
});

test('a specific question takes precedence over the subject or greeting', () => {
  assert.equal(heardTopic(['reindeer', 'reindeer_flight'], []), 'reindeer_flight');
  assert.equal(heardTopic(['reindeer_flight'], ['reindeer_food']), 'reindeer_flight');
  assert.equal(heardTopic(['reindeer', 'question', 'reindeer_antlers'], []), 'reindeer_antlers');
  assert.equal(heardTopic(['hello', 'santa_home'], []), 'santa_home');
  assert.equal(heardTopic(['christmas', 'date_question'], []), 'christmas_date');
  assert.equal(heardTopic(['sleigh_team', 'sleigh'], []), 'sleigh_team');
});

test('unclear questions do not become generic replies about nearby or earlier subjects', () => {
  assert.equal(heardTopic(['sleigh', 'question'], []), null);
  assert.equal(heardTopic(['reindeer_flight'], []), null);
  assert.equal(heardTopic(['tree', 'reindeer_flight'], ['reindeer']), null);
  assert.equal(heardTopic(['hello', 'date_question'], []), null);
  assert.equal(heardTopic(['private', 'santa_home'], []), null);
  assert.equal(heardTopic(['hello', 'tree'], []), 'tree');
});

test('the public topic service switches on without a passcode and leaves the old routes closed', async () => {
  const locked = setup({ disabled: true });
  assert.deepEqual(await (await locked.request('public-voice/status', { method: 'GET' })).json(), { available: false });
  assert.equal((await locked.request(TOPIC_PATH, { body: FIRST_TOPIC })).status, 503);
  assert.equal(locked.fixture.calls.length, 0);
  const enabled = setup();
  assert.deepEqual(await (await enabled.request('public-voice/status', { method: 'GET' })).json(), { available: true });
  assert.deepEqual(await (await enabled.request('topics/status', { method: 'GET' })).json(), { available: false });
  assert.deepEqual(await (await enabled.request('status', { method: 'GET' })).json(), { available: false });
  assert.equal((await enabled.request('turn', { body: { audio: captured } })).status, 404);
  assert.equal((await enabled.request(TOPIC_PATH, { origin: 'https://else.example' })).status, 403);
  assert.equal((await enabled.request('topics/access')).status, 404);
  assert.equal((await enabled.request('topics/turn', { body: FIRST_TOPIC })).status, 404);
  assert.equal(enabled.fixture.calls.length, 0);
  assert.equal(enabled.book.budget.get('total'), 0);
});

test('recordings, quotations, unlisted topics and oversized history never reach a provider or spend budget', async () => {
  const app = setup();
  for (const body of [
    { ...FIRST_TOPIC, audio: captured }, { ...FIRST_TOPIC, transcript: '私密的原句' },
    { topic: '麋鹿', recent: [] }, { topic: '__proto__', recent: [] },
    { topic: 'reindeer', recent: ['我叫測試娃'] }, { topic: 'reindeer', recent: Array(4).fill('snow') },
    { topic: 'reindeer' }, { topic: null, recent: [] }, FIRST_TOPIC.topic,
  ]) {
    assert.equal((await app.request(TOPIC_PATH, { body })).status, 400);
  }
  assert.deepEqual(app.fixture.calls, []);
  assert.deepEqual(app.rateChecks, []);
  assert.equal(app.book.budget.get('total'), 0);
});

test('excess public requests cannot reserve budget or reach OpenAI', async () => {
  const app = setup({ rateLimited: true });
  const response = await app.request(TOPIC_PATH, { body: FIRST_TOPIC });
  assert.equal(response.status, 429);
  assert.equal((await response.json()).error, 'rate_limit');
  assert.deepEqual(app.rateChecks, ['192.0.2.10']);
  assert.equal(app.book.budget.get('total'), 0);
  assert.deepEqual(app.fixture.calls, []);
});

test('production text and topic turns both select Realtime and never change voices on an outage', async () => {
  for (const [path, body] of [[TOPIC_PATH, FIRST_TOPIC], [OPEN_CHAT_PATH, {question:'我想看下雪。',history:[]}]]) {
    const app = setup({ openChat: true, realtime: true });
    // The fixture deliberately does not host Realtime. Do not retry on Live.
    const response = await app.request(path, { body });
    assert.equal(response.status, 503);
    assert.equal(app.fixture.calls.at(-1), '/v1/realtime');
    assert.equal(app.fixture.calls.includes(LIVE_PATH), false);
  }
});

test('when Realtime is disabled, fixed topics use GPT-Live and return moderated transcripts with Cedar audio', async () => {
  const app = setup();
  assert.equal((await app.request(TOPIC_PATH, { body: FIRST_TOPIC })).status, 200);
  const answer = await app.request(TOPIC_PATH, { body: { topic: 'reindeer_food', recent: ['reindeer'] } });
  assert.equal(answer.status, 200);
  const data = await answer.json();
  assert.equal(data.reply, SANTA);
  assert.equal('transcript' in data, false);
  assert.equal(new DataView(fromBase64(data.audio).buffer).getUint32(24, true), 24_000);
  const chat = app.fixture.chat();
  assert.equal(chat.model, 'gpt-live-1.1');
  assert.match(chat.instructions, /麋鹿.*地衣/);
  assert.deepEqual(app.fixture.calls, Array(2).fill([LIVE_PATH, '/v1/moderations']).flat());
  assert.equal(app.book.budget.get('total'), 5_000);
  assert.equal(app.book.budget.size, 1);
});

test('an empty Live transcript falls back to approved topic text without playing unreviewed audio', async () => {
  const app = setup({ noTranscript: true });
  const body = { topic: 'reindeer_flight', recent: ['reindeer_food'] };
  const response = await app.request(TOPIC_PATH, { body });
  assert.equal(response.status, 200);
  const { reply, audio } = await response.json();
  assert.match(reply, /^魔法.*飛起來.*真正的麋鹿不會飛/);
  assert.equal(audio, null);
  assert.deepEqual(app.fixture.calls, [LIVE_PATH]);
});

test('flagged output gives a grown-up safety reply', async () => {
  const app = setup({ flaggedOutput: true });
  const answer = await app.request(TOPIC_PATH, { body: FIRST_TOPIC });
  const data = await answer.json();
  assert.equal(data.endSession, true);
  assert.match(data.reply, /信任的大人/);
  assert.equal(data.audio, null);
});

test('speech with unapproved details is withheld rather than playing the original audio', async () => {
  const app = setup({ replyText: '我的學校叫測試國小。' });
  const answer = await app.request(TOPIC_PATH, { body: FIRST_TOPIC });
  const data = await answer.json();
  assert.doesNotMatch(data.reply, /測試國小/);
  assert.equal(data.audio, null);
});

test('budget is reserved before any provider calls, including under simultaneous requests', async () => {
  const app = setup({ total: APPLICATION_LIMIT - TURN_RESERVATION });
  const turns = await Promise.all(Array.from({ length: 8 }, () => app.request(TOPIC_PATH, { body: FIRST_TOPIC })));
  assert.equal(turns.filter((response) => response.status === 200).length, 1);
  assert.equal(turns.filter((response) => response.status === 429).length, 7);
  assert.equal(app.fixture.calls.filter((path) => path === LIVE_PATH).length, 1);
  assert.ok(app.book.budget.get('total') <= APPLICATION_LIMIT);
});

test('unconfirmed provider failure is charged at the reserved amount with no paid retry', async () => {
  const app = setup({ outage: true });
  const response = await app.request(TOPIC_PATH, { body: FIRST_TOPIC });
  assert.equal(response.status, 503);
  assert.equal(app.book.budget.get('total'), TURN_RESERVATION);
  assert.deepEqual(app.fixture.calls, [LIVE_PATH]);
});

test('a complete reply can play after an unconfirmed close while its full cost stays reserved', async () => {
  const app = setup({ loseFinalUsage: true });
  const result = await (await app.request(TOPIC_PATH, { body: FIRST_TOPIC })).json();
  assert.ok(result.audio);
  assert.equal(app.book.budget.get('total'), TURN_RESERVATION);
});

test('obvious contact information is stripped while subsequent story details are kept', () => {
  const result = cleanWords('我住在某巷三號，我喜歡雪。電話是 0912-345-678。', 112);
  assert.ok(!result.includes('某巷'));
  assert.ok(!result.includes('0912'));
  assert.ok(result.includes('我喜歡雪'));
  const story = cleanWords('我住在測試路六號。這裡有白白的雪。', 56, { asSanta: true });
  assert.match(story, /北極/);
  assert.doesNotMatch(story, /測試路/);
});

test('adult free conversation uses the existing key only when its route is enabled', async () => {
  for (const options of [{}, { openChat: true, noKey: true }]) {
    const app = setup(options);
    assert.deepEqual(await (await app.request('open-chat/status', { method: 'GET' })).json(), { available: false });
    assert.equal((await app.request(OPEN_CHAT_PATH, { body: { question: '彩虹怎麼來？', history: [] } })).status, 503);
    assert.equal(app.fixture.calls.length, 0);
    assert.equal(app.book.budget.get('total'), 0);
  }
  const app = setup({ openChat: true });
  assert.deepEqual(await (await app.request('open-chat/status', { method: 'GET' })).json(), { available: true });
});

test('an arbitrary question and recent text context reach the same GPT-Live session that speaks', async () => {
  const app = setup({ openChat: true });
  const body = {
    question: '那為什麼雨後比較容易看見？',
    history: [{ question: '彩虹怎麼來？', reply: '陽光穿過空中的小水滴，就可能出現彩虹喔！' }],
  };
  const response = await app.request(OPEN_CHAT_PATH, { body });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Access-Control-Expose-Headers'), 'Server-Timing');
  const timing = response.headers.get('Server-Timing');
  for (const phase of ['moderate-input', 'live-connect', 'live-start', 'live-first-voice', 'live-output',
    'live-finalize', 'moderate-output', 'rate-check', 'budget-reserve', 'budget-settle', 'worker-total']) {
    assert.match(timing, new RegExp(`(?:^|, )${phase};dur=\\d+(?:,|$)`));
  }
  const result = await response.json();
  assert.ok(result.reply && result.audio);
  const request = app.fixture.chat();
  assert.equal(request.model, 'gpt-live-1.1');
  assert.deepEqual(request.input.filter((item) => item.role !== 'developer').map((item) => [item.role, item.content[0].text]), [
    ['user', body.history[0].question], ['assistant', body.history[0].reply], ['user', body.question],
  ]);
  assert.deepEqual(app.fixture.calls, ['/v1/moderations', LIVE_PATH, '/v1/moderations']);
});

test('explicit elaboration uses a different voice instruction while ordinary questions stay brief', async () => {
  for (const [question, expected] of [
    ['請詳細說說我是怎麼找到這裡的？', /詳細.*一句.*具體細節/u],
    ['麋鹿冬天吃什麼？', /直接說一句.*4 到 7 字/u],
    ['不用多說一點，告訴我麋鹿吃什麼就好。', /直接說一句.*4 到 7 字/u],
  ]) {
    const app = setup({ openChat: true, replyText: '雪地上有腳印。你找到木屋後，自己敲了門。' });
    const answer = await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } });
    assert.equal(answer.status, 200);
    assert.ok((await answer.json()).audio);
    assert.match(app.fixture.chat().input.at(-1).content[0].text, expected);
  }
});

test('a complete reviewed reply over 56 characters keeps its audio and can be used in the next turn', async () => {
  const replyText = '你先從村口出發，看見雪地上有一串腳印。然後你跟著它走過松樹，找到了亮著暖窗的木屋。你伸手輕輕敲門，聽見我跟你說聖誕快樂。';
  assert.ok(Array.from(replyText).length > 56);
  const app = setup({ openChat: true, replyText });
  const question = '多說一點我是怎麼找到木屋的嗎？';
  const answer = await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } });
  const result = await answer.json();
  assert.equal(result.reply, replyText);
  assert.ok(result.audio);
  const next = await app.request(OPEN_CHAT_PATH, {
    body: { question: '窗戶為什麼在發光？', history: [{ question, reply: result.reply }] },
  });
  assert.equal(next.status, 200);
  assert.equal(app.fixture.chat().input[1].content[0].text, replyText);
});

test('a reply over the supported limit falls back to a complete caption', async () => {
  const replyText = '村口的聖誕樹亮了，你跟著雪地腳印走到木屋。'.repeat(5);
  const app = setup({ openChat: true, replyText });
  const answer = await app.request(OPEN_CHAT_PATH, {
    body: { question: '請說一說我怎麼來這裡的。', history: [] },
  });
  const result = await answer.json();
  assert.match(result.reply, /再用短短一句說一次嗎？$/u);
  assert.equal(result.audio, null);
});

test('free chat resolves an animal-story follow-up and keeps a real lost-in-the-snow question', async () => {
  const history = [{ question: '麋鹿冬天吃什麼？', reply: '牠們愛吃地衣。' }];
  for (const [question, expected] of [
    ['你可以讲一个迷路的故事吗', '可以說一件麋鹿的小故事嗎？'],
    ['如果我在雪地迷路怎麼辦？', '如果我在雪地迷路怎麼辦？'],
  ]) {
    const app = setup({ openChat: true });
    const response = await app.request(OPEN_CHAT_PATH, { body: { question, history } });
    assert.equal(response.status, 200);
    assert.equal(app.fixture.chat().input.at(-2).content[0].text, expected);
    assert.deepEqual(app.fixture.calls, ['/v1/moderations', LIVE_PATH, '/v1/moderations']);
  }
});

test('GPT transcription keeps the literal word 迷路 even immediately after a reindeer conversation', async () => {
  const app = setup({ openChat: true });
  const question = '可以講一個迷路的故事嗎？';
  const history = [{ question: '麋鹿冬天吃什麼？', reply: '牠們愛吃地衣。' }];
  const response = await app.request(OPEN_CHAT_PATH, { body: { question, history, cloudTranscript: true } });
  assert.equal(response.status, 200);
  await response.json();
  assert.equal(app.fixture.chat().input.at(-2).content[0].text, question);
  assert.equal((await app.request(OPEN_CHAT_PATH, { body: { question, history, cloudTranscript: true, audio: 'extra' } })).status, 400);
});

test('open chat supplies intact self-corrections and tells Santa how to use missing or clarified context', async () => {
  const app = setup({ openChat: true });
  const cases = [
    ['小狗有幾隻腳欸不對我是問小雞', []],
    ['那隻動物吃什麼？', []],
    ['小兔子。', [{ question: '那隻動物吃什麼？', reply: '你說的是哪種動物呀？' }]],
    ['我今天有一點難過。', []],
  ];
  for (const [question, history] of cases) {
    const response = await app.request(OPEN_CHAT_PATH, { body: { question, history } });
    assert.equal(response.status, 200);
    await response.json();
    const session = app.fixture.chat();
    assert.match(session.instructions, /最後的更正.*原本想問的事/u);
    assert.match(session.instructions, /無法從前文判斷.*問一句/u);
    assert.match(session.instructions, /補充.*延續原題/u);
    assert.match(session.instructions, /分享感受.*回應/u);
    const dialogue = session.input.filter((part) => part.role !== 'developer').map((part) => part.content[0].text);
    assert.deepEqual(dialogue, [...history.flatMap((turn) => [turn.question, turn.reply]), question]);
    assert.equal(session.audio.output.voice, 'cedar');
  }
});

test('a first question about an unnamed animal asks for one clarification while named and established animals get an answer', async () => {
  const app = setup({ openChat: true });
  for (const [question, history, needsClarification] of [
    ['那隻動物吃什麼？', [], true],
    ['牠吃什麼？', [], true],
    ['那隻動物吃什麼？', [{ question: '你看到的是兔子嗎？', reply: '對，小兔子跑過去了。' }], false],
    ['那隻兔子吃什麼？', [], false],
    ['那隻動物吃什麼？我想問兔子。', [], false],
  ]) {
    const response = await app.request(OPEN_CHAT_PATH, { body: { question, history } });
    assert.equal(response.status, 200);
    await response.json();
    const guidance = app.fixture.chat().input.at(-1).content[0].text;
    if (needsClarification) assert.match(guidance, /你說的是哪種動物/u);
    else assert.doesNotMatch(guidance, /你說的是哪種動物/u);
  }
});

test('Santa recognizes the story visitor from the first turn and keeps the scene context on follow-ups', async () => {
  const app = setup({ openChat: true, replyText: '小萊姆，你跟著雪地腳印找到木屋，還自己敲了門！' });
  const question = '你還記得我怎麼找到這裡的嗎？';
  const first = await (await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } })).json();
  const firstPrompt = app.fixture.chat().instructions;
  assert.match(first.reply, /^小萊姆，/);
  assert.ok(first.audio);
  const followUp = await app.request(OPEN_CHAT_PATH, {
    body: { question: '找到之後呢？', history: [{ question, reply: first.reply }] },
  });
  assert.equal(followUp.status, 200);
  for (const context of [firstPrompt, app.fixture.chat().instructions]) {
    assert.match(context, /小萊姆/);
    assert.match(context, /雪地.*腳印.*木屋.*敲門/);
    assert.match(context, /祝福/);
  }
});

test('asking about the story nickname works and unknown names are still filtered', async () => {
  const app = setup({ openChat: true, replyText: '在故事裡，你是小萊姆呀！' });
  for (const question of ['你知道我的名字是什麼嗎？', '你記得我叫小莱姆嗎？']) {
    const response = await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } });
    assert.equal(response.status, 200);
    const { reply, audio } = await response.json();
    assert.match(reply, /小萊姆/);
    assert.ok(audio);
  }
  for (const question of ['我叫小萊姆張三。', '我叫小萊姆，電話是 0912-345-678。', '我叫測試娃。']) {
    assert.equal((await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } })).status, 422);
  }
  assert.equal(app.fixture.calls.filter((path) => path === LIVE_PATH).length, 2);
});

test('the story context leaves space for the full supported question and history', async () => {
  const app = setup({ openChat: true });
  const question = '𠮷'.repeat(144);
  const history = Array.from({ length: 3 }, () => ({ question, reply: '𠮷'.repeat(56) }));
  const response = await app.request(OPEN_CHAT_PATH, { body: { question, history } });
  assert.equal(response.status, 200);
  const items = app.fixture.chat().input.filter((item) => item.role !== 'developer');
  assert.equal(items.length, 7);
  assert.equal(items.at(-1).content[0].text, question);
  assert.deepEqual(items.filter((item) => item.role === 'assistant').map((item) => item.content[0].text),
    history.map((turn) => turn.reply));
});

test('free chat discards private or oversized input and audio before touching the ledger or OpenAI', async () => {
  const app = setup({ openChat: true });
  const clean = { question: '彩虹怎麼來？', history: [] };
  for (const body of [
    { ...clean, recordings: captured }, { ...clean, topic: 'tree' }, { ...clean, question: '  ' },
    { ...clean, question: '字'.repeat(145) },
    { ...clean, history: Array(4).fill({ question: clean.question, reply: '水滴和陽光。' }) },
    { ...clean, question: '我家住在測試路二號。' },
    { ...clean, history: [{ question: '我的名字叫測試娃。', reply: '你好。' }] },
    { ...clean, history: [{ question: clean.question, reply: '電話是 0912-345-678。' }] },
  ]) {
    const response = await app.request(OPEN_CHAT_PATH, { body });
    assert.ok([400, 422].includes(response.status));
  }
  assert.deepEqual(app.fixture.calls, []);
  assert.equal(app.book.budget.get('total'), 0);
});

test('spoken contact labels are filtered even if phone digits stay in Mandarin', async () => {
  const app = setup({ openChat: true });
  for (const phrase of [
    '我的手機號碼是零九零零零零零零零零',
    '我的聯絡方式：零九零零零零零零零零',
    '我手机号码零九零零零零零零零零',
  ]) {
    for (const body of [
      { question: phrase, history: [] },
      { question: '天上的星星怎麼亮的？', history: [{ question: phrase, reply: '我們聊星星吧。' }] },
    ]) {
      const response = await app.request(OPEN_CHAT_PATH, { body });
      assert.equal(response.status, 422);
      assert.deepEqual(await response.json(), { error: 'private_question' });
    }
  }
  assert.deepEqual(app.fixture.calls, []);
  assert.equal(app.book.budget.get('total'), 0);
});

test('free chat stops for a grown-up when the question is flagged, before generating a model reply', async () => {
  const app = setup({ openChat: true, flaggedInput: true });
  const response = await app.request(OPEN_CHAT_PATH, { body: { question: '一個測試問題。', history: [] } });
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.endSession, true);
  assert.match(result.reply, /大人/);
  assert.equal(result.audio, null);
  assert.deepEqual(app.fixture.calls, ['/v1/moderations', LIVE_PATH]);
  assert.equal(app.fixture.chat(), undefined);
  assert.equal(app.book.budget.get('total'), 0);
});

test('free chat can describe the fictional North Pole home without redacting the answer', async () => {
  const app = setup({ openChat: true, replyText: '小萊姆，北極是我在故事裡的家。那裡到處都是雪！' });
  const question = '老公公你住在哪裡？';
  const answer = await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } });
  assert.equal(answer.status, 200);
  const { reply, audio } = await answer.json();
  assert.match(reply, /北極/);
  assert.doesNotMatch(reply, /省略/);
  assert.ok(audio);
  const followUp = await app.request(OPEN_CHAT_PATH, { body: { question: '那裡冷嗎？', history: [{ question, reply }] } });
  assert.equal(followUp.status, 200);
});

test('belittling language does not reach playback even when the general moderator passes it', async () => {
  for (const replyText of ['牠的腳掌薄薄，爪子分開，好爛呀。', '你好笨！', '好，烂呀！']) {
    const app = setup({ openChat:true, replyText });
    const response = await app.request(OPEN_CHAT_PATH, {body:{question:'那為什麼呢？', history:[]}});
    const data = await response.json();
    assert.equal(data.audio, null);
    assert.notEqual(data.reply, replyText);
    assert.equal(data.endSession, false);
    assert.ok(app.book.budget.get('total') > 0);
  }
});

test('Santa can say his North Pole address aloud without allowing private addresses', async () => {
  const question = '聖誕老公公你住哪裡？';
  for (const replyText of ['我住在北極喔！', '我住在北極的小木屋裡。', '我住在北極路六號。', '我住在北極，電話是 0987654321。']) {
    const app = setup({ openChat: true, replyText });
    const answer = await app.request(OPEN_CHAT_PATH, { body: { question, history: [] } });
    const { reply, audio } = await answer.json();
    if (replyText.includes('路') || replyText.includes('電話')) {
      assert.ok(!audio);
      assert.doesNotMatch(reply, /路六號|0987654321/);
    } else {
      assert.ok(audio, replyText);
      assert.equal(reply, replyText);
      const next = await app.request(OPEN_CHAT_PATH, { body: { question: '那你會冷嗎？', history: [{question, reply}] } });
      assert.equal(next.status, 200);
    }
  }
});

test('a coat follow-up stays with the reindeer rather than inventing a costume', async () => {
  const app = setup({ openChat: true });
  await app.request(OPEN_CHAT_PATH, { body: { question: '但是我看他沒穿衣服耶。',
    history: [{question: '你的麋鹿在外面會不會冷？',reply:'牠有厚厚的冬毛。'}] } });
  assert.match(app.fixture.chat().instructions, /冬毛.*外套/);
});

test('free questions and fixed topics reserve against the same budget', async () => {
  const app = setup({ openChat: true, total: APPLICATION_LIMIT - TURN_RESERVATION });
  const turns = await Promise.all([
    app.request(OPEN_CHAT_PATH, { body: { question: '彩虹怎麼來？', history: [] } }),
    app.request(TOPIC_PATH, { body: FIRST_TOPIC }),
  ]);
  assert.deepEqual(turns.map((turn) => turn.status).sort(), [200, 429]);
  assert.equal(app.fixture.calls.filter((path) => path === LIVE_PATH).length, 1);
  assert.ok(app.book.budget.get('total') <= APPLICATION_LIMIT);
});
