import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { LoginForm } from '@/components/login-form';
import { PricingCards } from '@/components/pricing';
import { publicWhopCatalog } from '@/server/billing/whop/catalog';
import { publicPaddleCatalog } from '@/server/billing/paddle/catalog';
import type { PricingCatalog } from '@/lib/pricing-catalog';
import { localizedPath, type Locale } from '@/lib/localization';

vi.mock('@/components/account-provider', () => ({ useAccount: () => ({ account: null, loading: true }) }));

function pricing(initialCatalog: PricingCatalog) {
  return renderToStaticMarkup(createElement<{ initialCatalog: PricingCatalog; locale: Locale }>(PricingCards, { initialCatalog, locale: 'pt-BR' }));
}

describe('Brazilian Portuguese account handoff', () => {
  it('keeps Whop prices in US dollars and distinguishes a 30-day cycle from a calendar month', () => {
    const html = pricing(publicWhopCatalog({}));
    expect(html).toContain('US$\u00a07,99');
    expect(html).toContain('US$\u00a019,99');
    expect(html).toContain('500 créditos a cada 30 dias');
    expect(html).toContain('1.000 <span>créditos</span>');
    expect(html).not.toContain('Mensal');
  });

  it('renders Paddle monthly plans and nonrenewing packs in Portuguese', () => {
    const html = pricing(publicPaddleCatalog({}));
    expect(html).toContain('500 créditos por mês');
    expect(html).toContain('pagamento único');
    expect(html).not.toContain('30 dias');
  });

  it('links back to the matching editor from sign-in', () => {
    const html = renderToStaticMarkup(createElement(LoginForm, { locale: 'pt-BR' }));
    expect(html).toContain('Continuar com o Google');
    expect(html).toContain(`href="${localizedPath('editor', 'pt-BR')}"`);
    expect(html).toContain('em inglês');
  });
});
