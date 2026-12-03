import assert from 'node:assert/strict';
import test from 'node:test';
import { SantaBudget, APPLICATION_LIMIT } from '../worker/budget.mjs';
import { cleanWords, TURN_RESERVATION } from '../worker/openai.mjs';
import { checkedWave, createWorker } from '../worker/worker.mjs';
import { MAX_RECORD_SECONDS, RECORD_RATE, fromBase64, toBase64, wavFromPcm } from '../docs/wav.js';
import { encodeSpeech } from '../docs/voice-recorder.js';

const ORIGIN = 'https://ulis0701-del.github.io';
const TEST_CODE = 'fixture-family-code-for-local-tests';
const TEST_KEY = 'fixture-provider-key-for-local-tests';
const CHILD = '我喜歡看雪和麋鹿。';
const SANTA = '你喜歡麋鹿呀。牠的腳印像什麼呢？';
const samples48k = Float32Array.from({ length: 48_000 }, (_, i) => Math.sin(i * 0.04) * 0.15);
const captured = encodeSpeech([samples48k], 48_000);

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

function providerFixture({ flaggedInput = false, flaggedOutput = false, incorrectAudio = false, outage = false } = {}) {
  const calls = [];
  let capturedRequest;
  function fakeVoice() {
    const socket = new EventTarget();
    const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    socket.accept = () => queueMicrotask(() => emit({ type: 'session.created' }));
    socket.close = () => {};
    socket.send = (raw) => {
      const { type, response } = JSON.parse(raw);
      assert.equal(type, 'response.create');
      assert.equal(response.conversation, 'none');
      assert.deepEqual(response.output_modalities, ['audio']);
      assert.equal(response.audio.output.format.rate, 24_000);
      assert.equal(response.max_output_tokens, 720);
      emit({ type: 'response.output_audio.delta', delta: toBase64(new Uint8Array(4000)) });
      const text = response.input[0].content[0].text;
      emit({ type: 'response.output_audio_transcript.done', transcript: incorrectAudio ? '額外的句子。' : text });
      emit({ type: 'response.done', response: { status: 'completed' } });
    };
    return { status: 101, webSocket: socket };
  }
  const fetchImpl = async (url, request) => {
    assert.equal(request.headers.get('Authorization'), `Bearer ${TEST_KEY}`);
    assert.equal(request.redirect, 'manual');
    const path = new URL(url).pathname;
    calls.push(path);
    if (path.endsWith('/transcriptions')) {
      assert.equal(request.body.get('model'), 'gpt-transcribe');
      assert.equal(request.body.get('file').type, 'audio/wav');
      return outage ? new Response(null, { status: 502 }) : Response.json({ text: CHILD });
    }
    if (path.endsWith('/moderations')) {
      const { input } = JSON.parse(request.body);
      const isOutput = calls.includes('/v1/responses');
      return Response.json({ results: input.map(() => ({ flagged: isOutput ? flaggedOutput : flaggedInput })) });
    }
    if (path.endsWith('/responses')) {
      capturedRequest = JSON.parse(request.body);
      return Response.json({
        status: 'completed', usage: { input_tokens: 378, output_tokens: 31 },
        output: [{ type: 'message', content: [{ type: 'output_text', text: SANTA }] }],
      });
    }
    if (path.endsWith('/realtime')) {
      assert.equal(new URL(url).searchParams.get('model'), 'gpt-realtime-2.1-mini');
      return fakeVoice();
    }
    throw new Error(`Unexpected provider call ${path}`);
  };
  return { calls, fetchImpl, chat: () => capturedRequest };
}

function setup(options = {}) {
  const book = ledger(options.total);
  const fixture = providerFixture(options);
  const handler = createWorker(fixture);
  const env = { SITE_ORIGIN: ORIGIN, OPENAI_API_KEY: TEST_KEY, FAMILY_ACCESS_CODE: TEST_CODE,
    OPENAI_ZDR_CONFIRMED: options.disabled ? 'false' : 'true', BUDGET: book.binding };
  function request(path, { method = 'POST', body = {}, code = TEST_CODE, origin = ORIGIN } = {}) {
    return handler.fetch(new Request(`https://worker.example/${path}`, {
      method, headers: { Origin: origin, Authorization: `Bearer ${code}`, 'Content-Type': 'application/json' },
      body: ['GET', 'OPTIONS'].includes(method) ? undefined : JSON.stringify(body),
    }), env);
  }
  return { request, book, fixture };
}

test('44.1/48 kHz input is converted to a canonical, time-limited 16 kHz PCM file', () => {
  const clip = checkedWave(captured);
  assert.equal(clip.length, 44 + RECORD_RATE * 2);
  const clip44k = checkedWave(encodeSpeech([new Float32Array(44_100).fill(.04)], 44_100));
  assert.equal(clip44k.length, clip.length);
  const pcm = new Uint8Array(RECORD_RATE * (MAX_RECORD_SECONDS + 1) * 2);
  assert.equal(checkedWave(toBase64(wavFromPcm(pcm, RECORD_RATE))), null);
  const corrupt = fromBase64(captured);
  new DataView(corrupt.buffer).setUint32(24, 1, true);
  assert.equal(checkedWave(toBase64(corrupt)), null);
  assert.equal(checkedWave('invalid%%%%'), null);
});

test('disabled setup, foreign origin, wrong family code and invalid audio call no provider', async () => {
  const locked = setup({ disabled: true });
  assert.deepEqual(await (await locked.request('status', { method: 'GET' })).json(), { available: false });
  assert.equal((await locked.request('turn', { body: { audio: captured } })).status, 503);
  assert.equal(locked.fixture.calls.length, 0);
  const enabled = setup();
  assert.equal((await enabled.request('turn', { origin: 'https://else.example' })).status, 403);
  assert.equal((await enabled.request('access', { code: 'wrong' })).status, 401);
  assert.equal((await enabled.request('turn', { body: { audio: 'abc' } })).status, 400);
  assert.equal(enabled.fixture.calls.length, 0);
  assert.equal(enabled.book.budget.get('total'), 0);
});

test('authorized turns use Sol Low with limited history and return moderated text and matching speech', async () => {
  const app = setup();
  const entry = { child: '我看見燈。', santa: '燈像星星一樣溫暖。' };
  const answer = await app.request('turn', { body: { audio: captured, history: Array(8).fill(entry) } });
  assert.equal(answer.status, 200);
  const data = await answer.json();
  assert.equal(data.reply, SANTA);
  assert.equal(data.transcript, CHILD);
  assert.equal(new DataView(fromBase64(data.audio).buffer).getUint32(24, true), 24_000);
  const chat = app.fixture.chat();
  assert.equal(chat.model, 'gpt-6.2-sol');
  assert.deepEqual(chat.reasoning, { effort: 'low' });
  assert.equal(chat.store, false);
  assert.equal(chat.input.length, 8);
  assert.equal(chat.input.at(-1).content, CHILD);
  assert.equal(chat.input[1].content, entry.child);
  assert.ok(app.book.budget.get('total') < TURN_RESERVATION);
  assert.equal(app.book.budget.size, 1);
});

test('flagged input or output gives a grown-up safety reply without passing unsafe speech to the browser', async () => {
  for (const flag of ['flaggedInput', 'flaggedOutput']) {
    const app = setup({ [flag]: true });
    const answer = await app.request('turn', { body: { audio: captured } });
    const data = await answer.json();
    assert.equal(data.endSession, true);
    assert.match(data.reply, /信任的大人/);
    assert.equal(data.transcript, '');
    assert.equal(app.fixture.calls.includes('/v1/responses'), flag === 'flaggedOutput');
  }
});

test('speech that does not read the moderated text is discarded', async () => {
  const app = setup({ incorrectAudio: true });
  const answer = await app.request('turn', { body: { audio: captured } });
  const data = await answer.json();
  assert.equal(data.reply, SANTA);
  assert.equal(data.audio, null);
});

test('budget is reserved before any provider calls, including under simultaneous requests', async () => {
  const app = setup({ total: APPLICATION_LIMIT - TURN_RESERVATION });
  const turns = await Promise.all(Array.from({ length: 8 }, () => app.request('turn', { body: { audio: captured } })));
  assert.equal(turns.filter((response) => response.status === 200).length, 1);
  assert.equal(turns.filter((response) => response.status === 429).length, 7);
  assert.equal(app.fixture.calls.filter((path) => path.endsWith('/transcriptions')).length, 1);
  assert.ok(app.book.budget.get('total') <= APPLICATION_LIMIT);
});

test('unconfirmed provider failure is charged at the reserved amount with no paid retry', async () => {
  const app = setup({ outage: true });
  const response = await app.request('turn', { body: { audio: captured } });
  assert.equal(response.status, 503);
  assert.equal(app.book.budget.get('total'), TURN_RESERVATION);
  assert.deepEqual(app.fixture.calls, ['/v1/audio/transcriptions']);
});

test('obvious contact information is stripped while subsequent story details are kept', () => {
  const result = cleanWords('我住在某巷三號，我喜歡雪。電話是 0912-345-678。', 112);
  assert.ok(!result.includes('某巷'));
  assert.ok(!result.includes('0912'));
  assert.ok(result.includes('我喜歡雪'));
});
