import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import Home, { metadata as home } from '@/app/pt-br/page';
import Editor, { metadata as editor } from '@/app/pt-br/trocar-rosto-em-foto/page';
import Guide, { metadata as guide } from '@/app/pt-br/como-colocar-meu-rosto-em-outra-foto/page';
import { metadata as dashboard } from '@/app/pt-br/painel/layout';
import { metadata as checkout } from '@/app/pt-br/pagamento/page';
import { metadata as login } from '@/app/pt-br/entrar/page';
import { metadata as plans } from '@/app/pt-br/planos/page';

vi.mock('@/components/account-provider', () => ({ useAccount: () => ({ account: null, loading: true, error: '' }) }));

describe('Brazilian search content', () => {
  it('keeps distinct titles, headings, descriptions and visible FAQs in server HTML', async () => {
    const pages = [
      [home, createElement(Home), 'Face swap online com IA', 'troca de rosto', 'Como fazer face swap pelo celular', 'Dá para fazer face swap online grátis?', 'WebPage'],
      [editor, await Editor({ searchParams: Promise.resolve({ template: 'paris' }) }), 'Trocar rosto em foto com IA', 'troca de rosto com IA', 'Como mudar o rosto na foto e manter o fundo?', 'Dá para trocar rosto online grátis?', 'WebApplication'],
      [guide, createElement(Guide), 'Como colocar meu rosto em outra foto', 'colocar seu rosto em outra foto', 'Como trocar o rosto de uma foto pelo celular ou PC', 'Dá para colocar meu rosto em outra foto de graça?', 'Article'],
    ] as const;
    for (const [meta, element, heading, phrase, subhead, question, type] of pages) {
      const html = renderToStaticMarkup(element);
      expect(meta.title).toMatchObject({ absolute: expect.stringContaining(heading) });
      expect(meta.description).toContain(phrase);
      expect(meta.openGraph?.locale).toBe('pt_BR');
      expect(meta.twitter?.description).toBe(meta.description);
      expect(meta.alternates?.canonical).not.toContain('?');
      const headings = [...html.matchAll(/<h1>(.*?)<\/h1>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
      expect(headings).toEqual([heading]);
      expect(html).toContain(`<h2>${subhead}</h2>`);
      expect(html).toContain(`<summary>${question}</summary>`);
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
      const [main, faq] = schema['@graph'];
      expect(main).toMatchObject({ '@type': type, inLanguage: 'pt-BR', description: meta.description });
      expect(faq.mainEntity.map((item: { name: string }) => item.name)).toEqual([...html.matchAll(/<summary>(.*?)<\/summary>/g)].map(m => m[1]));
    }
  });

  it('keeps private and utility pages out of search', () => {
    for (const meta of [dashboard, checkout, login, plans]) expect(meta.robots).toMatchObject({ index: false });
  });
});
