import assert from 'node:assert/strict';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { OPEN_CHAT_CAPTURE_SECONDS, VOICE_TURN_ID_HEADER } from '../docs/open-chat-turn.js';
import { readVoiceEvents, VOICE_STREAM_TYPE } from '../docs/voice-reply-stream.js';
import { RECORD_RATE, toBase64, wavFromPcm } from '../docs/wav.js';
import { APPLICATION_LIMIT, SantaBudget } from '../worker/budget.mjs';
import { TURN_RESERVATION } from '../worker/live.mjs';
import { createWorker } from '../worker/worker.mjs';

const ORIGIN = 'https://voice-test.example';
const AUDIO = wavFromPcm(new Uint8Array(RECORD_RATE * 2 + 1_600), RECORD_RATE);
const COST = 150; // 1.05 seconds, rounded up at USD $0.0045/minute.
const TURN_ID = '0123456789abcdef'.repeat(2);
const TEXT = '我不是說迷路，我是說麋鹿的腳印。';

function fixture({ enabled = true, realtime = false, rateLimited = false, total = 0, provider } = {}) {
  const entries = new Map([['total', total]]);
  let transactions = Promise.resolve();
  const ledger = new SantaBudget({ storage: { transaction(fn) {
    const next = transactions.then(() => fn({
      get: (key) => entries.get(key), put: (key, value) => entries.set(key, value),
      delete: (key) => entries.delete(key),
    }));
    transactions = next.catch(() => {});
    return next;
  } } });
  const calls = [];
  const charges = [];
  const rates = [];
  const worker = createWorker({ async fetchImpl(url, options) {
    const call = { url, options, held: entries.get('total') };
    calls.push(call);
    return provider ? provider(call) : Response.json({ text: TEXT, languages: [{ code: 'zh' }] });
  } });
  const env = {
    SITE_ORIGIN: ORIGIN,
    OPEN_CHAT_ENABLED: 'true',
    OPEN_CHAT_TRANSCRIPTION_ENABLED: String(enabled),
    OPEN_CHAT_REALTIME_ENABLED: String(realtime),
    OPENAI_API_KEY: 'nonsecret-transcription-test-key',
    VOICE_RATE_LIMITER: { async limit({ key }) {
      rates.push(key);
      return { success: !rateLimited };
    } },
    BUDGET: {
      idFromName(name) { assert.equal(name, 'lifetime-v1'); return name; },
      get() { return { async fetch(url, options) {
        const action = new URL(url).pathname.slice(1);
        const { amount } = JSON.parse(options.body);
        charges.push([action, amount]);
        return ledger.fetch(new Request(url, options));
      } }; },
    },
  };

  return {
    calls, charges, rates, total: () => entries.get('total'),
    request(path = 'transcribe', { method = 'POST', body = AUDIO, headers, signal, formId = false } = {}) {
      return worker.fetch(new Request('https://worker.example/open-chat/' + path, {
        method, signal,
        headers: { Origin: ORIGIN, ...(body instanceof FormData ? {} : { 'Content-Type': 'audio/wav' }),
          ...(formId ? {} : { [VOICE_TURN_ID_HEADER]: TURN_ID }), ...headers },
        body: method === 'POST' ? body : undefined,
        duplex: 'half',
      }), env);
    },
  };
}

test('the enabled status advertises transcription and keeps the existing status usable for old pages', async () => {
  const inactive = fixture({ enabled: false });
  assert.deepEqual(await (await inactive.request('status', { method: 'GET' })).json(), { available: true });
  assert.equal((await inactive.request()).status, 503);
  assert.deepEqual(inactive.calls, []);
  const app = fixture();
  assert.deepEqual(await (await app.request('status', { method: 'GET' })).json(),
    { available: true, transcription: true, voiceTurn: true, voiceGzip: true });
});

test('uploads only one WAV to GPT-Transcribe with Taiwanese Mandarin context after reserving the shared budget', async () => {
  const app = fixture();
  const response = await app.request();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { text: TEXT });
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.match(response.headers.get('Server-Timing'), /transcribe;dur=\d+/u);
  assert.deepEqual(app.charges, [['reserve', COST], ['settle', COST]]);
  assert.equal(app.total(), COST);
  assert.deepEqual(app.rates, ['transcribe:unidentified']);
  const [{ url, options, held }] = app.calls;
  assert.equal(app.calls.length, 1);
  assert.equal(held, COST);
  assert.equal(url, 'https://api.openai.com/v1/audio/transcriptions');
  assert.equal(options.method, 'POST');
  assert.equal(options.redirect, 'manual');
  assert.equal(new Headers(options.headers).get('Authorization'), 'Bearer nonsecret-transcription-test-key');
  assert.equal(options.body.get('model'), 'gpt-transcribe');
  assert.match(options.body.get('prompt'), /繁體中文.*麋鹿.*迷路/u);
  const file = options.body.get('file');
  assert.equal(file.type, 'audio/wav');
  assert.deepEqual(new Uint8Array(await file.arrayBuffer()), AUDIO);
});

test('foreign origins, bad IDs, unrelated request bodies and oversized or inconsistent WAV files never spend budget', async () => {
  const app = fixture();
  const invalidWav = AUDIO.slice();
  new DataView(invalidWav.buffer).setUint32(24, 8_000, true);
  const tooLong = wavFromPcm(new Uint8Array((OPEN_CHAT_CAPTURE_SECONDS * RECORD_RATE + 1) * 2), RECORD_RATE);
  for (const [options, status] of [
    [{ headers: { Origin: 'https://other.example' } }, 403],
    [{ headers: { [VOICE_TURN_ID_HEADER]: 'x' } }, 400],
    [{ headers: { 'Content-Type': 'application/json' }, body: '{"audio":"data"}' }, 400],
    [{ headers: { 'Content-Length': String(tooLong.length) } }, 400],
    [{ body: invalidWav }, 400],
    [{ body: AUDIO.subarray(0, AUDIO.length - 2) }, 400],
    [{ body: new ReadableStream({ start(sink) { sink.enqueue(tooLong); sink.close(); } }) }, 400],
  ]) {
    assert.equal((await app.request('transcribe', options)).status, status);
  }
  assert.deepEqual(app.calls, []);
  assert.deepEqual(app.charges, []);
});

test('rate limits, the lifetime ceiling and concurrent duplicate audio IDs block extra paid uploads', async () => {
  const limited = fixture({ rateLimited: true });
  assert.equal((await limited.request()).status, 429);
  assert.deepEqual(limited.charges, []);
  const spent = fixture({ total: APPLICATION_LIMIT - COST + 1 });
  const denied = await spent.request();
  assert.equal(denied.status, 429);
  assert.deepEqual(await denied.json(), { error: 'budget_limit' });
  assert.deepEqual(spent.calls, []);
  const app = fixture({ total: APPLICATION_LIMIT - COST });
  const responses = await Promise.all([app.request(), app.request()]);
  assert.deepEqual(responses.map(({ status }) => status).sort(), [200, 409]);
  assert.equal(app.calls.length, 1);
  assert.equal(app.total(), APPLICATION_LIMIT);
});

test('private numbers are rejected without echoing the text and a silent result can be retried', async () => {
  for (const [text, status, body] of [
    ['我的電話是０９１２３４５６７８。', 422, { error: 'private_question' }],
    ['', 200, { text: '' }],
  ]) {
    const app = fixture({ provider: () => Response.json({ text }) });
    const response = await app.request();
    assert.equal(response.status, status);
    assert.deepEqual(await response.json(), body);
    assert.equal(app.total(), COST);
  }
});

test('an aborted provider request keeps its reserved cost and cannot return or upload the same audio again', async () => {
  let started;
  const arrived = new Promise((resolve) => { started = resolve; });
  const app = fixture({ provider: ({ options }) => {
    started();
    return new Promise((_, reject) => {
      options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true });
    });
  } });
  const controller = new AbortController();
  const pending = app.request('transcribe', { signal: controller.signal });
  const early = await Promise.race([pending.then((response) => response.status), arrived.then(() => 'started')]);
  assert.equal(early, 'started');
  controller.abort();
  assert.equal((await pending).status, 499);
  assert.equal((await app.request()).status, 409);
  assert.equal(app.calls.length, 1);
  assert.equal(app.total(), COST);
});

function spokenRequest(history = []) {
  const body = new FormData();
  body.set('file', new Blob([AUDIO], { type: 'audio/wav' }), 'question.wav');
  body.set('history', JSON.stringify(history));
  return { body };
}

test('form-encoded IDs deduplicate with prior clients and malformed IDs never reach the provider', async () => {
  const app = fixture({provider:async ({url})=>url.endsWith('/live/sessions') ? liveAnswer(()=>{}) : Response.json({text:''})});
  const ask = (id, formId=true) => {
    const {body} = spokenRequest();
    body.set('turnId', id);
    return app.request('voice-turn',{body, formId});
  };
  assert.equal((await ask('bad')).status, 400);
  assert.equal((await ask('a'.repeat(32), false)).status, 400);
  assert.equal(app.charges.length,0);
  const response = await ask(TURN_ID);
  assert.equal(response.status,200);
  await response.text();
  assert.equal((await app.request('voice-turn', spokenRequest())).status,409);
  assert.equal(app.calls.filter(c=>c.url.endsWith('transcriptions')).length,1);
});

test('a smaller lossless upload reaches GPT as the same WAV and an oversized expansion is refused', async () => {
  const app = fixture({ provider: ({ options }) => {
    const wav = options.body.get('file');
    assert.equal(wav.type, 'audio/wav');
    return wav.arrayBuffer().then((bytes) => {
      assert.deepEqual(new Uint8Array(bytes), AUDIO);
      return Response.json({ text: '' });
    });
  } });
  const upload = (bytes) => {
    const { body } = spokenRequest();
    body.set('file', new Blob([gzipSync(bytes)], { type: 'application/gzip' }), 'question.wav.gz');
    return { body };
  };
  const tooLong = new Uint8Array(44 + 2 * (OPEN_CHAT_CAPTURE_SECONDS * RECORD_RATE + 1));
  assert.equal((await app.request('voice-turn', upload(tooLong))).status, 400);
  assert.deepEqual(app.charges, []);
  const response = await app.request('voice-turn', upload(AUDIO));
  assert.equal(response.status, 200);
  const frames = readVoiceEvents(response.body, { expectTranscript: true });
  assert.deepEqual((await frames.next()).value, { type: 'transcript', text: '' });
  await frames.return();
});

function liveAnswer(onStart) {
  const socket = new EventTarget();
  const voiced = toBase64(new Uint8Array(new Int16Array(2_400).fill(1_500).buffer));
  const silence = toBase64(new Uint8Array(4_800));
  let started = false;
  const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
  socket.accept = () => {};
  socket.close = () => {};
  socket.send = (raw) => {
    const event = JSON.parse(raw);
    if (event.type === 'session.start') {
      onStart(event.session);
      queueMicrotask(() => emit({ type: 'session.started', session: event.session }));
    } else if (event.type === 'session.input_audio.append' && !started) {
      started = true;
      queueMicrotask(() => {
        emit({ type: 'session.output_audio.delta', delta: voiced });
        emit({ type: 'session.output_transcript.delta', delta: '蹄子分兩半。', start_ms: 0, end_ms: 100 });
        for (let i = 0; i < 14; i++) emit({ type: 'session.output_audio.delta', delta: silence });
      });
    } else if (event.type === 'session.close') {
      queueMicrotask(() => emit({ type: 'session.closed', reason: 'close_requested', usage: { seconds: 3 } }));
    }
  };
  return { status: 101, webSocket: socket };
}

test('one recording streams the GPT transcript and a reviewed Cedar reply, opening the socket during transcription without starting it early', { timeout: 3000 }, async () => {
  const transcription = Promise.withResolvers();
  const socketReady = Promise.withResolvers();
  const review = Promise.withResolvers();
  const reviewed = Promise.withResolvers();
  const history = [{ question: '麋鹿的腳印長什麼樣子？', reply: '像兩個小月亮。' }];
  const transcript = '那為什麼呢？';
  const events = [];
  const app = fixture({ provider: async ({ url, options }) => {
    const path = new URL(url).pathname;
    if (path === '/v1/audio/transcriptions') return transcription.promise;
    if (path === '/v1/live/sessions') {
      socketReady.resolve();
      return liveAnswer((session) => events.push(session));
    }
    assert.equal(path, '/v1/moderations');
    const { input } = JSON.parse(options.body);
    if (input.at(-1) === transcript) {
      assert.deepEqual(input, [history[0].question, history[0].reply, transcript]);
      reviewed.resolve();
      await review.promise;
    }
    return Response.json({ results: input.map(() => ({ flagged: false })) });
  } });
  const response = await app.request('voice-turn', spokenRequest(history));
  assert.equal(response.status, 200);
  assert.match(response.headers.get('Content-Type'), new RegExp(VOICE_STREAM_TYPE, 'u'));
  await socketReady.promise;
  assert.equal(events.length, 0);
  const frames = readVoiceEvents(response.body, { expectTranscript: true });
  transcription.resolve(Response.json({ text: transcript }));
  assert.deepEqual((await frames.next()).value, { type: 'transcript', text: transcript });
  await reviewed.promise;
  assert.equal(events.length, 0);
  review.resolve();
  const part = (await frames.next()).value;
  assert.equal(part.type, 'part');
  assert.equal(part.reply, '蹄子分兩半。');
  assert.ok(part.audio);
  assert.equal((await frames.next()).value.type, 'done');
  assert.equal((await frames.next()).done, true);
  assert.equal(events.length, 1);
  assert.equal(events[0].audio.output.voice, 'cedar');
  assert.equal(app.calls.filter(({ url }) => url.endsWith('/live/sessions')).length, 1);
  assert.deepEqual(app.charges, [['reserve', COST + 2 * TURN_RESERVATION], ['settle', COST + 2_500]]);
});

test('an incomplete recording asks the browser to keep listening and never starts speech synthesis', async () => {
  let starts = 0;
  const app = fixture({ provider: ({ url }) => url.endsWith('/live/sessions')
    ? liveAnswer(() => { starts++; })
    : Response.json({ text: '老公公，我想問一下。' }) });
  const response = await app.request('voice-turn', spokenRequest());
  assert.equal(response.status, 200);
  const frames = readVoiceEvents(response.body, { expectTranscript: true });
  assert.deepEqual((await frames.next()).value, { type: 'transcript', text: '' });
  assert.equal((await frames.next()).value.type, 'done');
  assert.equal(starts, 0);
  assert.equal(app.total(), COST);
});

for (const tracks of [false, true]) test('reviewed Realtime follow-up keeps grandpa’s voice for ' +
  (tracks ? 'a corrected reindeer track question' : 'a free conversation'), { timeout: 3000 }, async () => {
  const speech = tracks ? '因為牠的腳尖分成兩瓣呀。' : '雪花裡有好多小冰晶呀。';
  const question = '為什麼呢？';
  const previous = tracks ? [{ question: '雪橇可以飛嗎？不對，我是說，麋鹿腳印長什麼樣子？', reply: '像兩個小月亮。' }] :
    [{ question: '雪橇可以飛嗎？不對，我是說，白雪看起來為什麼會亮？', reply: '它會把陽光反射出來。' }];
  const finished = Promise.withResolvers();
  const heard = Promise.withResolvers();
  const review = Promise.withResolvers();
  const reviewed = Promise.withResolvers();
  const messages = [];
  const socket = new EventTarget();
  socket.accept = () => {};
  socket.close = () => {};
  const emit = (event) => socket.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
  socket.send = (raw) => {
    const event = JSON.parse(raw);
    messages.push(event);
    if (event.type === 'session.update') {
      queueMicrotask(() => emit({ type: 'session.updated', session: { ...event.session, model: 'gpt-realtime-2.1-mini' } }));
    } else if (event.type === 'response.create') {
      queueMicrotask(async () => {
        emit({ type: 'response.created', response: { id: 'resp_test' } });
        const eventIds = { response_id: 'resp_test', item_id: 'msg_test', content_index: 0 };
        emit({ type: 'response.output_audio.delta', ...eventIds,
          delta: toBase64(new Uint8Array(new Int16Array(2_400).fill(2_000).buffer)) });
        emit({ type: 'response.output_audio_transcript.done', ...eventIds, transcript: speech });
        heard.resolve();
        await finished.promise;
        emit({ type: 'response.done', response: {
          id: 'resp_test', status: 'completed',
          output: [{ id: 'msg_test', type: 'message', role: 'assistant',
            content: [{ type: 'output_audio', transcript: speech }] }],
          usage: { input_tokens: 400, output_tokens: 40,
            input_token_details: { text_tokens: 400 }, output_token_details: { text_tokens: 10, audio_tokens: 30 } },
        } });
      });
    }
  };
  const app = fixture({ realtime: true, provider: async ({ url, options }) => {
    const route = new URL(url);
    if (route.pathname === '/v1/audio/transcriptions') return Response.json({ text: question });
    if (route.pathname === '/v1/realtime') {
      assert.equal(route.searchParams.get('model'), 'gpt-realtime-2.1-mini');
      return { status: 101, webSocket: socket };
    }
    assert.equal(route.pathname, '/v1/moderations');
    const { input } = JSON.parse(options.body);
    if (input[0] === speech) {
      reviewed.resolve();
      await review.promise;
    }
    return Response.json({ results: input.map(() => ({ flagged: false })) });
  } });
  const response = await app.request('voice-turn', spokenRequest(previous));
  const frames = readVoiceEvents(response.body, { expectTranscript: true });
  assert.deepEqual((await frames.next()).value, { type: 'transcript', text: question });
  let delivered = false;
  const playback = frames.next().then((value) => { delivered = true; return value; });
  await heard.promise;
  await reviewed.promise;
  assert.equal(delivered, false);
  review.resolve();
  await Promise.resolve();
  assert.equal(delivered, false);
  finished.resolve();
  assert.equal((await playback).value.reply, speech);
  assert.equal((await frames.next()).value.type, 'done');
  const [update, create] = messages;
  assert.equal(update.session.audio.output.voice, 'ash');
  assert.equal(update.session.audio.output.speed, 1);
  assert.match(create.response.instructions, /七十歲.*台灣.*低沉/u);
  assert.match(create.response.instructions, /每秒.*五個字/u);
  assert.equal(create.response.reasoning.effort, 'minimal');
  assert.match(create.response.instructions, /四歲.*小朋友/u);
  const sent = create.response.input.map((item) => item.content[0].text);
  if (tracks) {
    assert.match(create.response.instructions, /逐字朗讀/u);
    assert.deepEqual(sent, [speech]);
  } else {
    assert.match(create.response.instructions, /開口就說答案，第一句避開「故事裡」/u);
    assert.match(create.response.instructions, /前一句.*8 到 12 字.*不重複/u);
    assert.deepEqual(sent, ['白雪看起來為什麼會亮？', previous[0].reply, question]);
  }
  assert.equal(app.total(), COST + 864);
});
