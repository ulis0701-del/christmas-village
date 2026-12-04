import { VOICE_TURN_ID_PATTERN } from '../docs/open-chat-turn.js';

// Integer microdollars and one Durable Object for the whole installation.
export const APPLICATION_LIMIT = 10_000_000;
export const TURN_ALREADY_RECEIVED = 'turn_already_received';
const RECENT_SETTLES = 'recent-settles';
const REPLAY_WINDOW_MS = 120_000;
const RECENT_SETTLE_LIMIT = 512;

export class SantaBudget {
  constructor(state) {
    this.storage = state.storage;
  }

  async fetch(request) {
    const action = new URL(request.url).pathname;
    const { id, amount } = await request.json();
    const clientId = typeof id === 'string' && id.length === 32 && VOICE_TURN_ID_PATTERN.test(id);
    const legacyId = typeof id === 'string' && id.length === 36 && /^[0-9a-f-]{36}$/u.test(id);
    if ((!clientId && !legacyId) ||
        !Number.isSafeInteger(amount) || amount < 0 || amount > APPLICATION_LIMIT) {
      return Response.json({ ok: false }, { status: 400 });
    }

    const ok = await this.storage.transaction(async (tx) => {
      const key = `reservation:${id}`;
      const reserved = await tx.get(key);
      if (action === '/reserve') {
        if (clientId) {
          if (reserved !== undefined) return TURN_ALREADY_RECEIVED;
          const now = Date.now();
          const recent = (await tx.get(RECENT_SETTLES)) ?? [];
          if (recent.some(([token, expires]) => token === id && expires > now)) return TURN_ALREADY_RECEIVED;
        }
        const total = (await tx.get('total')) ?? 0;
        if (reserved !== undefined || !amount || total + amount > APPLICATION_LIMIT) return false;
        await tx.put(key, amount);
        await tx.put('total', total + amount);
        return true;
      }
      if (action !== '/settle' || reserved === undefined || amount > reserved) return false;
      const total = (await tx.get('total')) ?? 0;
      await tx.put('total', total - reserved + amount);
      await tx.delete(key);
      if (clientId) {
        const now = Date.now();
        const recent = (await tx.get(RECENT_SETTLES)) ?? [];
        const keep = recent.filter(([, expires]) => expires > now).slice(-(RECENT_SETTLE_LIMIT - 1));
        await tx.put(RECENT_SETTLES, [...keep, [id, now + REPLAY_WINDOW_MS]]);
      }
      return true;
    });
    if (ok === TURN_ALREADY_RECEIVED) {
      return Response.json({ ok: false, error: TURN_ALREADY_RECEIVED }, { status: 409 });
    }
    return Response.json({ ok }, { status: ok ? 200 : 409 });
  }
}

export function budgetRequest(env, action, id, amount) {
  const ledger = env.BUDGET.get(env.BUDGET.idFromName('lifetime-v1'));
  return ledger.fetch(`https://budget.internal/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, amount }),
  });
}
