import { afterEach, expect, it, vi } from 'vitest';
import { createWhopCheckout } from '@/server/billing/whop/checkout';

const mock = vi.hoisted(() => ({
  query: vi.fn(async (sql: string) => ({ rows: sql.startsWith('insert into app.whop_checkouts') ? [{ id: 'test-id' }] : [] })),
  create: vi.fn(async () => ({ id: 'configuration', purchase_url: 'https://whop.com/test' })),
}));
vi.mock('@/server/db', () => ({
  getPool: () => ({ query: mock.query }),
  withTransaction: async (tx: unknown, run: (tx: unknown) => unknown) => run(tx),
}));
vi.mock('@/server/billing/whop/settings', () => ({
  requireWhop: () => ({ environment: 'sandbox', accountId: 'acct' }),
  safeWhopUrl: (url: string) => url,
}));
vi.mock('@/server/billing/whop/client', () => ({
  getWhop: () => ({
    plans: { retrieve: async () => ({
      account: { id: 'acct' }, product: { id: 'product' }, currency: 'usd', plan_type: 'renewal',
      initial_price: 0, renewal_price: 7.99, billing_period: 7,
    }) },
    checkoutConfigurations: { create: mock.create },
  }),
}));
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

it.each([['pt-BR', '/pt-br/painel/creditos'], ['en', '/dashboard/billing']] as const)(
  'returns new Whop checkouts to the %s billing page with the same transaction',
  async (locale, path) => {
    vi.stubEnv('APP_URL', 'https://swapthisface.com');
    vi.stubEnv('WHOP_WEEKLY_PLAN_ID', 'plan_weekly');
    vi.stubEnv('WHOP_PRODUCT_ID', 'product');
    await createWhopCheckout('user', 'weekly', 'subscription', locale);
    expect(mock.create).toHaveBeenCalledWith(expect.objectContaining({
      redirect_url: `https://swapthisface.com${path}?checkout=success&transaction=test-id`,
    }), { idempotencyKey: 'swapthisface:sandbox:test-id' });
  },
);
