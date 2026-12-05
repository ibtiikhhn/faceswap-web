'use client';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { ANALYTICS_CONSENT_KEY, analyticsPath, analyticsReferrer } from '@/lib/analytics';
import styles from './google-analytics.module.css';

type Consent = 'accepted' | 'declined' | null;
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const valid = /^G-[A-Z0-9]+$/.test(measurementId);
  const [consent, setConsent] = useState<Consent>(null);
  const [loaded, setLoaded] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const pathname = usePathname();
  const lastPage = useRef('');
  useEffect(() => {
    try { const saved = localStorage.getItem(ANALYTICS_CONSENT_KEY); if (saved === 'accepted' || saved === 'declined') setConsent(saved); } catch { /* Remain opt-in when storage is blocked. */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!valid || consent !== 'accepted') return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer!.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: window.location.origin + analyticsPath(window.location.pathname),
      page_referrer: analyticsReferrer(document.referrer), page_title: 'SwapThisFace',
      cookie_expires: 60 * 60 * 24 * 90,
    });
    window.stfAnalyticsEnabled = true;
    setInitialized(true);
    return () => { window.stfAnalyticsEnabled = false; };
  }, [consent, measurementId, valid]);
  useEffect(() => {
    if (!initialized || consent !== 'accepted') return;
    const path = analyticsPath(pathname);
    if (lastPage.current === path) return;
    const location = window.location.origin + path;
    const referrer = lastPage.current ? window.location.origin + lastPage.current : analyticsReferrer(document.referrer);
    window.gtag?.('set', { page_location: location, page_referrer: referrer, page_title: `SwapThisFace ${path}` });
    window.gtag?.('event', 'page_view', { page_location: location, page_referrer: referrer, page_title: `SwapThisFace ${path}` });
    lastPage.current = path;
  }, [pathname, consent, initialized]);
  function choose(next: Exclude<Consent, null>) {
    try { localStorage.setItem(ANALYTICS_CONSENT_KEY, next); } catch { /* Current-page consent still works. */ }
    const revoke = consent === 'accepted' && next === 'declined';
    if (revoke) {
      window.stfAnalyticsEnabled = false;
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      // Remove this site's GA cookies on both host-only and domain cookie scopes.
      for (const item of document.cookie.split(';')) {
        const name = item.trim().split('=')[0];
        if (!/^_ga(?:_|$)/.test(name)) continue;
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        const parts = window.location.hostname.split('.');
        for (let i = 0; i < parts.length - 1; i++) document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${parts.slice(i).join('.')}`;
      }
    }
    setConsent(next); setPreferences(false);
    if (revoke) window.location.reload();
  }
  if (!valid || !loaded) return null;
  return <>
    {consent === 'accepted' && initialized && <Script id="stf-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive"/>}
    {(consent === null || preferences) ? <section className={styles.banner} aria-label="Analytics preferences"><div><strong>Help us improve SwapThisFace</strong><p>Allow Google Analytics to measure visits, traffic sources and popular pages? We don’t send your photos or email address. You can change this choice anytime. <a href="/privacy#cookies">Privacy details</a></p></div><div className={styles.actions}><button type="button" onClick={() => choose('declined')}>Decline analytics</button><button type="button" onClick={() => choose('accepted')}>Allow analytics</button></div></section> : <button type="button" className={styles.settings} onClick={() => setPreferences(true)}>Analytics preferences</button>}
  </>;
}
