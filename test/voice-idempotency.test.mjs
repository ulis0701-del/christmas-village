import assert from 'node:assert/strict';
import test from 'node:test';
import { toBase64 } from '../docs/wav.js';
import { SantaBudget } from '../worker/budget.mjs';
import { TURN_RESERVATION } from '../worker/live.mjs';
import { createWorker } from '../worker/worker.mjs';

const ORIGIN = 'https://voice-test.example';
const HEADER = 'Idempotency-Key';
const FIRST_KEY = 'ab'.repeat(16);
const FRESH_KEY = 'cd'.repeat(16);
const QUESTION = '麋鹿在冬天吃什麼？';
const REPLY = '牠們會吃地衣喔。';
const VOICED = toBase64(new Uint8Array(new Int16Array(2_400).fill(1_500).buffer));
const SILENT = toBase64(new Uint8Array(4_800));

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function fixture({ initial = 0, pauseFirst = false } = {}) {
  const book = new Map([['total', initial]]);
  let committed = Promise.resolve();
  const ledger = new SantaBudget({ storage: { transaction(task) {
    const next = committed.then(() => task({
      get: (key) => book.get(key), put: (key, value) => book.set(key, value), delete: (key) => book.delete(key),
    }));
    committed = next.catch(() => {});
    return next;
  } } });
  const reservations = [];
  const provider = [];
  const upgraded = deferred();
  const release = deferred();
  let upgrades = 0;
  let starts = 0;
  async function sendBudget(action, id, amount) {
    return ledger.fetch(new Request('https://budget.internal/' + action, {
      method: 'POST', body: JSON.stringify({ id, amount }),
    }));
  }
  const worker = createWorker({ async fetchImpl(url, options) {
    const path = new URL(url).pathname;
    provider.push(path);
    if (path === '/v1/moderations') {
      const { input } = JSON.parse(options.body);
      return Response.json({ results: input.map(() => ({ flagged: false })) });
    }
    assert.equal(path, '/v1/live/sessions');
    upgrades++;
    if (pauseFirst && upgrades === 1) {
      upgraded.resolve();
      await release.promise;
    }
    options.signal.throwIfAborted();
    const socket = new EventTarget();
    const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    let spoken = false;
    socket.accept = () => {};
    socket.close = () => {};
    socket.send = (raw) => {
      const { type, session } = JSON.parse(raw);
      if (type === 'session.start') {
        starts++;
        queueMicrotask(() => emit({ type: 'session.started', session }));
      } else if (type === 'session.input_audio.append' && !spoken) {
        spoken = true;
        queueMicrotask(() => {
          emit({ type: 'session.output_audio.delta', delta: VOICED });
          emit({ type: 'session.output_transcript.delta', delta: REPLY, start_ms: 0, end_ms: 100 });
          for (let i = 0; i < 7; i++) emit({ type: 'session.output_audio.delta', delta: SILENT });
        });
      } else if (type === 'session.close') {
        queueMicrotask(() => emit({ type: 'session.closed', reason: 'close_requested', usage: { seconds: 3 } }));
      }
    };
    return { status: 101, webSocket: socket };
  } });
  const env = { SITE_ORIGIN: ORIGIN, OPEN_CHAT_ENABLED: 'true', OPENAI_API_KEY: 'nonsecret-test-value-123456789',
    VOICE_RATE_LIMITER: { limit: async () => ({ success: true }) },
    BUDGET: { idFromName: (name) => name, get: () => ({ fetch: (url, options) => {
      const action = new URL(url).pathname.slice(1);
      const { id, amount } = JSON.parse(options.body);
      if (action === 'reserve') reservations.push(id);
      return sendBudget(action, id, amount);
    } }) },
  };
  function request(key, { method = 'POST', signal } = {}) {
    const headers = new Headers({ Origin: ORIGIN, 'Content-Type': 'application/json' });
    if (key !== undefined) headers.set(HEADER, key);
    if (method === 'OPTIONS') {
      headers.set('Access-Control-Request-Method', 'POST');
      headers.set('Access-Control-Request-Headers', 'content-type,idempotency-key');
    }
    return worker.fetch(new Request('https://worker.example/open-chat/turn', {
      method, signal, headers, body: method === 'POST' ? JSON.stringify({ question: QUESTION, history: [] }) : undefined,
    }), env);
  }
  return { request, provider, reservations, upgraded: upgraded.promise, release: release.resolve,
    starts: () => starts, total: () => book.get('total'), sendBudget };
}

async function isDuplicate(response) {
  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), { error: 'turn_already_received' });
}

test('concurrent requests using one turn ID generate and charge a single spoken reply', async () => {
  const app = fixture({ pauseFirst: true });
  const first = app.request(FIRST_KEY);
  await app.upgraded;
  const replay = await app.request(FIRST_KEY);
  app.release();
  const sent = await first;
  await isDuplicate(replay);
  assert.equal(sent.status, 200);
  assert.ok((await sent.json()).audio);
  assert.equal(app.starts(), 1);
  assert.equal(app.total(), 2_500);
  assert.deepEqual(app.provider, ['/v1/moderations', '/v1/live/sessions', '/v1/moderations']);
  assert.deepEqual(app.reservations, [FIRST_KEY, FIRST_KEY]);
});

test('a settled turn rejects its replay and a fresh ID can ask the same question', async () => {
  const app = fixture();
  assert.equal((await app.request(FIRST_KEY)).status, 200);
  await isDuplicate(await app.request(FIRST_KEY));
  assert.equal((await app.request(FRESH_KEY)).status, 200);
  assert.equal(app.starts(), 2);
  assert.equal(app.total(), 5_000);
});

test('a canceled keyed turn frees its hold and remembers that it was already received', async () => {
  const app = fixture({ pauseFirst: true });
  const controller = new AbortController();
  const first = app.request(FIRST_KEY, { signal: controller.signal });
  await app.upgraded;
  controller.abort();
  app.release();
  assert.equal((await first).status, 499);
  assert.equal(app.total(), 0);
  await isDuplicate(await app.request(FIRST_KEY));
  assert.equal(app.starts(), 0);
  assert.deepEqual(app.provider, ['/v1/moderations', '/v1/live/sessions']);
});

test('a duplicate at the $10 ceiling is distinct from a newly rejected turn', async () => {
  const app = fixture({ initial: 10_000_000 - TURN_RESERVATION, pauseFirst: true });
  const first = app.request(FIRST_KEY);
  await app.upgraded;
  const [same, fresh] = await Promise.all([app.request(FIRST_KEY), app.request(FRESH_KEY)]);
  const held = app.total();
  app.release();
  assert.equal((await first).status, 200);
  await isDuplicate(same);
  assert.equal(fresh.status, 429);
  assert.deepEqual(await fresh.json(), { error: 'budget_limit' });
  assert.equal(held, 10_000_000);
  assert.equal(app.starts(), 1);
});

test('CORS permits the turn header and malformed IDs never enter the ledger', async () => {
  const app = fixture();
  const preflight = await app.request(undefined, { method: 'OPTIONS' });
  assert.equal(preflight.status, 204);
  assert.match(preflight.headers.get('Access-Control-Allow-Headers'), /\bidempotency-key\b/i);
  for (const invalid of ['', 'a'.repeat(31), 'a'.repeat(33), 'A'.repeat(32), 'g'.repeat(32), `${FIRST_KEY}, ${FRESH_KEY}`]) {
    const response = await app.request(invalid);
    assert.equal(response.status, 400, invalid);
    assert.deepEqual(await response.json(), { error: 'bad_turn_id' });
  }
  assert.deepEqual(app.provider, []);
  assert.deepEqual(app.reservations, []);
});

test('clients without the turn header keep independent legacy reservations', async () => {
  const app = fixture();
  const replies = await Promise.all([app.request(), app.request()]);
  assert.deepEqual(replies.map(({ status }) => status), [200, 200]);
  assert.equal(app.starts(), 2);
  assert.equal(new Set(app.reservations).size, 2);
  assert.ok(app.reservations.every((id) => /^[a-f0-9-]{36}$/u.test(id)));
  assert.equal(app.total(), 5_000);
});

test('a recent settled ID expires after 120 seconds while unsettled IDs remain held', async (t) => {
  let now = 1_500_000;
  t.mock.method(Date, 'now', () => now);
  const app = fixture();
  assert.equal((await app.sendBudget('reserve', FIRST_KEY, 1)).status, 200);
  assert.equal((await app.sendBudget('reserve', FRESH_KEY, 1)).status, 200);
  assert.equal((await app.sendBudget('settle', FIRST_KEY, 0)).status, 200);
  now += 119_999;
  assert.equal((await app.sendBudget('reserve', FIRST_KEY, 1)).status, 409);
  now++;
  assert.equal((await app.sendBudget('reserve', FIRST_KEY, 1)).status, 200);
  assert.equal((await app.sendBudget('reserve', FRESH_KEY, 1)).status, 409);
});

test('the recent settlement index retains the most recent 512 tokens', async () => {
  const app = fixture();
  const key = (i) => i.toString(16).padStart(32, '0');
  for (let i = 0; i <= 512; i++) {
    assert.equal((await app.sendBudget('reserve', key(i), 1)).status, 200);
    assert.equal((await app.sendBudget('settle', key(i), 0)).status, 200);
  }
  assert.equal((await app.sendBudget('reserve', key(512), 1)).status, 409);
  assert.equal((await app.sendBudget('reserve', key(1), 1)).status, 409);
  assert.equal((await app.sendBudget('reserve', key(0), 1)).status, 200);
});
