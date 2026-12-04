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
const CORE_QUESTION = '麋鹿在冬天吃什麼';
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
const nextTask = () => new Promise((resolve) => setImmediate(resolve));

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function fixture(t, {
  pauseParts = [], pauseInput = false, pauseOutput, flagged, socketErrorPart, missingUsageParts = [], initial = 0,
} = {}) {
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
  const ready = [deferred(), deferred()];
  const release = [deferred(), deferred()];
  const inputPending = deferred();
  const reviewInput = deferred();
  const outputPending = deferred();
  const reviewOutput = deferred();
  const dispatch = [];
  const controller = new AbortController();
  t.after(() => {
    controller.abort();
    reviewInput.resolve();
    reviewOutput.resolve();
    for (const gate of release) gate.resolve();
  });

  function live(index) {
    const socket = new EventTarget();
    const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    dispatch[index] = emit;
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
    socket.close = () => observations.push({ transportClose: index });
    socket.send = (raw) => {
      const event = JSON.parse(raw);
      observations.push({ command: event.type, socket: index });
      if (event.type === 'session.start') {
        session = event.session;
        sessions[index] = session;
        observations.push({ start: index, held: book.get('total') });
        queueMicrotask(() => emit({ type: 'session.started', session }));
      } else if (event.type === 'session.input_audio.append' && !sent) {
        sent = true;
        ready[index].resolve();
        if (pauseParts.includes(index)) {
          void release[index].promise.then(speak);
        } else {
          queueMicrotask(speak);
        }
      } else if (event.type === 'session.close') {
        observations.push({ close: index });
        const usage = missingUsageParts.includes(index) ? {} : { seconds: USAGE[index] };
        queueMicrotask(() => emit({ type: 'session.closed', session, reason: 'close_requested', usage }));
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
      if (pauseInput && !REPLIES.includes(input.at(-1))) {
        inputPending.resolve(options.signal);
        await reviewInput.promise;
        options.signal.throwIfAborted();
      } else if (pauseOutput !== undefined && REPLIES[pauseOutput] === input.at(-1)) {
        outputPending.resolve(options.signal);
        await reviewOutput.promise;
        options.signal.throwIfAborted();
      }
      observations.push({ reviewed: input });
      return Response.json({ results: input.map((text) => ({ flagged: text === flagged })) });
    }
    assert.equal(path, '/v1/live/sessions');
    assert.ok(upgrades < 2, 'at most two independent Live sessions');
    assert.equal(new URL(url).search, '', 'a raw upgrade carries no question parameters');
    assert.equal(options.body, undefined, 'a raw upgrade carries no question or history');
    observations.push({ upgrade: upgrades });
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

  function request(question, { stream = true, key = KEY, history = [] } = {}) {
    const headers = { Origin: ORIGIN, 'Content-Type': 'application/json', 'Idempotency-Key': key };
    if (stream) headers.Accept = ACCEPT;
    return worker.fetch(new Request('https://worker.example/open-chat/turn', {
      method: 'POST', headers, signal: controller.signal, body: JSON.stringify({ question, history }),
    }), env, { waitUntil: (work) => background.push(work) });
  }

  return { request, observations, operations, sessions, inputPending: inputPending.promise, reviewInput: reviewInput.resolve,
    outputPending: outputPending.promise, reviewOutput: reviewOutput.resolve,
    emit: (index, event) => dispatch[index](event),
    ready: (index) => ready[index].promise, release: (index) => release[index].resolve(),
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
  const app = fixture(t, { pauseParts: [1] });
  const history = [{ question: '冬天的森林是什麼樣子？', reply: '有些樹披著雪喔。' }];
  const messages = [history[0].question, history[0].reply, DETAIL];
  const body = ndjson(await app.request(DETAIL, { history }));
  assertPart(await body.next(), 0);
  assert.deepEqual(moderation(app), [messages, [FIRST]]);
  await app.ready(1);
  assert.equal(app.total(), 2 * TURN_RESERVATION);
  const [first, second] = app.sessions;
  for (const session of [first, second]) {
    assert.equal(session.model, 'gpt-live-1.1');
    assert.equal(session.audio.output.voice, 'cedar');
    const context = session.input.flatMap(({ content }) => content.map(({ text }) => text));
    assert.ok(context.includes(history[0].question));
    assert.ok(context.includes(history[0].reply));
    assert.ok(context.some((text) => text.includes(CORE_QUESTION)));
  }
  app.release(1);
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [messages, [FIRST], [SECOND]]);
  assert.deepEqual(app.observations.filter(({ start }) => start !== undefined).map(({ held }) => held),
    [2 * TURN_RESERVATION, 2 * TURN_RESERVATION]);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', 7_500]]);
  assert.equal(app.total(), 7_500);
});

test('the supplement can finish and pass review first but waits behind the lead in the reader', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [0] });
  const body = ndjson(await app.request(DETAIL));
  let delivered = false;
  const first = body.next().then((value) => { delivered = true; return value; });
  await app.ready(0);
  await nextTask();
  assert.ok(app.observations.some(({ transportClose }) => transportClose === 1), 'the supplement already finished');
  assert.deepEqual(moderation(app), [[DETAIL], [SECOND]]);
  assert.equal(delivered, false, 'the reader did not receive a supplement ahead of the lead');
  const context = app.sessions[1].input.flatMap(({ content }) => content.map(({ text }) => text));
  assert.ok(context.some((text) => text.includes(CORE_QUESTION)));
  assert.ok(!context.includes(FIRST), 'the supplement never requires an ungenerated lead transcript');
  app.release(0);
  assertPart(await first, 0);
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [[DETAIL], [SECOND], [FIRST]]);
  assert.equal(app.total(), 7_500);
});

test('input flagged or canceled during review closes both warm sockets without starting or charging Live', timeout, async (t) => {
  for (const canceled of [false, true]) {
    const app = fixture(t, { pauseInput: true, flagged: canceled ? undefined : DETAIL });
    const response = app.request(DETAIL);
    const reviewSignal = await app.inputPending;
    await nextTask();
    assert.deepEqual(app.observations.filter(({ upgrade }) => upgrade !== undefined), [{ upgrade: 0 }, { upgrade: 1 }]);
    assert.equal(app.sessions.length, 0);
    assert.ok(!app.observations.some(({ command }) => command));
    const body = ndjson(await response);
    if (canceled) {
      await body.cancel();
      assert.equal(reviewSignal.aborted, true);
    }
    app.reviewInput();
    if (!canceled) {
      const end = await body.next();
      assert.equal(end?.type, 'done');
      assert.equal(end.endSession, true);
      assert.equal(end.audio ?? null, null);
    }
    assert.equal(await body.next(), null);
    await app.finished();
    assert.equal(app.sessions.length, 0);
    assert.ok(!app.observations.some(({ command }) => command));
    assert.deepEqual(app.observations.filter(({ transportClose }) => transportClose !== undefined)
      .map(({ transportClose }) => transportClose).sort(), [0, 1]);
    assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
      [['reserve', 2 * TURN_RESERVATION], ['settle', 0]]);
    assert.equal(app.total(), 0);
  }
});

test('approving input starts each of the two warm sockets exactly once', timeout, async (t) => {
  const app = fixture(t, { pauseInput: true });
  const response = app.request(DETAIL);
  await app.inputPending;
  await nextTask();
  assert.deepEqual(app.observations.filter(({ upgrade }) => upgrade !== undefined), [{ upgrade: 0 }, { upgrade: 1 }]);
  assert.equal(app.sessions.length, 0);
  assert.ok(!app.observations.some(({ command }) => command));
  app.reviewInput();
  const body = ndjson(await response);
  assertPart(await body.next(), 0);
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  const approved = app.observations.findIndex(({ reviewed }) => reviewed?.[0] === DETAIL);
  const starts = app.observations.filter(({ start }) => start !== undefined);
  assert.deepEqual(app.observations.filter(({ upgrade }) => upgrade !== undefined), [{ upgrade: 0 }, { upgrade: 1 }]);
  assert.deepEqual(starts.map(({ start }) => start).sort(), [0, 1]);
  assert.ok(approved >= 0 && starts.every((event) => app.observations.indexOf(event) > approved));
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

test('the two prompts use the same history and core question with a short concrete supplement', timeout, async (t) => {
  const app = fixture(t);
  const history = [{ question: '冬天的森林是什麼樣子？', reply: '有些樹披著雪喔。' }];
  const response = await app.request(DETAIL, { history });
  await response.text();
  const conversation = (session) => session.input.filter(({ role }) => role === 'user' || role === 'assistant')
    .map(({ role, content }) => [role, content[0].text]);
  const [lead, supplement] = app.sessions;
  const expectedHistory = [['user', history[0].question], ['assistant', history[0].reply]];
  for (const session of [lead, supplement]) {
    const messages = conversation(session);
    assert.deepEqual(messages.slice(0, expectedHistory.length), expectedHistory);
    assert.ok(messages.slice(expectedHistory.length).every(([, text]) => !text.includes('詳細說明')));
    assert.ok(messages.slice(expectedHistory.length).some(([role, request]) =>
      role === 'user' && request.includes(CORE_QUESTION)));
  }
  const leadRequest = conversation(lead).at(-1)[1];
  assert.match(leadRequest, /一句/u);
  const supplementQuestion = conversation(supplement).at(-2)[1];
  const supplementRequest = conversation(supplement).at(-1)[1];
  assert.match(supplementRequest, /具體原因或例子/u);
  assert.equal(supplementQuestion,
    leadRequest.slice(leadRequest.indexOf(CORE_QUESTION)));
  const supplementGuidance = supplement.input.filter(({ role }) => role === 'developer')
    .map(({ content }) => content[0].text).join(' ');
  assert.match(supplementGuidance, /一句/u);
  assert.match(supplementGuidance, /8\s*(?:到|至|[-–—～~])\s*12\s*字/u);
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
  const app = fixture(t, { pauseParts: [0], flagged: SECOND });
  const body = ndjson(await app.request(MORE));
  await app.ready(0);
  await nextTask();
  assert.deepEqual(moderation(app), [[MORE], [SECOND]]);
  app.release(0);
  assertPart(await body.next(), 0);
  const end = await body.next();
  assert.equal(end?.type, 'done');
  assert.equal(end.endSession, true);
  assert.equal(end.audio ?? null, null);
  assert.ok(!end.reply?.includes(SECOND));
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [[MORE], [SECOND], [FIRST]]);
  assert.equal(app.total(), 7_500, 'the provider still bills the reviewed but blocked part');
});

test('a blocked lead prevents even an independently approved supplement from playing', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [0], flagged: FIRST });
  const body = ndjson(await app.request(DETAIL));
  await app.ready(0);
  await nextTask();
  assert.deepEqual(moderation(app), [[DETAIL], [SECOND]]);
  app.release(0);
  const end = await body.next();
  assert.equal(end?.type, 'done');
  assert.equal(end.endSession, true);
  assert.equal(end.audio ?? null, null);
  assert.equal(await body.next(), null);
  await app.finished();
  assert.deepEqual(moderation(app), [[DETAIL], [SECOND], [FIRST]]);
  assert.equal(app.total(), 7_500);
});

test('canceling the reader stops an active supplement while settling both known usages', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [1] });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  await app.ready(1);
  await body.cancel();
  await app.finished();
  app.release(1);
  assert.equal(await body.next(), null);
  assert.deepEqual(app.observations.filter(({ close }) => close !== undefined).map(({ close }) => close), [0, 1]);
  assert.deepEqual(moderation(app), [[DETAIL], [FIRST]]);
  assert.deepEqual(app.operations.filter(({ action }) => action === 'settle').map(({ amount }) => amount), [7_500]);
  assert.equal(app.total(), 7_500);
});

test('canceling during supplement review keeps the finalized charge even if a late result or usage arrives', timeout, async (t) => {
  const app = fixture(t, { pauseOutput: 1 });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  const reviewSignal = await app.outputPending;
  await body.cancel();
  assert.equal(reviewSignal.aborted, true);
  app.reviewOutput();
  await app.finished();
  app.emit(1, { type: 'session.closed', reason: 'close_requested', usage: { seconds: 21 } });
  assert.equal(await body.next(), null);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', 7_500]]);
  assert.equal(app.total(), 7_500);
});

test('canceling before speech closes both active sessions and charges only each known or reserved cost', timeout, async (t) => {
  for (const [missingUsageParts, cost] of [[[], 7_500], [[1], 2_500 + TURN_RESERVATION], [[0, 1], 2 * TURN_RESERVATION]]) {
    const app = fixture(t, { pauseParts: [0, 1], missingUsageParts });
    const body = ndjson(await app.request(DETAIL));
    await Promise.all([app.ready(0), app.ready(1)]);
    await body.cancel();
    await app.finished();
    app.release(0);
    app.release(1);
    assert.equal(await body.next(), null);
    assert.deepEqual(app.observations.filter(({ close }) => close !== undefined).map(({ close }) => close).sort(), [0, 1]);
    assert.deepEqual(moderation(app), [[DETAIL]]);
    assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
      [['reserve', 2 * TURN_RESERVATION], ['settle', cost]]);
    assert.equal(app.total(), cost);
  }
});

test('a lead socket error stops its active supplement and settles the supplement usage plus one unknown session', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [0, 1], socketErrorPart: 0 });
  const body = ndjson(await app.request(DETAIL));
  await Promise.all([app.ready(0), app.ready(1)]);
  app.release(0);
  const { type, error, timing } = await body.next();
  assert.deepEqual({ type, error }, { type: 'error', error: 'turn_unavailable' });
  assert.match(timing, /supplement-live-finalize;dur=\d+/u);
  assert.equal(await body.next(), null);
  await app.finished();
  app.release(1);
  assert.equal(app.sessions.length, 2);
  assert.deepEqual(app.observations.filter(({ close }) => close !== undefined).map(({ close }) => close), [1]);
  assert.deepEqual(moderation(app), [[DETAIL]]);
  assert.deepEqual(app.operations.map(({ action, amount }) => [action, amount]),
    [['reserve', 2 * TURN_RESERVATION], ['settle', 5_000 + TURN_RESERVATION]]);
  assert.equal(app.total(), 5_000 + TURN_RESERVATION);
});

test('an early supplement socket error still delivers the lead and charges only one unknown session', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [0], socketErrorPart: 1 });
  const body = ndjson(await app.request(DETAIL));
  let delivered = false;
  const first = body.next().then((record) => { delivered = true; return record; });
  await app.ready(0);
  await nextTask();
  assert.ok(app.observations.some(({ transportClose }) => transportClose === 1));
  assert.equal(delivered, false, 'a supplement failure may not preempt the lead');
  app.release(0);
  assertPart(await first, 0);
  const { type, error, timing } = await body.next();
  assert.deepEqual({ type, error }, { type: 'error', error: 'turn_unavailable' });
  assert.match(timing, /lead-live-first-voice;dur=\d+/u);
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
  assert.deepEqual(app.observations.filter(({ upgrade }) => upgrade !== undefined), [{ upgrade: 0 }]);
  assert.equal(app.observations.find(({ start }) => start === 0).held, APPLICATION_LIMIT);
  assert.equal(app.total(), initial + 2_500);
});

test('the same turn ID cannot start another stream during the supplement or after settlement', timeout, async (t) => {
  const app = fixture(t, { pauseParts: [1] });
  const body = ndjson(await app.request(DETAIL));
  assertPart(await body.next(), 0);
  await app.ready(1);
  async function expectReplay() {
    const response = await app.request(DETAIL);
    assert.equal(response.status, 409);
    assert.deepEqual(await response.json(), { error: 'turn_already_received' });
  }
  await expectReplay();
  app.release(1);
  assertPart(await body.next(), 1);
  assert.equal((await body.next())?.type, 'done');
  assert.equal(await body.next(), null);
  await app.finished();
  await expectReplay();
  assert.equal(app.sessions.length, 2);
  assert.equal(app.operations.filter(({ action }) => action === 'settle').length, 1);
  assert.equal(app.total(), 7_500);
});
