import { photoSwapGuidePath } from './photo-swap-guide';

export const localeNames = { en: 'English', ja: '日本語', 'pt-BR': 'Português (Brasil)' } as const;
export type Locale = keyof typeof localeNames;
export const locales = Object.keys(localeNames) as Locale[];

// Only the public pages in translatedPages participate in search alternates.
const paths = {
  home: { ja: '/ja', en: '/', 'pt-BR': '/pt-br' },
  editor: { ja: '/ja/face-swap', en: '/face-swap', 'pt-BR': '/pt-br/trocar-rosto-em-foto' },
  guide: { ja: '/ja/how-to-swap-faces', en: photoSwapGuidePath, 'pt-BR': '/pt-br/como-colocar-meu-rosto-em-outra-foto' },
  apps: { ja: '/ja/best-face-swap-apps', en: '/blog/best-face-swap-tools', 'pt-BR': '/pt-br/melhores-apps-para-trocar-rosto' },
  professional: { ja: null, en: '/templates/professional-headshots', 'pt-BR': '/pt-br/foto-profissional-com-ia' },
  birthday: { ja: null, en: '/templates/birthday', 'pt-BR': '/pt-br/foto-de-aniversario-com-ia' },
  prompts: { ja: null, en: null, 'pt-BR': '/pt-br/prompt-para-foto-profissional' },
  pricing: { ja: '/ja/pricing', en: '/pricing', 'pt-BR': '/pt-br/planos' },
  login: { ja: '/ja/login', en: '/login', 'pt-BR': '/pt-br/entrar' },
  dashboard: { ja: '/ja/dashboard', en: '/dashboard', 'pt-BR': '/pt-br/painel' },
  history: { ja: '/ja/dashboard/history', en: '/dashboard/history', 'pt-BR': '/pt-br/painel/criacoes' },
  billing: { ja: '/ja/dashboard/billing', en: '/dashboard/billing', 'pt-BR': '/pt-br/painel/creditos' },
  settings: { ja: '/ja/dashboard/settings', en: '/dashboard/settings', 'pt-BR': '/pt-br/painel/configuracoes' },
  checkout: { ja: '/ja/checkout', en: '/checkout', 'pt-BR': '/pt-br/pagamento' },
} as const satisfies Record<string, Record<Locale, string | null>>;
export type LocalizedPage = keyof typeof paths;
export const translatedPages = ['home', 'editor', 'guide', 'apps', 'professional', 'birthday', 'pricing'] as const satisfies readonly LocalizedPage[];
export type TranslatedPage = typeof translatedPages[number];

export const japaneseLandingPages = ['home', 'editor', 'guide', 'apps', 'pricing'] as const satisfies readonly TranslatedPage[];
export function pageLocales(page: LocalizedPage) {
  return locales.filter(locale => paths[page][locale] !== null);
}

export const brazilianLandingPages = [...translatedPages, 'prompts'] as const;
export type BrazilianLandingPage = typeof brazilianLandingPages[number];

export function localizedPath(page: LocalizedPage, locale: Locale): string {
  // A language switch from an original local article leads back to the locale home.
  return paths[page][locale] ?? paths.home[locale];
}

export function localizedRoute(pathname: string) {
  for (const page of Object.keys(paths) as LocalizedPage[]) {
    const locale = locales.find(language => paths[page][language] === pathname);
    if (locale) return { page, locale };
  }
}

export function supportedLocale(value: unknown): Locale {
  return locales.find(locale => locale === value) ?? 'en';
}

// Preserve only the state needed to resume the same task after a language switch.
export function switchedPath(page: LocalizedPage, locale: Locale, search: Pick<URLSearchParams, 'get'>): string {
  const query = new URLSearchParams();
  const keys = page === 'checkout' ? ['transaction', '_ptxn']
    : page === 'billing' ? ['checkout', 'transaction']
    : page === 'editor' ? ['template'] : [];
  for (const key of keys) {
    const value = search.get(key);
    if (value) query.set(key, value);
  }
  if (page === 'login') {
    const [path, params] = (search.get('next') ?? '').split('?');
    const next = localizedRoute(path);
    if (next && next.page !== 'login') {
      query.set('next', switchedPath(next.page, locale, new URLSearchParams(params)));
    }
  }
  return localizedPath(page, locale) + (query.size ? `?${query}` : '');
}
