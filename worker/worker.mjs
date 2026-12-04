import { isTopic, MAX_RECENT_TOPICS } from '../docs/voice-topics.js';
import { OPEN_CHAT_BYTE_LIMIT, readOpenTurn, VOICE_TURN_ID_HEADER, VOICE_TURN_ID_PATTERN } from '../docs/open-chat-turn.js';
import { VOICE_STREAM_TYPE } from '../docs/voice-reply-stream.js';
import { SantaBudget, budgetRequest, TURN_ALREADY_RECEIVED } from './budget.mjs';
import { runConversation, runOpenConversation, TURN_RESERVATION, wantsVoiceDetail } from './openai.mjs';

export { SantaBudget };

const MAX_BODY = 512;
const decoder = new TextDecoder();

async function readBody(request, byteLimit) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json' || !request.body) {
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
  return JSON.parse(decoder.decode(data));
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
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    start(controller) {
      const send = (event) => {
        signal.throwIfAborted();
        controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
      };
      const work = respond(signal, (part) => send({ type: 'part', ...part })).then(({ result, error }) => {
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
      if (request.method === 'GET' && path === `${route}/status`) return json({ available: Boolean(apiKey) });
      if (request.method !== 'POST' || path !== `${route}/turn`) return json({ error: 'not_found' }, 404);
      if (!apiKey) return json({ error: 'voice_unavailable' }, 503);
      const signal = request.signal;
      const cancelled = () => json({ error: 'turn_cancelled' }, 499);
      if (signal.aborted) return cancelled();
      const clientId = request.headers.get(VOICE_TURN_ID_HEADER);
      if (clientId !== null && (clientId.length !== 32 || !VOICE_TURN_ID_PATTERN.test(clientId))) {
        return json({ error: 'bad_turn_id' }, 400);
      }

      let turn;
      try {
        turn = await readBody(request, openChat ? OPEN_CHAT_BYTE_LIMIT : MAX_BODY);
      } catch {
        return signal.aborted ? cancelled() : json({ error: openChat ? 'bad_question' : 'bad_topic' }, 400);
      }
      if (openChat) {
        const parsed = readOpenTurn(turn);
        if (parsed.error) return json({ error: parsed.error }, parsed.error === 'private_question' ? 422 : 400);
        turn = parsed.turn;
      } else if (!validTopicTurn(turn)) {
        return json({ error: 'bad_topic' }, 400);
      }

      const id = clientId ?? crypto.randomUUID();
      const wantsParts = openChat && request.headers.get('Accept') === VOICE_STREAM_TYPE && wantsVoiceDetail(turn.question);
      const timings = [];
      const onTiming = (name, since) => timings.push(`${name};dur=${Math.round(performance.now() - since)}`);

      async function reserve(amount) {
        const reserved = await budgetRequest(env, 'reserve', id, amount);
        if (reserved.ok) return null;
        if (reserved.status !== 409) return 'budget_unavailable';
        if (clientId !== null && (await reserved.json()).error === TURN_ALREADY_RECEIVED) return TURN_ALREADY_RECEIVED;
        return 'budget_limit';
      }

      async function answer(turnSignal, onPart, leadOnly = false) {
        let cost = 0;
        let result;
        if (!turnSignal.aborted) {
          const respond = openChat ? runOpenConversation : runConversation;
          try {
            const response = await respond({ apiKey, ...turn, fetchImpl, onTiming, signal: turnSignal, onPart, leadOnly,
              onVoiceCost: (amount) => { cost = amount; },
            });
            ({ cost, ...result } = response);
          } catch { /* Usage is tracked independently of whether the reply can be returned. */ }
        }

        // An uncertain provider failure keeps the full reservation. A free
        // moderation failure or known Live usage can settle without a reply.
        if (cost !== undefined) {
          const settleAt = performance.now();
          const settled = await budgetRequest(env, 'settle', id, cost);
          onTiming('budget-settle', settleAt);
          if (!settled.ok) return { error: 'budget_unavailable', status: 503 };
        }
        onTiming('worker-total', requestAt);
        if (turnSignal.aborted) return { error: 'turn_cancelled', status: 499 };
        if (!result) return { error: 'turn_unavailable', status: 503 };
        return { result };
      }

      async function handleTurn() {
        try {
          const rateAt = performance.now();
          const { success } = await env.VOICE_RATE_LIMITER.limit({
            key: request.headers.get('CF-Connecting-IP') || 'unidentified',
          });
          onTiming('rate-check', rateAt);
          if (signal.aborted) return cancelled();
          if (!success) return json({ error: 'rate_limit' }, 429);
          const reserveAt = performance.now();
          let staged = wantsParts;
          let reserveError = await reserve(staged ? 2 * TURN_RESERVATION : TURN_RESERVATION);
          if (staged && reserveError === 'budget_limit' && !signal.aborted) {
            staged = false;
            reserveError = await reserve(TURN_RESERVATION);
          }
          onTiming('budget-reserve', reserveAt);
          if (reserveError) {
            const status = reserveError === TURN_ALREADY_RECEIVED ? 409 : reserveError === 'budget_limit' ? 429 : 503;
            return json({ error: reserveError }, status);
          }

          if (staged) return streamVoiceReply(signal, headers, ctx, answer, timings);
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
