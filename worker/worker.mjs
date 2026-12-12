import { isTopic, MAX_RECENT_TOPICS } from '../docs/voice-topics.js';
import {
  OPEN_CHAT_BYTE_LIMIT, OPEN_CHAT_CAPTURE_SECONDS, readOpenHistory, readOpenQuestion, readOpenTurn,
  VOICE_TURN_ID_HEADER, VOICE_TURN_ID_PATTERN,
} from '../docs/open-chat-turn.js';
import { hasUsableVoiceText } from '../docs/voice-context.js';
import { VOICE_STREAM_TYPE } from '../docs/voice-reply-stream.js';
import { RECORD_RATE } from '../docs/wav.js';
import { SantaBudget, budgetRequest, TURN_ALREADY_RECEIVED } from './budget.mjs';
import {
  prepareConversationVoice, runConversation, runOpenConversation, transcribeSpeech, TURN_RESERVATION, wantsVoiceDetail,
} from './openai.mjs';

export { SantaBudget };

const MAX_BODY = 512;
const WAV_HEADER_SIZE = 44;
const PCM_BYTES_PER_SECOND = RECORD_RATE * 2;
const MAX_RECORDING_BYTES = WAV_HEADER_SIZE + OPEN_CHAT_CAPTURE_SECONDS * PCM_BYTES_PER_SECOND;
const MAX_VOICE_TURN_BYTES = MAX_RECORDING_BYTES + OPEN_CHAT_BYTE_LIMIT + 2048;
const TRANSCRIPTION_MICROS_PER_SECOND = 75; // GPT-Transcribe, USD $0.0045 per minute.
const decoder = new TextDecoder();
const encoder = new TextEncoder();

async function readBytes(request, type, byteLimit) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== type || !request.body) {
    throw new Error('Invalid request body');
  }
  if (Number(request.headers.get('Content-Length')) > byteLimit) throw new Error('Oversize body');
  const reader = request.body.getReader();
  const chunks = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > byteLimit) {
      await reader.cancel();
      throw new Error('Oversize body');
    }
    chunks.push(value);
  }
  const data = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    data.set(chunk, position);
    position += chunk.byteLength;
  }
  return data;
}

function recordingCost(bytes) {
  const size = bytes.byteLength - WAV_HEADER_SIZE;
  if (bytes.byteLength > MAX_RECORDING_BYTES || size < 2 || size % 2) throw new Error('Invalid microphone recording size');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (offset, end) => decoder.decode(bytes.subarray(offset, end));
  if (tag(0, 4) !== 'RIFF' || tag(8, 16) !== 'WAVEfmt ' || tag(36, 40) !== 'data' ||
      view.getUint32(4, true) !== bytes.byteLength - 8 || view.getUint32(16, true) !== 16 ||
      view.getUint16(20, true) !== 1 || view.getUint16(22, true) !== 1 ||
      view.getUint32(24, true) !== RECORD_RATE || view.getUint32(28, true) !== PCM_BYTES_PER_SECOND ||
      view.getUint16(32, true) !== 2 || view.getUint16(34, true) !== 16 ||
      view.getUint32(40, true) !== size) {
    throw new Error('Invalid microphone WAV format');
  }
  return Math.ceil(size / PCM_BYTES_PER_SECOND) * TRANSCRIPTION_MICROS_PER_SECOND;
}

async function readVoiceTurn(request) {
  const bytes = await readBytes(request, 'multipart/form-data', MAX_VOICE_TURN_BYTES);
  const parsed = await new Response(bytes, { headers: { 'Content-Type': request.headers.get('Content-Type') } }).formData();
  const file = parsed.get('file');
  const history = parsed.get('history');
  const turnId = parsed.get('turnId');
  if (turnId !== null && (typeof turnId !== 'string' || turnId.length !== 32 || !VOICE_TURN_ID_PATTERN.test(turnId))) {
    return { error: 'bad_turn_id' };
  }
  if ([...parsed.keys()].length !== (turnId === null ? 2 : 3) || !(file instanceof Blob) || !['audio/wav', 'application/gzip'].includes(file.type) ||
      file.size > MAX_RECORDING_BYTES || typeof history !== 'string' ||
      encoder.encode(history).length > OPEN_CHAT_BYTE_LIMIT) {
    throw new Error('Invalid voice question form');
  }
  const previous = readOpenHistory(JSON.parse(history));
  if (previous.error) return previous;
  const wav = file.type === 'application/gzip' ? await readBytes(new Response(
    file.stream().pipeThrough(new DecompressionStream('gzip')), { headers: { 'Content-Type': 'audio/wav' } },
  ), 'audio/wav', MAX_RECORDING_BYTES) : new Uint8Array(await file.arrayBuffer());
  return { history: previous.history, wav, turnId };
}

function keyFor(env, openChat) {
  if (typeof env.VOICE_RATE_LIMITER?.limit !== 'function') return null;
  const enabled = openChat ? env.OPEN_CHAT_ENABLED : env.TOPIC_VOICE_ENABLED;
  const key = env.OPENAI_API_KEY;
  return enabled === 'true' && typeof key === 'string' && key.length > 20 ? key : null;
}

function validTopicTurn(body) {
  return body && Object.keys(body).length === 2 && isTopic(body.topic) &&
    Array.isArray(body.recent) && body.recent.length <= MAX_RECENT_TOPICS && body.recent.every(isTopic);
}

function streamVoiceReply(requestSignal, headers, ctx, respond, timings) {
  const connection = new AbortController();
  const signal = AbortSignal.any([requestSignal, connection.signal]);
  const body = new ReadableStream({
    start(controller) {
      const send = (event) => {
        signal.throwIfAborted();
        controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
      };
      const work = respond(signal, {
        part: (part) => send({ type: 'part', ...part }),
        transcript: (text) => send({ type: 'transcript', text }),
      }).then(({ result, error }) => {
        if (signal.aborted) return;
        const timing = timings.join(', ');
        send(error ? { type: 'error', error, timing } : { type: 'done', ...result, timing });
      }).catch(() => {
        if (!signal.aborted) send({ type: 'error', error: 'turn_unavailable' });
      }).finally(() => {
        if (!connection.signal.aborted) controller.close();
      });
      ctx?.waitUntil(work);
    },
    cancel(reason) { connection.abort(reason); },
  });
  return new Response(body, {
    headers: {
      ...headers,
      'Content-Type': VOICE_STREAM_TYPE + '; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      Vary: 'Origin, Accept',
    },
  });
}

export function createWorker({ fetchImpl = fetch } = {}) {
  return {
    async fetch(request, env, ctx) {
      const requestAt = performance.now();
      const origin = request.headers.get('Origin');
      if (origin !== env.SITE_ORIGIN) return new Response(null, { status: 403 });
      const headers = {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': `content-type, ${VOICE_TURN_ID_HEADER}`,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        Vary: 'Origin',
      };
      const json = (data, status = 200) => Response.json(data, { status, headers });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Max-Age': '600' } });
      }

      const path = new URL(request.url).pathname;
      // Older cached clients only know the retired audio or passcode flow.
      if (request.method === 'GET' && ['/status', '/topics/status'].includes(path)) return json({ available: false });
      const openChat = path.startsWith('/open-chat/');
      const route = openChat ? '/open-chat' : '/public-voice';
      const apiKey = keyFor(env, openChat);
      const transcriptionEnabled = Boolean(apiKey && openChat && env.OPEN_CHAT_TRANSCRIPTION_ENABLED === 'true');
      const transcribe = openChat && path === `${route}/transcribe`;
      const voiceTurn = openChat && path === `${route}/voice-turn`;
      const sendsRecording = transcribe || voiceTurn;
      if (request.method === 'GET' && path === `${route}/status`) {
        return json({ available: Boolean(apiKey), ...(transcriptionEnabled ?
          { transcription: true, voiceTurn: true, voiceGzip: true } : {}) });
      }
      if (request.method !== 'POST' || (!sendsRecording && path !== `${route}/turn`)) return json({ error: 'not_found' }, 404);
      if (!apiKey) return json({ error: 'voice_unavailable' }, 503);
      if (sendsRecording && !transcriptionEnabled) return json({ error: 'transcription_unavailable' }, 503);
      const signal = request.signal;
      const cancelled = () => json({ error: 'turn_cancelled' }, 499);
      if (signal.aborted) return cancelled();
      let clientId = request.headers.get(VOICE_TURN_ID_HEADER);
      if (clientId !== null && (clientId.length !== 32 || !VOICE_TURN_ID_PATTERN.test(clientId))) {
        return json({ error: 'bad_turn_id' }, 400);
      }

      let turn, wav, history;
      let audioCost = 0;
      try {
        if (voiceTurn) {
          const spoken = await readVoiceTurn(request);
          if (spoken.error) return json({ error: spoken.error }, spoken.error === 'private_question' ? 422 : 400);
          if (spoken.turnId !== null) {
            if (clientId !== null) return json({ error: 'bad_turn_id' }, 400);
            clientId = spoken.turnId;
          }
          ({ wav, history } = spoken);
          audioCost = recordingCost(wav);
        } else if (transcribe) {
          wav = await readBytes(request, 'audio/wav', MAX_RECORDING_BYTES);
          audioCost = recordingCost(wav);
        } else {
          const bytes = await readBytes(request, 'application/json', openChat ? OPEN_CHAT_BYTE_LIMIT : MAX_BODY);
          turn = JSON.parse(decoder.decode(bytes));
        }
      } catch {
        const error = sendsRecording ? 'bad_audio' : openChat ? 'bad_question' : 'bad_topic';
        return signal.aborted ? cancelled() : json({ error }, 400);
      }
      if (!sendsRecording && openChat) {
        const parsed = readOpenTurn(turn);
        if (parsed.error) return json({ error: parsed.error }, parsed.error === 'private_question' ? 422 : 400);
        turn = parsed.turn;
      } else if (!sendsRecording && !validTopicTurn(turn)) {
        return json({ error: 'bad_topic' }, 400);
      }

      const id = clientId ?? crypto.randomUUID();
      const wantsParts = voiceTurn || (!transcribe && openChat && request.headers.get('Accept') === VOICE_STREAM_TYPE &&
        wantsVoiceDetail(turn.question));
      const timings = [];
      const onTiming = (name, since) => timings.push(`${name};dur=${Math.round(performance.now() - since)}`);

      async function reserve(amount) {
        const reserved = await budgetRequest(env, 'reserve', id, amount);
        if (reserved.ok) return null;
        if (reserved.status !== 409) return 'budget_unavailable';
        if (clientId !== null && (await reserved.json()).error === TURN_ALREADY_RECEIVED) return TURN_ALREADY_RECEIVED;
        return 'budget_limit';
      }

      async function settle(cost) {
        const settleAt = performance.now();
        const settled = await budgetRequest(env, 'settle', id, cost);
        onTiming('budget-settle', settleAt);
        return settled.ok;
      }

      async function recognizeRecording(turnSignal) {
        const startAt = performance.now();
        try {
          const text = await transcribeSpeech({ apiKey, wav, fetchImpl, signal: turnSignal });
          const checked = readOpenQuestion(text);
          if (checked.error === 'private_question') return { error: checked.error, status: 422 };
          if (checked.error && /[\p{L}\p{Nd}]/u.test(text)) return { error: checked.error, status: 400 };
          return { text: checked.text ?? '' };
        } catch {
          return { error: 'transcription_unavailable', status: 503 };
        } finally {
          onTiming('transcribe', startAt);
        }
      }

      async function answerRecording() {
        const started = !signal.aborted;
        const result = started ? await recognizeRecording(signal) : {};
        if (!await settle(started ? audioCost : 0)) return json({ error: 'budget_unavailable' }, 503);
        if (signal.aborted) return cancelled();
        if (result.error) return json({ error: result.error }, result.status);
        onTiming('worker-total', requestAt);
        headers['Server-Timing'] = timings.join(', ');
        headers['Access-Control-Expose-Headers'] = 'Server-Timing';
        return json({ text: result.text });
      }

      // Speech, text fallback and fixed topics must use the same narrator.
      const realtime = env.OPEN_CHAT_REALTIME_ENABLED === 'true';
      async function generate(turnSignal, current, { onPart, leadOnly, preparedVoice, spent = 0 } = {}) {
        let cost = spent;
        let result;
        if (!turnSignal.aborted) {
          const respond = openChat ? runOpenConversation : runConversation;
          try {
            const response = await respond({
              apiKey, ...current, fetchImpl, onTiming, signal: turnSignal, onPart, leadOnly, preparedVoice, realtime,
              onVoiceCost: (amount) => { cost = amount === undefined ? undefined : spent + amount; },
            });
            const { cost: replyCost, ...reply } = response;
            cost = spent + replyCost;
            result = reply;
          } catch { /* Usage is tracked independently of whether the reply can be returned. */ }
        }
        return { result, cost };
      }

      async function finishAnswer(turnSignal, cost, outcome = { error: 'turn_unavailable', status: 503 }) {
        // An uncertain provider failure keeps the full reservation. A free
        // moderation failure or known Live usage can settle without a reply.
        if (cost !== undefined && !await settle(cost)) {
          return { error: 'budget_unavailable', status: 503 };
        }
        onTiming('worker-total', requestAt);
        if (turnSignal.aborted) return { error: 'turn_cancelled', status: 499 };
        return outcome;
      }

      async function answer(turnSignal, onPart, leadOnly = false) {
        const { result, cost } = await generate(turnSignal, turn, { onPart, leadOnly });
        return finishAnswer(turnSignal, cost, result ? { result } : undefined);
      }

      async function answerVoiceTurn(turnSignal, output, staged) {
        if (turnSignal.aborted) return finishAnswer(turnSignal, 0);
        const pending = recognizeRecording(turnSignal);
        const preparedVoice = prepareConversationVoice({ apiKey, fetchImpl, signal: turnSignal, onTiming, realtime });
        let cost = audioCost;
        try {
          const { text, error, status } = await pending;
          if (turnSignal.aborted) return await finishAnswer(turnSignal, cost);
          if (error) return await finishAnswer(turnSignal, cost, { error, status });
          const question = hasUsableVoiceText(text) ? text : '';
          output.transcript(question);
          if (!question) return await finishAnswer(turnSignal, cost, { result: {} });
          const detailed = wantsVoiceDetail(question);
          const split = detailed && staged;
          const speaking = await generate(turnSignal, { question, history, cloudTranscript: true }, {
            preparedVoice, onPart: split ? output.part : undefined, leadOnly: detailed && !staged, spent: audioCost,
          });
          cost = speaking.cost;
          let { result } = speaking;
          if (!split && result?.audio && !result.endSession && !turnSignal.aborted) {
            output.part({ reply: result.reply, audio: result.audio });
            result = {};
          }
          return await finishAnswer(turnSignal, cost, result ? { result } : undefined);
        } catch {
          return finishAnswer(turnSignal, cost);
        } finally {
          await preparedVoice.close();
        }
      }

      async function handleTurn() {
        try {
          const rateAt = performance.now();
          const ip = request.headers.get('CF-Connecting-IP') || 'unidentified';
          const { success } = await env.VOICE_RATE_LIMITER.limit({
            key: transcribe ? 'transcribe:' + ip : ip,
          });
          onTiming('rate-check', rateAt);
          if (signal.aborted) return cancelled();
          if (!success) return json({ error: 'rate_limit' }, 429);
          const reserveAt = performance.now();
          let staged = wantsParts;
          let reserveError = await reserve(audioCost + (transcribe ? 0 : (staged ? 2 : 1) * TURN_RESERVATION));
          if (staged && reserveError === 'budget_limit' && !signal.aborted) {
            staged = false;
            reserveError = await reserve(audioCost + TURN_RESERVATION);
          }
          onTiming('budget-reserve', reserveAt);
          if (reserveError) {
            const status = reserveError === TURN_ALREADY_RECEIVED ? 409 : reserveError === 'budget_limit' ? 429 : 503;
            return json({ error: reserveError }, status);
          }

          if (transcribe) return await answerRecording();
          if (voiceTurn) return streamVoiceReply(signal, headers, ctx, (turnSignal, output) =>
            answerVoiceTurn(turnSignal, output, staged), timings);
          if (staged) return streamVoiceReply(signal, headers, ctx, (turnSignal, output) =>
            answer(turnSignal, output.part), timings);
          const { result, error, status } = await answer(signal, undefined, wantsParts);
          if (error) return json({ error }, status);
          headers['Server-Timing'] = timings.join(', ');
          headers['Access-Control-Expose-Headers'] = 'Server-Timing';
          return json(result);
        } catch {
          return signal.aborted ? cancelled() : json({ error: 'turn_unavailable' }, 503);
        }
      }

      const work = handleTurn();
      // The browser's cancellation stops generation. Keep the bounded close
      // handshake and budget settlement alive even after the client disconnects.
      ctx?.waitUntil(work);
      return work;
    },
  };
}

export default createWorker();
