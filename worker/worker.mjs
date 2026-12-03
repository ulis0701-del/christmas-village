import { isTopic, MAX_RECENT_TOPICS } from '../docs/voice-topics.js';
import { SantaBudget, budgetRequest } from './budget.mjs';
import { runConversation, TURN_RESERVATION } from './openai.mjs';

export { SantaBudget };

const MAX_BODY = 512;
const decoder = new TextDecoder();
const encoder = new TextEncoder();

async function readBody(request) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json' || !request.body) {
    throw new Error('Invalid request body');
  }
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) throw new Error('Oversize body');
  const reader = request.body.getReader();
  const chunks = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > MAX_BODY) {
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

function setupReady(env) {
  return env.TOPIC_VOICE_ENABLED === 'true' &&
    typeof env.OPENAI_API_KEY === 'string' && env.OPENAI_API_KEY.length > 20 &&
    typeof env.FAMILY_ACCESS_CODE === 'string' && env.FAMILY_ACCESS_CODE.length >= 24;
}

async function authorized(request, env) {
  const header = request.headers.get('Authorization') ?? '';
  if (!header.startsWith('Bearer ') || header.length > 160) return false;
  const digests = await Promise.all([header.slice(7), env.FAMILY_ACCESS_CODE]
    .map((secret) => crypto.subtle.digest('SHA-256', encoder.encode(secret))));
  const expected = new Uint8Array(digests[1]);
  return new Uint8Array(digests[0]).reduce((difference, byte, i) => difference | (byte ^ expected[i]), 0) === 0;
}

function validTopicTurn(body) {
  return body && Object.keys(body).length === 2 && isTopic(body.topic) &&
    Array.isArray(body.recent) && body.recent.length <= MAX_RECENT_TOPICS && body.recent.every(isTopic);
}

export function createWorker({ fetchImpl = fetch } = {}) {
  return {
    async fetch(request, env) {
      const origin = request.headers.get('Origin');
      if (origin !== env.SITE_ORIGIN) return new Response(null, { status: 403 });
      const headers = {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, content-type',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        Vary: 'Origin',
      };
      const json = (data, status = 200) => Response.json(data, { status, headers });
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });

      const path = new URL(request.url).pathname;
      // Cached clients used /status to decide if they may capture audio for upload.
      if (request.method === 'GET' && path === '/status') return json({ available: false });
      if (request.method === 'GET' && path === '/topics/status') return json({ available: setupReady(env) });
      if (request.method !== 'POST' || !['/topics/access', '/topics/turn'].includes(path)) return json({ error: 'not_found' }, 404);
      if (!setupReady(env)) return json({ error: 'voice_unavailable' }, 503);
      if (!await authorized(request, env)) return json({ error: 'family_code' }, 401);
      if (path === '/topics/access') return json({ available: true });

      let turn;
      try {
        turn = await readBody(request);
      } catch {
        return json({ error: 'bad_topic' }, 400);
      }
      if (!validTopicTurn(turn)) return json({ error: 'bad_topic' }, 400);

      const id = crypto.randomUUID();
      try {
        const reserved = await budgetRequest(env, 'reserve', id, TURN_RESERVATION);
        if (reserved.status === 409) return json({ error: 'budget_limit' }, 429);
        if (!reserved.ok) return json({ error: 'budget_unavailable' }, 503);

        const { cost, ...result } = await runConversation({
          apiKey: env.OPENAI_API_KEY, topic: turn.topic, recent: turn.recent, fetchImpl,
        });
        const settled = await budgetRequest(env, 'settle', id, cost);
        if (!settled.ok) return json({ error: 'budget_unavailable' }, 503);
        return json(result);
      } catch {
        // Any uncertain provider usage keeps the original reservation. Never retry a paid request automatically.
        return json({ error: 'turn_unavailable' }, 503);
      }
    },
  };
}

export default createWorker();
