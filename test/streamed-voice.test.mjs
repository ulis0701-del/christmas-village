import assert from 'node:assert/strict';
import test from 'node:test';
import { fromBase64, toBase64 } from '../docs/wav.js';
import { APPLICATION_LIMIT, SantaBudget } from '../worker/budget.mjs';
import { TURN_RESERVATION } from '../worker/live.mjs';
import { createWorker } from '../worker/worker.mjs';

const ORIGIN = 'https://voice-test.example';
const ACCEPT = 'application/x-ndjson';
const KEY = '0123456789abcdef'.repeat(2);
const PLAIN = '麋鹿在冬天吃什麼？';
const DETAIL = '可以詳細說明麋鹿在冬天吃什麼嗎？';
const EXAMPLE = '可以舉例說明麋鹿在冬天吃什麼嗎？';
const MORE = '麋鹿在冬天吃什麼？可以多說一點嗎？';
const FIRST = '牠們會吃地衣喔。';
const SECOND = '雪深時，牠們還會啃嫩枝。';
const QUIET = toBase64(new Uint8Array(4_800));
const LEVELS = [1_500, 2_500];
const REPLIES = [FIRST, SECOND];
const USAGE = [3, 6];
const VOICED = LEVELS.map((level) => toBase64(new Uint8Array(new Int16Array(2_400).fill(level).buffer)));
const timeout = { timeout: 3_000 };

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function fixture(t, { pausePart, flagged, socketErrorPart, initial = 0 } = {}) {
  const book = new Map([['total', initial]]);
  let pending = Promise.resolve();
  const ledger = new SantaBudget({ storage: { transaction(task) {
    const run = pending.then(() => task({
      get: (key) => book.get(key), put: (key, value) => book.set(key, value), delete: (key) => book.delete(key),
    }));
    pending = run.catch(() => {});
    return run;
  } } });
  const operations = [];
  const observations = [];
  const background = [];
  const sessions = [];
  const paused = deferred();
  const release = deferred();
  const controller = new AbortController();
  t.after(() => { controller.abort(); release.resolve(); });

  function live(index) {
    const socket = new EventTarget();
    const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    let session;
    let sent = false;
    function speak() {
      if (index === socketErrorPart) {
        socket.dispatchEvent(new Event('error'));
        return;
      }
      emit({ type: 'session.output_audio.delta', delta: VOICED[index] });
      emit({ type: 'session.output_transcript.delta', event_id: `evt_part_${index}`, delta: REPLIES[index], start_ms: 0, end_ms: 100 });
      for (let i = 0; i < 14; i++) emit({ type: 'session.output_audio.delta', delta: QUIET });
    }
    socket.accept = () => {};
    socket.close = () => {};
    socket.send = (raw) => {
      const event = JSON.parse(raw);
      if (event.type === 'session.start') {
        session = event.session;
        sessions.push(session);
        observations.push({ start: index, held: book.get('total') });
        queueMicrotask(() => emit({ type: 'session.started', session }));
      } else if (event.type === 'session.input_audio.append' && !sent) {
        sent = true;
        if (index === pausePart) {
          paused.resolve();
          void release.promise.then(speak);
        } else {
          queueMicrotask(speak);
        }
      } else if (event.type === 'session.close') {
        observations.push({ close: index });
        queueMicrotask(() => emit({ type: 'session.closed', session, reason: 'close_requested', usage: { seconds: USAGE[index] } }));
      }
    };
    return { status: 101, webSocket: socket };
  }

  let upgrades = 0;
  const worker = createWorker({ fetchImpl: async (url, options) => {
    const path = new URL(url).pathname;
    options.signal.throwIfAborted();
    if (path === '/v1/moderations') {
      const { input } = JSON.parse(options.body);
      observations.push({ moderation: input });
      return Response.json({ results: input.map((text) => ({ flagged: text === flagged })) });
    }
    assert.equal(path, '/v1/live/sessions');
    assert.ok(upgrades < 2, 'at most two independent Live sessions');
    return live(upgrades++);
  } });
  const env = {
    SITE_ORIGIN: ORIGIN, OPENAI_API_KEY: 'nonsecret-local-test-value-123456', OPEN_CHAT_ENABLED: 'true',
    VOICE_RATE_LIMITER: { limit: async () => ({ success: true }) },
    BUDGET: { idFromName: (name) => name, get: () => ({ fetch: async (url, options) => {
      const action = new URL(url).pathname.slice(1);
      const { id, amount } = JSON.parse(options.body);
      const response = await ledger.fetch(new Request(url, options));
      operations.push({ action, id, amount, status: response.status });
      return response;
    } }) },
  };

  function request(question, { stream = true, key = KEY } = {}) {
    const headers = { Origin: ORIGIN, 'Content-Type': 'application/json', 'Idempotency-Key': key };
    if (stream) headers.Accept = ACCEPT;
    return worker.fetch(new Request('https://worker.example/open-chat/turn', {
      method: 'POST', headers, signal: controller.signal, body: JSON.stringify({ question, history: [] }),
    }), env, { waitUntil: (work) => background.push(work) });
  }

  return { request, observations, operations, sessions, paused: paused.promise, release: release.resolve,
    finished: () => Promise.all(background), total: () => book.get('total') };
}

function isJson(response) {
  assert.equal(response.status, 200);
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/json\b/u);
}

function ndjson(response) {
  assert.equal(response.status, 200);
  assert.match(response.headers.get('Content-Type') ?? '', /^application\/x-ndjson\b/u);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  return {
    async next() {
      let eol = pending.indexOf('\n');
      while (eol < 0) {
        const { value, done } = await reader.read();
        if (done) {
          assert.equal(pending + decoder.decode(), '', 'every NDJSON record is newline-terminated');
          return null;
        }
        pending += decoder.decode(value, { stream: true });
        eol = pending.indexOf('\n');
      }
      const record = JSON.parse(pending.slice(0, eol));
      pending = pending.slice(eol + 1);
      return record;
    },
    cancel: () => reader.cancel(),
  };
}

function assertAudio(audio, index) {
  assert.equal(typeof audio, 'string');
  const bytes = fromBase64(audio);
  assert.equal(new TextDecoder().decode(bytes.subarray(0, 4)), 'RIFF');
  assert.equal(new DataView(bytes.buffer, bytes.byteOffset).getInt16(44, true), LEVELS[index]);
}

function assertPart(record, index) {
  assert.equal(record?.type, 'part');
  assert.equal(record.reply, REPLIES[index]);
  assertAudio(record.audio, index);
}

const moderation = (app) => app.observations.filter((event) => event.moderation).map((event) => event.moderation);

test('the reader receives a reviewed first WAV while the independent Cedar supplement is still waiting', timeout, async (t) => {
  const app = fixture(t, { pausePart: 1 });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  assert.deepEqual(moderation(app), [[DETAIL], [FIRST]]);
  await app.paused;
  assert.equal(app.total(), 2 * TURN_RESERVATION);
  const [first, second] = app.sessions;
  for (const session of [first, second]) {
    assert.equal(session.model, 'gpt-live-1.1');
    assert.equal(session.audio.output.voice, 'cedar');
  }
  assert.equal(app.observations[0].moderation[0], DETAIL);
  assert.ok(app.observations.indexOf(app.observations.find((event) => event.start === 1)) >
    app.observations.indexOf(app.observations.find((event) => event.moderation?.[0] === FIRST)));
  const context = [second.instructions, ...second.input.flatMap(({ content }) => content.map(({ text }) => text))];
  assert.ok(context.some((text) => text.includes(DETAIL)), 'supplement receives the original question');
  assert.ok(context.some((text) => text.includes(FIRST)), 'supplement receives the approved first answer');
  app.release();
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [[DETAIL], [FIRST], [SECOND]]);
  assert.deepEqual(app.observations.filter(({ start }) => start !== undefined).map(({ held }) => held),
    [2 * TURN_RESERVATION, 2 * TURN_RESERVATION]);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', 7_500]]);
  assert.equal(app.total(), 7_500);
});

test('an ordinary question with Accept and a detailed question without Accept each get one JSON reply', timeout, async (t) => {
  for (const [question, stream] of [[PLAIN, true], [DETAIL, false]]) {
    const app = fixture(t);
    const response = await app.request(question, { stream });
    isJson(response);
    const body = await response.json();
    assert.equal(body.reply, FIRST);
    assertAudio(body.audio, 0);
    assert.equal(app.sessions.length, 1);
    assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
      [['reserve', TURN_RESERVATION], ['settle', 2_500]]);
  }
});

test('an explicit request for an example can receive a primary answer and a supplement', timeout, async (t) => {
  const app = fixture(t);
  const body = ndjson(await app.request(EXAMPLE));
  assertPart(await body.next(), 0);
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
});

test('independent speaking prompts give the lead a concise request and give the follow-up a new turn', timeout, async (t) => {
  const app = fixture(t);
  const response = await app.request(DETAIL);
  await response.text();
  const users = (session) => session.input.filter((message) => message.role === 'user')
    .map((message) => message.content[0].text);
  const leadRequest = users(app.sessions[0]).at(-1);
  assert.match(leadRequest, /麋鹿在冬天吃什麼/u);
  assert.doesNotMatch(leadRequest, /詳細/u);
  assert.match(leadRequest, /一句/u);
  assert.deepEqual(users(app.sessions[1]).slice(0, -1), [DETAIL]);
  assert.match(users(app.sessions[1]).at(-1), /接著補充/u);
});

test('declining an example keeps the reply on the one-session JSON path', timeout, async (t) => {
  const app = fixture(t);
  const response = await app.request('不用舉一個例，麋鹿在冬天吃什麼？');
  isJson(response);
  assertAudio((await response.json()).audio, 0);
  assert.equal(app.sessions.length, 1);
  assert.equal(app.total(), 2_500);
});

test('a flagged supplement is never sent and the stream ends with the safety result', timeout, async (t) => {
  const app = fixture(t, { flagged: SECOND });
  const body = ndjson(await app.request(MORE));
  assertPart(await body.next(), 0);
  const end = await body.next();
  assert.equal(end?.type, 'done');
  assert.equal(end.endSession, true);
  assert.equal(end.audio ?? null, null);
  assert.ok(!end.reply?.includes(SECOND));
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [[MORE], [FIRST], [SECOND]]);
  assert.equal(app.total(), 7_500, 'the provider still bills the reviewed but blocked part');
});

test('canceling the reader stops an active supplement while settling both known usages', timeout, async (t) => {
  const app = fixture(t, { pausePart: 1 });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  await app.paused;
  await body.cancel();
  await app.finished();
  app.release();
  assert.equal(await body.next(), null);
  assert.deepEqual(app.observations.filter(({ close }) => close !== undefined).map(({ close }) => close), [0, 1]);
  assert.deepEqual(moderation(app), [[DETAIL], [FIRST]]);
  assert.deepEqual(app.operations.filter(({ action }) => action === 'settle').map(({ amount }) => amount), [7_500]);
  assert.equal(app.total(), 7_500);
});

test('a lead socket error charges one unknown session and releases the unused supplement hold', timeout, async (t) => {
  const app = fixture(t, { socketErrorPart: 0 });
  const body = ndjson(await app.request(DETAIL));
  assert.deepEqual(await body.next(), { type: 'error', error: 'turn_unavailable' });
  assert.equal(await body.next(), null);
  await app.finished();
  assert.equal(app.sessions.length, 1);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', TURN_RESERVATION]]);
  assert.equal(app.total(), TURN_RESERVATION);
});

test('a supplement socket error charges the known lead plus one unknown session', timeout, async (t) => {
  const app = fixture(t, { socketErrorPart: 1 });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  assert.deepEqual(await body.next(), { type: 'error', error: 'turn_unavailable' });
  assert.equal(await body.next(), null);
  await app.finished();
  assert.equal(app.sessions.length, 2);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', 2_500 + TURN_RESERVATION]]);
  assert.equal(app.total(), 2_500 + TURN_RESERVATION);
});

test('when only one reservation fits a detailed request falls back to a single JSON voice turn', timeout, async (t) => {
  const initial = APPLICATION_LIMIT - TURN_RESERVATION;
  const app = fixture(t, { initial });
  const response = await app.request(DETAIL);
  isJson(response);
  const body = await response.json();
  assert.equal(body.reply, FIRST);
  assertAudio(body.audio, 0);
  assert.equal(app.sessions.length, 1);
  assert.equal(app.observations.find(({ start }) => start === 0).held, APPLICATION_LIMIT);
  assert.equal(app.total(), initial + 2_500);
});

test('the same turn ID cannot start another stream during the supplement or after settlement', timeout, async (t) => {
  const app = fixture(t, { pausePart: 1 });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  await app.paused;
  async function expectReplay() {
    const response = await app.request(DETAIL);
    assert.equal(response.status, 409);
    assert.deepEqual(await response.json(), { error: 'turn_already_received' });
  }
  await expectReplay();
  app.release();
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  await expectReplay();
  assert.equal(app.sessions.length, 2);
  assert.equal(app.operations.filter(({ action }) => action === 'settle').length, 1);
  assert.equal(app.total(), 7_500);
});
