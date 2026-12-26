import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import DashboardLayout, { metadata } from '@/app/pt-br/painel/layout';
import Overview from '@/app/pt-br/painel/page';
import History from '@/app/pt-br/painel/criacoes/page';
import Billing from '@/app/pt-br/painel/creditos/page';
import Settings from '@/app/pt-br/painel/configuracoes/page';
import { DashboardOverview } from '@/components/dashboard';
import type { Account } from '@/lib/account-presentation';
import { localizedPath } from '@/lib/localization';

const state = vi.hoisted(() => ({
  path: '', search: '', account: null as Account | null, error: '', loading: false,
}));
vi.mock('@/components/account-provider', () => ({ useAccount: () => state }));
vi.mock('next/navigation', () => ({
  usePathname: () => state.path,
  useSearchParams: () => new URLSearchParams(state.search),
}));

beforeEach(() => {
  state.path = localizedPath('dashboard', 'pt-BR');
  state.search = '';
  state.account = null;
  state.error = '';
  state.loading = false;
});

describe('Brazilian Portuguese account pages', () => {
  it('keeps private pages out of search and links to every account section in Portuguese', () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    const html = renderToStaticMarkup(createElement(DashboardLayout, { children: 'Conteúdo' }));
    expect(html).toContain('aria-label="Navegação da conta"');
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    for (const page of ['dashboard', 'history', 'billing', 'settings'] as const) {
      expect(html).toContain(`href="${localizedPath(page, 'pt-BR')}"`);
    }
  });

  it.each([
    ['dashboard', Overview],
    ['history', History],
    ['settings', Settings],
    ['billing', Billing],
  ] as const)('returns guests to the original %s page after signing in', (page, Component) => {
    state.path = localizedPath(page, 'pt-BR');
    const html = renderToStaticMarkup(createElement(Component));
    expect(html).toContain(`href="/pt-br/entrar?next=${state.path}"`);
    expect(html).not.toContain('Solicitar exclusão da conta');
  });

  it('preserves checkout details in one return URL and ignores unrelated query parameters', () => {
    state.path = localizedPath('billing', 'pt-BR');
    state.search = '?checkout=success&transaction=tx_123&next=https://example.invalid';
    const html = renderToStaticMarkup(createElement(Billing));
    const callback = encodeURIComponent(`${state.path}?checkout=success&transaction=tx_123`);
    expect(html).toContain(`href="/pt-br/entrar?next=${callback}"`);
    expect(html).not.toContain('example.invalid');
  });

  it('localizes the available balance, subscription end and action links while keeping the English default', () => {
    state.account = {
      authenticated: true, user: { id: '1', name: 'João Silva' }, credits: { available: 1500, reserved: 20 },
      billingProvider: 'whop',
      subscription: { planCode: 'monthly', status: 'active', cancelAtPeriodEnd: true, currentPeriodEnd: '2027-01-21T12:00:00' },
    };
    const html = renderToStaticMarkup(createElement(Overview));
    expect(html).toContain('Olá, João!');
    expect(html).toContain('1.500');
    expect(html).toContain('Plano de 30 dias até 21/01/2027');
    expect(html).toContain('href="/pt-br/trocar-rosto-em-foto"');
    expect(html).toContain('href="/pt-br/painel/criacoes"');
    const english = renderToStaticMarkup(createElement(DashboardOverview));
    expect(english).toContain('Hello, João.');
    expect(english).toContain('href="/dashboard/history"');
  });

  it('keeps private actions behind the gate and localizes loading and account errors', () => {
    state.account = { authenticated: true };
    const html = renderToStaticMarkup(createElement(Settings));
    expect(html).toContain('Solicitar exclusão da conta');
    expect(html).toContain('Sair da conta');
    expect(html).toContain('href="/pt-br/painel/creditos"');
    state.loading = true;
    expect(renderToStaticMarkup(createElement(Settings))).toContain('Carregando sua conta');
    state.loading = false;
    state.error = 'Internal error';
    const failure = renderToStaticMarkup(createElement(Settings));
    expect(failure).toContain('Não foi possível abrir sua conta');
    expect(failure).not.toContain('Internal error');
    expect(failure).not.toContain('Solicitar exclusão da conta');
  });
});
