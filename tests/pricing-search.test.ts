import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import Japan, { metadata as japanese } from '@/app/ja/pricing/page';
import Brazil, { metadata as brazilian } from '@/app/pt-br/planos/page';

vi.mock('@/components/account-provider', () => ({ useAccount: () => ({ account: null, loading: true }) }));

it.each([
  [Japan, japanese, 'ja', 'AI顔入れ替え', '買い切り'],
  [Brazil, brazilian, 'pt-BR', 'troca de rosto com IA', 'sem assinatura'],
] as const)('publishes local pricing with server-rendered FAQs for %s', (Page, metadata, locale, term, option) => {
  const html = renderToStaticMarkup(createElement(Page));
  expect(metadata.robots).toBeUndefined(); // Inherit the public layout's production guard.
  expect(metadata.alternates?.languages?.[locale]).toEqual(metadata.alternates?.canonical);
  expect(JSON.stringify(metadata.title).toLowerCase()).toContain(term.toLowerCase());
  expect(metadata.description).toContain(option);
  expect(html.match(/<h1>/g)).toHaveLength(1);
  expect(html).toContain(term);
  expect(html.match(/<summary>/g)?.length).toBeGreaterThanOrEqual(4);
});
