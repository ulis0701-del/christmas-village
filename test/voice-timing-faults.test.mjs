import assert from 'node:assert/strict';
import test from 'node:test';
import { toBase64 } from '../docs/wav.js';
import { SantaBudget } from '../worker/budget.mjs';
import { TURN_RESERVATION } from '../worker/live.mjs';
import { createWorker } from '../worker/worker.mjs';

const ORIGIN = 'https://voice-test.example';
const QUESTION = '麋鹿在冬天吃什麼？';
const REPLY = '牠們會吃地衣喔。';
const VOICED = toBase64(new Uint8Array(new Int16Array(2_400).fill(1_500).buffer));
const quietFrames = new Map([75, 100, 125].map((ms) => [ms, toBase64(new Uint8Array(ms * 48))]));
const nextTask = () => new Promise((resolve) => setImmediate(resolve));

function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

function gate() {
  const entered = deferred();
  const released = deferred();
  return {
    reached: entered.promise, release: released.resolve,
    wait(value) { entered.resolve(value); return released.promise; },
  };
}

function memoryLedger(initial = 0) {
  const entries = new Map([['total', initial]]);
  let pending = Promise.resolve();
  let highWater = initial;
  const transaction = {
    get: (key) => entries.get(key),
    put(key, value) {
      entries.set(key, value);
      if (key === 'total') highWater = Math.max(highWater, value);
    },
    delete: (key) => entries.delete(key),
  };
  const ledger = new SantaBudget({ storage: { transaction(task) {
    // Allow concurrent callers but commit one transaction at a time like the binding.
    const result = pending.then(() => task(transaction));
    pending = result.catch(() => {});
    return result;
  } } });
  return {
    fetch: (request) => ledger.fetch(request),
    total: () => entries.get('total'),
    highWater: () => highWater,
    holds: () => entries.size - 1,
  };
}

function voiceFixture({ ledger = memoryLedger(), pauses = {}, flagged = false, rejectUpgradeOnAbort = false } = {}) {
  const controller = new AbortController();
  const commands = [];
  const upstream = [];
  const budget = [];
  const work = [];
  const reserved = deferred();
  const sent = { start: deferred(), clock: deferred(), close: deferred() };
  const socket = new EventTarget();
  let session;
  let transportCloses = 0;
  const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
  const audio = (delta = VOICED) => emit({ type: 'session.output_audio.delta', delta });
  const started = () => emit({ type: 'session.started', event_id: 'evt_started', session });
  const closed = (usage = { seconds: 3 }, reason = 'close_requested') => {
    emit({ type: 'session.closed', event_id: 'evt_closed', session, reason, usage });
  };
  const disconnect = () => socket.dispatchEvent(new Event('close'));
  const note = (delta = REPLY, event_id = 'evt_reply', start_ms = 0, end_ms = 100) => {
    const event = { type: 'session.output_transcript.delta', delta, event_id, start_ms, end_ms };
    emit(event);
    return event;
  };
  function tail(frameMs = 100) {
    for (let elapsed = 0; elapsed < 1_500 && !commands.some(({ type }) => type === 'session.close'); elapsed += frameMs) {
      audio(quietFrames.get(frameMs));
    }
  }

  socket.accept = () => {};
  socket.close = () => { transportCloses++; };
  socket.send = (raw) => {
    const event = JSON.parse(raw);
    commands.push({ type: event.type, aborted: controller.signal.aborted });
    if (event.type === 'session.start') {
      session = event.session;
      sent.start.resolve();
    } else if (event.type === 'session.input_audio.append') {
      sent.clock.resolve();
    } else if (event.type === 'session.close') {
      sent.close.resolve();
    }
  };

  const worker = createWorker({ fetchImpl: async (url, options) => {
    const path = new URL(url).pathname;
    if (path === '/v1/live/sessions') {
      upstream.push({ phase: 'upgrade', aborted: options.signal.aborted });
      await pauses.upgrade?.wait(options.signal);
      if (rejectUpgradeOnAbort) options.signal.throwIfAborted();
      return { status: 101, webSocket: socket };
    }
    assert.equal(path, '/v1/moderations');
    const { input } = JSON.parse(options.body);
    const phase = input[0] === QUESTION ? 'input' : 'output';
    upstream.push({ phase, aborted: options.signal.aborted, input });
    await pauses[phase]?.wait(options.signal);
    return Response.json({ results: input.map(() => ({ flagged: phase === 'output' && flagged })) });
  } });
  const env = {
    SITE_ORIGIN: ORIGIN, OPENAI_API_KEY: 'nonsecret-local-test-value-123456', OPEN_CHAT_ENABLED: 'true',
    VOICE_RATE_LIMITER: { limit: async () => ({ success: true }) },
    BUDGET: { idFromName: (name) => name, get: () => ({ fetch: async (url, options) => {
      const action = new URL(url).pathname.slice(1);
      const { id, amount } = JSON.parse(options.body);
      budget.push({ action, id, amount });
      await pauses[action]?.wait();
      const response = await ledger.fetch(new Request(url, options));
      if (action === 'reserve') reserved.resolve(response.status);
      return response;
    } }) },
  };
  function request() {
    const req = new Request('https://worker.example/open-chat/turn', {
      method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      signal: controller.signal, body: JSON.stringify({ question: QUESTION, history: [] }),
    });
    return worker.fetch(req, env, { waitUntil: (promise) => work.push(promise) });
  }
  return { request, controller, ledger, commands, upstream, budget, work, reserved: reserved.promise,
    sent, emit, audio, note, tail, started, closed, disconnect, transportCloses: () => transportCloses };
}

async function completeReply(turn) {
  await turn.sent.start.promise;
  turn.started();
  await turn.sent.clock.promise;
  turn.audio();
  const caption = turn.note();
  turn.tail();
  await turn.sent.close.promise;
  return caption;
}

test('a replayed transcript ID during the close handshake preserves the one reviewed answer', async () => {
  const turn = voiceFixture();
  const response = turn.request();
  const caption = await completeReply(turn);
  turn.emit(caption);
  turn.closed();
  const body = await (await response).json();
  assert.equal(body.reply, REPLY);
  assert.ok(body.audio);
  assert.deepEqual(turn.upstream.filter(({ phase }) => phase === 'output').map(({ input }) => input), [[REPLY]]);
});

test('conflicting text with the same transcript ID cannot release the earlier audio', async () => {
  const turn = voiceFixture();
  const response = turn.request();
  const caption = await completeReply(turn);
  turn.emit({ ...caption, delta: '之後還會啃樹皮。' });
  turn.closed();
  const body = await (await response).json();
  assert.equal(body.audio, null);
  assert.notEqual(body.reply, REPLY);
  assert.equal(turn.ledger.total(), 2_500);
});

test('cancellation while awaiting an early verdict skips a second review after an unconfirmed close', async () => {
  const output = gate();
  const turn = voiceFixture({ pauses: { output } });
  const response = turn.request();
  const signal = await Promise.all([completeReply(turn), output.reached]).then(([, signal]) => signal);
  turn.disconnect();
  await nextTask();
  turn.controller.abort();
  assert.equal(signal.aborted, true);
  output.release();
  assert.equal((await response).status, 499);
  assert.deepEqual(turn.upstream.map(({ phase }) => phase), ['input', 'upgrade', 'output']);
  assert.equal(turn.ledger.total(), TURN_RESERVATION);
});

function randomFor(seed) {
  let state = (seed ^ 0x5a17e991) >>> 0;
  return (limit) => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) % limit;
  };
}

const stages = ['reserve', 'input', 'upgrade-error', 'upgrade-late', 'startup', 'voice', 'closing',
  'output', 'settle', 'approved', 'blocked', 'unknown'];
const earlyStages = new Map([
  ['reserve', []], ['input', ['input', 'upgrade']], ['upgrade-error', ['input', 'upgrade']], ['upgrade-late', ['input', 'upgrade']],
]);

async function exerciseTiming(stage, random) {
  const early = earlyStages.has(stage);
  const boundary = stage.startsWith('upgrade-') ? 'upgrade' : stage;
  const pause = gate();
  const { seconds, cost } = [{ seconds: 1.2, cost: 1_000 }, { seconds: 3, cost: 2_500 },
    { seconds: 6, cost: 5_000 }][random(3)];
  const unknownMode = stage === 'unknown' ? random(4) : null;
  const providerBlocked = stage === 'blocked' && random(2) === 0;
  const turn = voiceFixture({ pauses: { [boundary]: pause },
    rejectUpgradeOnAbort: stage === 'upgrade-error', flagged: stage === 'blocked' && !providerBlocked });
  const response = turn.request();
  const abort = () => turn.controller.abort();
  const withClock = !early && stage !== 'startup';
  const hasCaption = withClock && stage !== 'voice';

  if (early) {
    const signal = await pause.reached;
    abort();
    if (signal) assert.equal(signal.aborted, true);
    pause.release();
  } else {
    await turn.sent.start.promise;
    if (stage === 'startup') abort();
    turn.started();
    for (let i = random(4); i > 0; i--) turn.started();
    if (withClock) await turn.sent.clock.promise;
    if (stage === 'voice') abort();
    let caption;
    if (hasCaption) {
      const split = 2 + random(4);
      const audioFirst = random(2) === 0;
      if (audioFirst) turn.audio();
      const first = turn.note(REPLY.slice(0, split), 'evt_1', 0, 50);
      if (!audioFirst) turn.audio();
      if (random(2)) turn.emit(first);
      const last = turn.note(REPLY.slice(split), 'evt_2', 50, 100);
      caption = random(2) ? first : last;
      if (random(2)) await nextTask();
      turn.tail([75, 100, 125][random(3)]);
    }
    await turn.sent.close.promise;
    if (stage === 'closing' || stage === 'unknown') abort();
    if (turn.controller.signal.aborted) {
      // Any attempt to decode these abandoned packets would fail before final usage arrives.
      turn.audio('*invalid*');
      turn.emit({ type: 'session.output_transcript.delta', event_id: 'evt_late', delta: 17 });
      turn.started();
    } else {
      turn.emit(caption);
    }
    if (unknownMode === 0) turn.disconnect();
    else if (unknownMode === 1) turn.emit({ type: 'error', event_id: 'evt_error' });
    if (unknownMode !== 0) {
      const usage = unknownMode === null || unknownMode === 1 ? { seconds }
        : unknownMode === 2 ? {} : { seconds: -1 };
      turn.closed(usage, providerBlocked ? 'content' : 'close_requested');
      turn.closed({ seconds: 15 }); // Duplicate terminal delivery cannot change the first result.
    }
    if (stage === 'output' || stage === 'settle') {
      const signal = await pause.reached;
      assert.equal(turn.ledger.total(), TURN_RESERVATION);
      abort();
      if (signal) assert.equal(signal.aborted, true);
      pause.release();
    }
  }

  const res = await response;
  assert.equal(turn.work.length, 1);
  assert.equal(await turn.work[0], res);
  const body = await res.json();
  if (stage === 'approved') {
    assert.equal(res.status, 200);
    assert.equal(body.reply, REPLY);
    assert.ok(body.audio);
  } else if (stage === 'blocked') {
    assert.equal(res.status, 200);
    assert.equal(body.endSession, true);
    assert.equal(body.audio, null);
  } else {
    assert.equal(res.status, 499);
    assert.deepEqual(body, { error: 'turn_cancelled' });
  }

  const phases = earlyStages.get(stage) ?? ['input', 'upgrade', ...(hasCaption ? ['output'] : [])];
  assert.deepEqual(turn.upstream.map(({ phase }) => phase), phases);
  assert.equal(turn.upstream.some(({ aborted }) => aborted), false);
  const kinds = turn.commands.map(({ type }) => type);
  assert.equal(kinds.filter((type) => type === 'session.start').length, early ? 0 : 1);
  assert.equal(kinds.includes('session.input_audio.append'), withClock);
  assert.equal(kinds.filter((type) => type === 'session.close').length, early ? 0 : 1);
  assert.equal(turn.commands.some(({ type, aborted }) => aborted && type !== 'session.close'), false);
  assert.equal(turn.transportCloses(), !early || stage === 'input' || stage === 'upgrade-late' ? 1 : 0);
  const due = early ? 0 : unknownMode !== null && unknownMode !== 1 ? TURN_RESERVATION : cost;
  assert.deepEqual(turn.budget.map(({ action, amount }) => [action, amount]),
    [['reserve', TURN_RESERVATION], ['settle', due]]);
  assert.equal(turn.budget[0].id, turn.budget[1].id);
  assert.equal(turn.ledger.total(), due);
  assert.equal(turn.ledger.holds(), 0);
}

test('96 fixed seeds interleave cancellation, duplicate events, approval and unknown usage', async () => {
  for (let seed = 1; seed <= 96; seed++) {
    const stage = stages[(seed - 1) % stages.length];
    try {
      await exerciseTiming(stage, randomFor(seed));
    } catch (cause) {
      throw new Error(`Timing seed ${seed}, ${stage}`, { cause });
    }
  }
});

test('24 concurrent batches reach $10 atomically and only charge each admitted turn once', async () => {
  const cap = 10_000_000;
  for (let seed = 1001; seed <= 1024; seed++) {
    const random = randomFor(seed);
    const slots = 2 + random(4);
    const initial = cap - slots * TURN_RESERVATION;
    const ledger = memoryLedger(initial);
    const trials = Array.from({ length: slots + 3 + random(6) }, () => {
      const input = gate();
      const turn = voiceFixture({ ledger, pauses: { input } });
      return { turn, input, response: turn.request() };
    });
    try {
      const approvals = await Promise.all(trials.map(({ turn }) => turn.reserved));
      assert.equal(approvals.filter((status) => status === 200).length, slots);
      assert.equal(ledger.total(), cap);

      const costs = await Promise.all(trials.map(async ({ turn, input, response }, index) => {
        if (approvals[index] !== 200) {
          const res = await response;
          assert.equal(res.status, 429);
          assert.deepEqual(await res.json(), { error: 'budget_limit' });
          assert.equal(turn.upstream.length, 0);
          assert.deepEqual(turn.budget.map(({ action }) => action), ['reserve']);
          return { cost: 0, openHold: false };
        }
        const mode = random(3);
        const signal = await input.reached;
        if (mode === 0) {
          turn.controller.abort();
          assert.equal(signal.aborted, true);
          input.release();
          assert.equal((await response).status, 499);
          assert.deepEqual(turn.budget.map(({ action, amount }) => [action, amount]),
            [['reserve', TURN_RESERVATION], ['settle', 0]]);
          return { cost: 0, openHold: false };
        }
        input.release();
        if (mode === 1) {
          await turn.sent.start.promise;
          turn.started();
          turn.emit({ type: 'error', event_id: 'evt_failed' });
          assert.equal((await response).status, 503);
          assert.deepEqual(turn.budget.map(({ action }) => action), ['reserve']);
          return { cost: TURN_RESERVATION, openHold: true };
        }
        await completeReply(turn);
        turn.closed();
        turn.closed({ seconds: 15 });
        const res = await response;
        assert.equal(res.status, 200);
        assert.ok((await res.json()).audio);
        assert.deepEqual(turn.budget.map(({ action, amount }) => [action, amount]),
          [['reserve', TURN_RESERVATION], ['settle', 2_500]]);
        return { cost: 2_500, openHold: false };
      }));
      assert.equal(ledger.total(), initial + costs.reduce((total, { cost }) => total + cost, 0));
      assert.equal(ledger.holds(), costs.filter(({ openHold }) => openHold).length);
      assert.equal(ledger.highWater(), cap);
    } catch (cause) {
      throw new Error(`Concurrent budget seed ${seed}`, { cause });
    }
  }
});
