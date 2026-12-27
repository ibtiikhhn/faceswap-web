import { templateCategories } from '@/content/template-categories';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { portraitName } from '@/lib/pt-br-portraits';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import Professional, { metadata as professional } from '@/app/pt-br/foto-profissional-com-ia/page';
import Birthday, { metadata as birthday } from '@/app/pt-br/foto-de-aniversario-com-ia/page';
import Apps, { metadata as apps } from '@/app/pt-br/melhores-apps-para-trocar-rosto/page';
import Prompts, { metadata as prompts } from '@/app/pt-br/prompt-para-foto-profissional/page';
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
      [home, createElement(Home), 'Face swap online com IA', 'trocar de rosto', 'Como trocar de rosto pelo celular com IA', 'Dá para fazer face swap online grátis?', 'WebPage'],
      [editor, await Editor({ searchParams: Promise.resolve({ template: 'paris' }) }), 'Trocar rosto em foto com IA', 'rosto de uma foto com IA', 'Como mudar o rosto em uma foto sem perder o fundo?', 'Dá para trocar rosto online grátis?', 'WebApplication'],
      [guide, createElement(Guide), 'Como colocar meu rosto em outra foto', 'colocar seu rosto em outra foto', 'Como trocar o rosto de uma foto pelo celular ou PC', 'Dá para colocar meu rosto em outra foto de graça?', 'Article'],
      [professional, createElement(Professional), 'Foto profissional com IA para LinkedIn e currículo', 'foto de perfil profissional', 'Como fazer uma foto profissional com IA pelo celular', 'Como criar fotos profissionais com IA grátis?', 'CollectionPage'],
      [birthday, createElement(Birthday), 'Foto de aniversário com IA usando sua selfie', 'foto de aniversário com IA', 'Modelos de fotos de aniversário com bolo e balões', 'Preciso de um prompt para foto de aniversário?', 'CollectionPage', 'Foto de aniversário com IA'],
      [apps, createElement(Apps), '5 apps para trocar o rosto em fotos pelo celular', 'app que troca o rosto', 'Como comparar dois apps com as mesmas fotos', 'Qual é o melhor app para trocar o rosto de uma pessoa na foto?', 'Article', 'Melhores apps para trocar o rosto'],
      [prompts, createElement(Prompts), 'Prompt para foto profissional no ChatGPT e no Gemini', 'prompts para fotos profissionais', '6 prompts para fotos profissionais com IA', 'Como pedir uma foto profissional ao ChatGPT sem alterar o rosto?', 'Article', 'Prompt para foto profissional'],
    ] as const;
    expect(new Set(pages.map(([meta]) => meta.description)).size).toBe(7);
    expect(new Set(pages.map(([meta]) => meta.alternates?.canonical)).size).toBe(7);
    for (const [meta, element, heading, phrase, subhead, question, type, titlePhrase] of pages) {
      const html = renderToStaticMarkup(element);
      expect(meta.title).toMatchObject({ absolute: expect.stringContaining(titlePhrase ?? heading) });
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

  it('links every portrait to the Brazilian editor and keeps template choices in sync', () => {
    for (const [slug, Page] of [['birthday', Birthday], ['professional-headshots', Professional]] as const) {
      const html = renderToStaticMarkup(createElement(Page));
      const ids = [...html.matchAll(/href="\/pt-br\/trocar-rosto-em-foto\?template=([^"]+)"/g)].map(match => match[1]);
      const category = templateCategories.find(entry => entry.slug === slug)!;
      expect(ids.sort()).toEqual([...category.templateIds].sort());
      for (const id of ids) {
        expect(html).toContain(encodeURIComponent(findFaceSwapTemplate(id)!.src));
        expect(html).toContain(portraitName(id)!);
      }
    }
  });

  it('keeps private and utility pages out of search', () => {
    for (const meta of [dashboard, checkout, login, plans]) expect(meta.robots).toMatchObject({ index: false });
  });
});
