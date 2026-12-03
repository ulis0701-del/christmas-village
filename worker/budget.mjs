// Integer microdollars and one Durable Object for the whole installation.
export const APPLICATION_LIMIT = 10_000_000;

export class SantaBudget {
  constructor(state) {
    this.storage = state.storage;
  }

  async fetch(request) {
    const action = new URL(request.url).pathname;
    const { id, amount } = await request.json();
    if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id) ||
        !Number.isSafeInteger(amount) || amount < 0 || amount > APPLICATION_LIMIT) {
      return Response.json({ ok: false }, { status: 400 });
    }

    const ok = await this.storage.transaction(async (tx) => {
      const key = `reservation:${id}`;
      const reserved = await tx.get(key);
      const total = (await tx.get('total')) ?? 0;
      if (action === '/reserve') {
        if (reserved !== undefined || !amount || total + amount > APPLICATION_LIMIT) return false;
        await tx.put(key, amount);
        await tx.put('total', total + amount);
        return true;
      }
      if (action !== '/settle' || reserved === undefined || amount > reserved) return false;
      await tx.put('total', total - reserved + amount);
      await tx.delete(key);
      return true;
    });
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
