import { RECORD_RATE, MAX_RECORD_SECONDS, fromBase64 } from '../docs/wav.js';
import { SantaBudget, budgetRequest } from './budget.mjs';
import { cleanWords, runConversation, TURN_RESERVATION } from './openai.mjs';

export { SantaBudget };

const MAX_WAVE = 44 + RECORD_RATE * MAX_RECORD_SECONDS * 2;
const MAX_BODY = Math.ceil(MAX_WAVE / 3) * 4 + 8_192;
const decoder = new TextDecoder();
const encoder = new TextEncoder();

export function checkedWave(encoded) {
  if (typeof encoded !== 'string' || encoded.length > Math.ceil(MAX_WAVE / 3) * 4) return null;
  let wave;
  try { wave = fromBase64(encoded); } catch { return null; }
  if (wave.length < 44 + RECORD_RATE / 2 || wave.length > MAX_WAVE || wave.length % 2) return null;
  const view = new DataView(wave.buffer);
  const tag = (offset) => decoder.decode(wave.subarray(offset, offset + 4));
  if (tag(0) !== 'RIFF' || tag(8) !== 'WAVE' || tag(12) !== 'fmt ' || tag(36) !== 'data' ||
      view.getUint32(4, true) !== wave.length - 8 || view.getUint32(16, true) !== 16 ||
      view.getUint16(20, true) !== 1 || view.getUint16(22, true) !== 1 ||
      view.getUint32(24, true) !== RECORD_RATE || view.getUint32(28, true) !== RECORD_RATE * 2 ||
      view.getUint16(32, true) !== 2 || view.getUint16(34, true) !== 16 ||
      view.getUint32(40, true) !== wave.length - 44) return null;
  return wave;
}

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
  return env.OPENAI_ZDR_CONFIRMED === 'true' &&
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

function recentHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(-3).flatMap((entry) => {
    const child = cleanWords(entry?.child, 112);
    const santa = cleanWords(entry?.santa, 42);
    return child && santa ? [{ child, santa }] : [];
  });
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
      if (request.method === 'GET' && path === '/status') return json({ available: setupReady(env) });
      if (request.method !== 'POST' || !['/access', '/turn'].includes(path)) return json({ error: 'not_found' }, 404);
      if (!setupReady(env)) return json({ error: 'voice_unavailable' }, 503);
      if (!await authorized(request, env)) return json({ error: 'family_code' }, 401);
      if (path === '/access') return json({ available: true });

      let wave, history;
      try {
        const body = await readBody(request);
        wave = checkedWave(body?.audio);
        history = recentHistory(body?.history);
      } catch {
        return json({ error: 'bad_audio' }, 400);
      }
      if (!wave) return json({ error: 'bad_audio' }, 400);

      const id = crypto.randomUUID();
      try {
        const reserved = await budgetRequest(env, 'reserve', id, TURN_RESERVATION);
        if (reserved.status === 409) return json({ error: 'budget_limit' }, 429);
        if (!reserved.ok) return json({ error: 'budget_unavailable' }, 503);

        const { cost, ...result } = await runConversation({
          apiKey: env.OPENAI_API_KEY, wave, history, fetchImpl,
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
