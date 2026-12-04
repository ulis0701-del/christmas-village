import assert from 'node:assert/strict';
import test from 'node:test';
import { toBase64 } from '../docs/wav.js';
import { SantaBudget } from '../worker/budget.mjs';
import { TURN_RESERVATION } from '../worker/openai.mjs';
import { createWorker } from '../worker/worker.mjs';

const ORIGIN = 'https://voice-test.example';
const QUESTION = '麋鹿在冬天吃什麼？';
const ANSWER = '牠們會吃地衣喔。';
const QUIET = toBase64(new Uint8Array(4_800));
const VOICED = toBase64(new Uint8Array(new Int16Array(2_400).fill(1_500).buffer));

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function fixture({ speak = true, deferStart = false, deferClose = false,
  beforeModeration, beforeReserve, inputStatus = 200, outputStatus = 200 } = {}) {
  const book = new Map();
  const ledger = new SantaBudget({ storage: { transaction: (task) => task({
    get: (key) => book.get(key), put: (key, value) => book.set(key, value), delete: (key) => book.delete(key),
  }) } });
  const background = [];
  const calls = [];
  const messages = [];
  const socketOpened = deferred();
  const firstClock = deferred();
  const controller = new AbortController();
  const socket = new EventTarget();
  const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
  const disconnect = () => socket.dispatchEvent(new Event('close'));
  let session;
  let speaking = false;
  let socketCloses = 0;
  const start = () => emit({ type: 'session.started', session });
  const closed = () => emit({ type: 'session.closed', reason: 'close_requested', usage: { seconds: 3 } });

  socket.accept = () => {};
  socket.close = () => { socketCloses++; };
  socket.send = (raw) => {
    const event = JSON.parse(raw);
    messages.push(event.type);
    if (event.type === 'session.start') {
      session = event.session;
      socketOpened.resolve();
      if (!deferStart) queueMicrotask(start);
    } else if (event.type === 'session.input_audio.append') {
      firstClock.resolve();
      if (!speak || speaking) return;
      speaking = true;
      queueMicrotask(() => {
        emit({ type: 'session.output_audio.delta', delta: VOICED });
        emit({ type: 'session.output_transcript.delta', delta: ANSWER, start_ms: 0, end_ms: 100 });
        for (let i = 0; i < 14; i++) emit({ type: 'session.output_audio.delta', delta: QUIET });
      });
    } else if (event.type === 'session.close' && !deferClose) {
      queueMicrotask(closed);
    }
  };

  const worker = createWorker({ fetchImpl: async (url, options) => {
    const path = new URL(url).pathname;
    if (path.endsWith('/moderations')) {
      const { input } = JSON.parse(options.body);
      const isInput = input[0] === QUESTION;
      calls.push(isInput ? 'input' : 'output');
      await beforeModeration?.(isInput, options.signal);
      const status = isInput ? inputStatus : outputStatus;
      return status === 200
        ? Response.json({ results: input.map(() => ({ flagged: false })) })
        : new Response(null, { status });
    }
    assert.equal(path, '/v1/live/sessions');
    calls.push('live');
    return { status: 101, webSocket: socket };
  } });
  const env = {
    SITE_ORIGIN: ORIGIN, OPENAI_API_KEY: 'nonsecret-local-test-value-123456', OPEN_CHAT_ENABLED: 'true',
    VOICE_RATE_LIMITER: { limit: async () => ({ success: true }) },
    BUDGET: { idFromName: (name) => name, get: () => ({ fetch: async (url, options) => {
      if (new URL(url).pathname === '/reserve') await beforeReserve?.();
      return ledger.fetch(new Request(url, options));
    } }) },
  };
  const ctx = { waitUntil: (work) => background.push(work) };

  function request() {
    return worker.fetch(new Request('https://worker.example/open-chat/turn', {
      method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      signal: controller.signal, body: JSON.stringify({ question: QUESTION, history: [] }),
    }), env, ctx);
  }

  return { request, controller, start, closed, disconnect, calls, messages, book, background, socketOpened: socketOpened.promise,
    firstClock: firstClock.promise, socketCloses: () => socketCloses };
}

const turnOfEventLoop = () => new Promise((resolve) => setImmediate(resolve));
const budgetUsed = (fixture) => fixture.book.get('total') ?? 0;

test('canceling while the initial reservation is in flight returns it without contacting OpenAI', async () => {
  const entered = deferred();
  const release = deferred();
  const app = fixture({ beforeReserve: () => { entered.resolve(); return release.promise; } });
  const response = app.request();
  await entered.promise;
  app.controller.abort();
  release.resolve();
  assert.equal((await response).status, 499);
  await Promise.all(app.background);
  assert.equal(app.background.length, 1);
  assert.deepEqual(app.calls, []);
  assert.equal(budgetUsed(app), 0);
  assert.equal(app.book.size, 1);
});

test('canceling while input moderation runs stops it and releases the unused reservation', async () => {
  const entered = deferred();
  const release = deferred();
  let moderationAborted = false;
  const app = fixture({ beforeModeration(isInput, signal) {
    if (!isInput) return;
    signal.addEventListener('abort', () => { moderationAborted = true; release.resolve(); }, { once: true });
    entered.resolve();
    return release.promise.then(() => signal.throwIfAborted());
  } });
  const response = app.request();
  await entered.promise;
  app.controller.abort();
  await turnOfEventLoop();
  release.resolve();
  assert.equal((await response).status, 499);
  assert.equal(moderationAborted, true);
  assert.deepEqual(app.calls, ['input', 'live']);
  assert.deepEqual(app.messages, []);
  assert.equal(app.socketCloses(), 1);
  assert.equal(budgetUsed(app), 0);
});

test('canceling live synthesis stops the audio clock and waits for final usage before settling', async () => {
  const app = fixture({ speak: false, deferClose: true });
  const response = app.request();
  await app.firstClock;
  app.controller.abort();
  await turnOfEventLoop();
  const beforeFinalization = { messages: app.messages.slice(), cost: budgetUsed(app), socketCloses: app.socketCloses() };
  app.closed();
  assert.equal((await response).status, 499);
  await Promise.all(app.background);
  assert.deepEqual(beforeFinalization, {
    messages: ['session.start', 'session.input_audio.append', 'session.close'],
    cost: TURN_RESERVATION, socketCloses: 0,
  });
  assert.equal(app.socketCloses(), 1);
  assert.deepEqual(app.calls, ['input', 'live']);
  assert.equal(budgetUsed(app), 2500);
  assert.equal(app.book.size, 1);
});

test('canceling after session.start waits for startup and closes with no audio frames', async () => {
  const app = fixture({ speak: false, deferStart: true, deferClose: true });
  const response = app.request();
  await app.socketOpened;
  app.controller.abort();
  await turnOfEventLoop();
  const beforeStartup = app.messages.slice();
  app.start();
  const afterStartup = app.messages.slice();
  app.closed();
  assert.equal((await response).status, 499);
  assert.deepEqual(beforeStartup, ['session.start']);
  assert.deepEqual(afterStartup, ['session.start', 'session.close']);
  assert.equal(budgetUsed(app), 2500);
});

test('when an abandoned session loses final usage its full reservation remains charged', async () => {
  const app = fixture({ speak: false, deferClose: true });
  const response = app.request();
  await app.firstClock;
  app.controller.abort();
  await turnOfEventLoop();
  const lastCommand = app.messages.at(-1);
  app.disconnect();
  assert.equal((await response).status, 499);
  assert.equal(lastCommand, 'session.close');
  assert.deepEqual(app.calls, ['input', 'live']);
  assert.equal(budgetUsed(app), TURN_RESERVATION);
});

test('failed moderation keeps audio private and settles known zero or actual usage', async () => {
  for (const [inputStatus, outputStatus, calls, cost] of [
    [503, 200, ['input', 'live'], 0],
    [200, 503, ['input', 'live', 'output'], 2500],
  ]) {
    const app = fixture({ inputStatus, outputStatus });
    const response = await app.request();
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: 'turn_unavailable' });
    assert.deepEqual(app.calls, calls);
    if (inputStatus !== 200) assert.deepEqual(app.messages, []);
    assert.equal(app.socketCloses(), 1);
    assert.equal(budgetUsed(app), cost);
    assert.equal(app.book.size, 1);
  }
});
