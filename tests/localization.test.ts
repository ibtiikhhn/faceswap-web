import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { generateMetadata as blogMetadata } from '@/app/(frontend)/blog/[slug]/page';
import sitemap from '@/app/(frontend)/sitemap';
import { brazilianLandingPages, localizedPath, localizedRoute, supportedLocale, switchedPath, translatedPages } from '@/lib/localization';
import { photoSwapGuideSlug } from '@/lib/photo-swap-guide';
import { pageMetadata } from '@/lib/seo';
import { PhotoGuide, photoGuideFaq } from '@/components/pt-br/photo-guide';
import { StructuredData } from '@/components/pt-br/structured-data';

vi.mock('@/server/cms', () => ({
  getPublishedPost: async (slug: string) => ({
    post: { slug, title: 'Photo guide', summary: 'Guide', canonicalUrl: '/blog/' + slug, cover: {} },
  }),
  getPublishedPostSitemapEntries: async () => [
    { slug: photoSwapGuideSlug, updatedAt: '2026-01-01' },
    { slug: 'best-face-swap-tools', updatedAt: '2026-01-01' },
    { slug: 'other', canonicalUrl: '/elsewhere', updatedAt: '2026-01-01' },
  ],
}));

const origin = 'https://swapthisface.com';
beforeEach(() => {
  vi.stubEnv('APP_ENV', 'production');
  vi.stubEnv('APP_URL', origin);
});
afterEach(() => vi.unstubAllEnvs());

describe('locale and canonical links', () => {
  it.each(translatedPages)('pairs the %s in both directions with a self-canonical and English fallback', page => {
    const en = localizedPath(page, 'en');
    const pt = localizedPath(page, 'pt-BR');
    const ja = ['home', 'editor', 'guide', 'apps'].includes(page) ? localizedPath(page, 'ja') : undefined;
    for (const path of ja ? [en, pt, ja] : [en, pt]) {
      expect(localizedRoute(path)).toEqual({ page, locale: path === en ? 'en' : path === ja ? 'ja' : 'pt-BR' });
      const meta = pageMetadata('Title', 'Summary', path);
      expect(meta.alternates).toEqual({
        canonical: origin + path,
        languages: { en: origin + en, ...(ja && { ja: origin + ja }), 'pt-BR': origin + pt, 'x-default': origin + en },
      });
      expect(meta.openGraph?.url).toBe(origin + path);
    }
  });

  it('preserves reciprocal alternates on the published English CMS guide', async () => {
    const meta = await blogMetadata({ params: Promise.resolve({ slug: photoSwapGuideSlug }) });
    expect('alternates' in meta && meta.alternates?.languages?.['pt-BR']).toBe(origin + localizedPath('guide', 'pt-BR'));
  });

  it('omits unpaired, utility and noncanonical page alternates', () => {
    for (const path of [localizedPath('prompts', 'pt-BR'), '/blog/unrelated', '/pt-br/entrar', '/pt-br/planos', '/pricing', '/pt-br/painel', '/pt-br/painel/creditos', '/pt-br/pagamento']) {
      expect(pageMetadata('Title', 'Summary', path).alternates?.languages).toBeUndefined();
    }
    const meta = pageMetadata('Title', 'Summary', localizedPath('guide', 'en'), '/other-post');
    expect(meta.alternates?.canonical).toBe(origin + '/other-post');
    expect(meta.alternates?.languages).toBeUndefined();
  });

  it('lists each search landing page once, excludes utility URLs and keeps staging out', async () => {
    const urls = (await sitemap()).map(item => item.url);
    for (const page of translatedPages) {
      for (const locale of ['en', 'pt-BR'] as const) {
        expect(urls.filter(url => url === origin + localizedPath(page, locale))).toHaveLength(1);
      }
    }
    expect(urls.filter(url => url.startsWith(origin + '/pt-br')).sort()).toEqual(brazilianLandingPages.map(page => origin + localizedPath(page, 'pt-BR')).sort());
    expect(urls.filter(url => url.startsWith(origin + '/ja')).sort()).toEqual([
      '/ja', '/ja/best-face-swap-apps', '/ja/face-swap', '/ja/how-to-swap-faces',
    ].map(path => origin + path));
    expect(urls).not.toContain(origin + '/blog/other');
    vi.stubEnv('APP_ENV', 'staging');
    expect(await sitemap()).toEqual([]);
  });

  it('preserves supported template and payment state during language changes', () => {
    const params = new URLSearchParams('template=paris&checkout=success&transaction=txn_123&ref=unused');
    expect(switchedPath('editor', 'ja', params)).toBe('/ja/face-swap?template=paris');
    expect(switchedPath('billing', 'ja', params)).toBe('/ja/dashboard/billing?checkout=success&transaction=txn_123');
    expect(switchedPath('editor', 'pt-BR', params)).toBe('/pt-br/trocar-rosto-em-foto?template=paris');
    expect(switchedPath('billing', 'pt-BR', params)).toBe('/pt-br/painel/creditos?checkout=success&transaction=txn_123');
    expect(switchedPath('checkout', 'en', params)).toBe('/checkout?transaction=txn_123');
    const login = new URLSearchParams({ next: '/dashboard/billing?' + params });
    const localized = new URL(switchedPath('login', 'pt-BR', login), origin);
    expect(localized.searchParams.get('next')).toBe('/pt-br/painel/creditos?checkout=success&transaction=txn_123');
    expect(switchedPath('login', 'pt-BR', new URLSearchParams({ next: 'https://example.org' }))).toBe('/pt-br/entrar');
    expect(supportedLocale('pt-BR')).toBe('pt-BR');
    expect(supportedLocale('unsupported')).toBe('en');
  });

  it('renders the two-photo answer, Paris example and matching article schema before hydration', () => {
    const html = renderToStaticMarkup(createElement(PhotoGuide));
    const headline = 'Como colocar meu rosto em outra foto';
    expect(html).toContain(`<h1>${headline}</h1>`);
    expect(html).toContain(`href="${localizedPath('editor', 'pt-BR')}?template=paris"`);
    const schema = renderToStaticMarkup(createElement(StructuredData, { page: 'guide', headline, description: 'Descrição', faq: photoGuideFaq }));
    const graph = JSON.parse(schema.slice(schema.indexOf('>') + 1, schema.indexOf('</script>')))['@graph'];
    expect(graph[0]).toMatchObject({ '@type': 'Article', inLanguage: 'pt-BR', url: origin + localizedPath('guide', 'pt-BR') });
    photoGuideFaq.forEach(({ question, answer }, index) => {
      expect(html).toContain(question);
      expect(html).toContain(answer);
      expect(graph[1].mainEntity[index].acceptedAnswer.text).toBe(answer);
    });
  });
});
