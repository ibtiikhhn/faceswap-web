import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Account } from '@/lib/account-presentation';
import type { Locale } from '@/lib/localization';
import { BillingPage } from '@/components/billing-page';
import { billingCopy } from '@/components/billing-copy';
import { ApiError } from '@/components/api-client';
import { paymentStatusMessage } from '@/components/payment-sync';
import { checkoutSettings, PaddleCheckout } from '@/components/paddle-checkout';
import { metadata } from '@/app/pt-br/pagamento/page';

const state = vi.hoisted(() => ({
  account: null as Account | null, loading: false, error: '',
  path: '/pt-br/painel/creditos', search: '',
}));
vi.mock('@/components/account-provider', () => ({ useAccount: () => state }));
vi.mock('next/navigation', () => ({
  usePathname: () => state.path,
  useSearchParams: () => new URLSearchParams(state.search),
}));

const render = (locale: Locale = 'pt-BR') =>
  renderToStaticMarkup(createElement<{ locale: Locale }>(BillingPage, { locale }));

beforeEach(() => {
  state.account = null;
  state.loading = false;
  state.error = '';
  state.search = '';
});

describe('Brazilian Portuguese billing', () => {
  it('retains the payment reference when a signed-out user signs back in', () => {
    state.search = '?checkout=success&transaction=txn_ref&unrelated=discard';
    const html = render();
    expect(html).toContain('Entrar com o Google');
    expect(html).toContain('/pt-br/entrar?next=' + encodeURIComponent(state.path + '?checkout=success&transaction=txn_ref'));
    expect(html).not.toContain('discard');
    expect(html).not.toContain('Pagamento confirmado');
  });

  it('renders local number and date formats and distinguishes Whop billing from Paddle', () => {
    state.account = {
      authenticated: true, billingProvider: 'whop', credits: { available: 1050, reserved: 1 },
      subscription: { status: 'active', planCode: 'monthly', cancelAtPeriodEnd: true, currentPeriodEnd: '2027-03-20T12:00:00Z' },
    };
    const whop = render();
    expect(whop).toContain('1.050');
    expect(whop).toContain('1 crédito reservado');
    expect(whop).toContain('Plano de 30 dias');
    expect(whop).toContain('500 créditos a cada 30 dias');
    expect(whop).toContain('Ativa · Renovação cancelada');
    expect(whop).toContain('20 de março de 2027');
    expect(whop).not.toContain('Cancelar renovação');
    expect(whop).toContain('href="/pt-br/trocar-rosto-em-foto"');
    expect(whop).toContain('Compre créditos avulsos');
    state.account.billingProvider = 'paddle';
    expect(render()).toContain('Plano mensal');
    expect(render()).toContain('500 créditos por mês');
    expect(render('en')).toContain('500 credits per month');
  });

  it('localizes the plan comparison, upgrade and errors', () => {
    state.account = { authenticated: true, billingProvider: 'paddle', credits: 1 };
    const empty = render();
    expect(empty).toContain('crédito disponível');
    expect(empty).toContain('href="/pt-br/planos"');
    state.account.subscription = { status: 'active', planCode: 'weekly' };
    expect(render()).toContain('Mudar para o plano mensal');
    state.error = 'Bad server response';
    expect(render()).toContain('Tentar novamente');
    expect(render()).not.toContain('Bad server response');
    expect(billingCopy['pt-BR'].portalError(new ApiError('Missing subscription', '', 404), 'whop')).toContain('sua conta da Whop');
  });

  it('uses the localized checkout with an encoded billing return and no indexable payment page', () => {
    expect(metadata.robots.index).toBe(false);
    const html = renderToStaticMarkup(createElement<{ locale: Locale }>(PaddleCheckout, { locale: 'pt-BR' }));
    expect(html).toContain('Pagamento seguro');
    expect(html).toContain('href="/pt-br/painel/creditos"');
    expect(html).toContain('href="/pt-br/planos"');
    const origin = 'https://example.test';
    expect(checkoutSettings('pt-BR', origin, 'txn_ref&other')).toMatchObject({
      locale: 'pt-BR', successUrl: origin + '/pt-br/painel/creditos?checkout=success&transaction=txn_ref%26other',
    });
    expect(checkoutSettings('en', origin, 'txn_ref').successUrl).toBe(origin + '/dashboard/billing?checkout=success&transaction=txn_ref');
  });

  it('only confirms settled transactions and localizes reversals and disputes', () => {
    expect(paymentStatusMessage('pending', 'pt-BR')).toBeUndefined();
    expect(paymentStatusMessage('processing', 'pt-BR')).toBeUndefined();
    expect(paymentStatusMessage('completed', 'pt-BR')).toContain('Pagamento confirmado');
    expect(paymentStatusMessage('partially_refunded', 'pt-BR')).toContain('Parte do pagamento');
    expect(paymentStatusMessage('refunded', 'pt-BR')).toContain('reembolsado');
    expect(paymentStatusMessage('disputed', 'pt-BR')).toContain('em contestação');
    expect(paymentStatusMessage('canceled', 'pt-BR')).toContain('Compra cancelada');
  });
});
