export const ANALYTICS_CONSENT_KEY = 'stf-analytics-consent-v1';
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    stfAnalyticsEnabled?: boolean;
  }
}
export function analyticsPath(path: string) {
  const clean = path.split(/[?#]/)[0];
  if (/^\/blog\/[a-z0-9-]+$/.test(clean)) return clean;
  const paths = new Set(['/', '/face-swap', '/pricing', '/examples', '/templates', '/blog', '/login', '/checkout', '/dashboard', '/dashboard/billing', '/dashboard/history', '/dashboard/settings', '/privacy', '/terms', '/refunds', '/realistic-face-swap', '/face-swap-for-memes', '/custom-face-swap', '/face-edit', '/face-changer', '/multiple-face-swap', '/face-morph']);
  return paths.has(clean) ? clean : '/other';
}
export function analyticsReferrer(raw: string) {
  try { const url = new URL(raw); return ['https:', 'http:'].includes(url.protocol) ? url.origin + '/' : ''; }
  catch { return ''; }
}
