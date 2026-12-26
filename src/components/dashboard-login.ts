'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { localizedPath, switchedPath, type Locale } from '@/lib/localization';

const sections = ['dashboard', 'history', 'billing', 'settings'] as const;

export function useDashboardLogin(locale: Locale) {
  const path = usePathname();
  const params = useSearchParams();
  const section = sections.find(key => localizedPath(key, locale) === path) ?? 'dashboard';
  // Return to a registered page and retain only its supported parameters.
  const destination = switchedPath(section, locale, params);
  const next = destination.includes('?') ? encodeURIComponent(destination) : destination;
  return `${localizedPath('login', locale)}?next=${next}`;
}
