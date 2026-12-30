import type { Metadata } from 'next';
import { pageLocales, localizedPath, localizedRoute, translatedPages, type Locale, type LocalizedPage } from './localization';

export const siteName = 'SwapThisFace';
export function siteOrigin() {
  return new URL(process.env.APP_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000').origin;
}
export function publicIndexingEnabled() {
  const url = new URL(siteOrigin());
  return process.env.APP_ENV === 'production' && ['swapthisface.com', 'www.swapthisface.com'].includes(url.hostname);
}
export function absoluteUrl(path: string) { return new URL(path, `${siteOrigin()}/`).href; }
export function httpUrl(value: string | null | undefined) {
  if (!value?.trim()) return undefined;
  try { const url = new URL(value, `${siteOrigin()}/`); return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}

export function socialPreview(locale: Locale = 'en', page?: LocalizedPage) {
  if (locale === 'ja') {
    return page === 'editor' || page === 'apps'
      ? { url: absoluteUrl('/images/examples/city-result.webp'), width: 900, height: 1200, alt: 'カフェの写真で顔を入れ替えた例' }
      : { url: absoluteUrl('/images/examples/paris-result.webp'), width: 736, height: 1075, alt: 'パリの写真と自撮りを使った顔交換の例' };
  }
  if (locale === 'pt-BR') {
    if (page === 'professional' || page === 'prompts') {
      return { url: absoluteUrl('/images/templates/studio-headshot.webp'), width: 720, height: 900, alt: 'Modelo de foto profissional de estúdio com blazer preto' };
    }
    if (page === 'birthday') {
      return { url: absoluteUrl('/images/templates/birthday-confetti.webp'), width: 864, height: 1080, alt: 'Modelo de foto de aniversário com balões e confetes' };
    }
    return page === 'guide' || page === 'home'
      ? { url: absoluteUrl('/images/examples/paris-result.webp'), width: 736, height: 1075, alt: 'Montagem com o rosto da selfie na foto de Paris' }
      : { url: absoluteUrl('/images/examples/city-result.webp'), width: 900, height: 1200, alt: 'Resultado da troca de rosto no retrato em um café' };
  }
  return { url: absoluteUrl('/social-preview.png'), width: 1200, height: 630, alt: 'SwapThisFace.com — Recreate a photo with your face' };
}

export function pageMetadata(title: string, description: string, path: string, canonical?: string | null): Metadata {
  const url = httpUrl(canonical) ?? absoluteUrl(path);
  // Skip CMS articles that declare a different canonical.
  const route = url === absoluteUrl(path) ? localizedRoute(path) : undefined;
  const languages = route && translatedPages.some(page => page === route.page) ? {
    ...Object.fromEntries(pageLocales(route.page).map(locale => [locale, absoluteUrl(localizedPath(route.page, locale))])),
    'x-default': absoluteUrl(localizedPath(route.page, 'en')),
  } : undefined;
  const preview = socialPreview(route?.locale, route?.page);
  // Keep editorial titles intact. The site name is supplied separately.
  return {
    title: { absolute: title }, description, alternates: { canonical: url, languages },
    openGraph: {
      type: route && ['guide', 'apps', 'prompts'].includes(route.page) ? 'article' : 'website',
      siteName, title, description, url, images: [preview],
      ...(route && route.locale !== 'en' && { locale: route.locale === 'ja' ? 'ja_JP' : route.locale.replace('-', '_') }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [preview] },
  };
}
export function serializeJsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, '\\u003c'); }
