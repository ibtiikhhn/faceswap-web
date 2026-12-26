'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { localizedPath, type Locale } from '@/lib/localization';
import { useAccount } from './account-provider';
import { api } from './api-client';
import { billingCopy } from './billing-copy';
import { useDashboardLogin } from './dashboard-login';
import { PricingCards } from './pricing';
import { PaymentSync } from './payment-sync';
import { PlanChange } from './plan-change';

function SignInToBilling({ locale }: { locale: Locale }) {
  const copy = billingCopy[locale];
  const login = useDashboardLogin(locale);
  return <div className="panel">
    <h1>{copy.title}</h1>
    <p>{copy.signInHint}</p>
    <Link className="button button-dark" href={login}>{copy.signIn}</Link>
  </div>;
}

export function BillingPage({ locale = 'en' }: { locale?: Locale } = {}) {
  const { account, loading, error: accountError, refresh } = useAccount();
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmCancel, setConfirmCancel] = useState(false);
  const copy = billingCopy[locale];
  const formatLocale = locale === 'en' ? undefined : locale;
  const provider = account?.billingProvider;
  const whop = provider === 'whop';
  const sub = account?.subscription;
  const subscribed = sub && ['active', 'trialing', 'past_due', 'paused'].includes(sub.status ?? '');
  const credits = typeof account?.credits === 'number' ? account.credits : account?.credits?.available ?? 0;
  const reserved = typeof account?.credits === 'object' ? account.credits?.reserved : 0;

  useEffect(() => {
    if (!account?.authenticated) return;
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') void refresh();
    }, 5000);
    return () => clearInterval(timer);
  }, [account?.authenticated, refresh]);

  async function portal() {
    setBusy('portal');
    setError('');
    try {
      const data = await api<{ url: string }>('/api/billing/portal', { method: 'POST' });
      window.location.assign(data.url);
    } catch (e) {
      setError(copy.portalError(e, provider));
    } finally {
      setBusy('');
    }
  }

  async function cancel() {
    setBusy('cancel');
    setError('');
    try {
      const data = await api<{ endsAt: string | null }>('/api/billing/subscription', {
        method: 'POST', body: JSON.stringify({ action: 'cancel' }),
      });
      setConfirmCancel(false);
      setNotice(copy.notice(data.endsAt ? new Date(data.endsAt).toLocaleDateString(formatLocale) : null));
      await refresh();
    } catch (e) {
      setError(copy.cancelError(e));
    } finally {
      setBusy('');
    }
  }

  if (loading) return <><h1>{copy.title}</h1><p role="status" className="loading-line">{copy.loading}</p></>;
  if (accountError) return <>
    <h1>{copy.title}</h1>
    <div role="alert" className="inline-notice">
      {copy.accountError(accountError)}
      <button onClick={() => void refresh()} className="button button-outline">{copy.retry}</button>
    </div>
  </>;
  if (!account?.authenticated) return <SignInToBilling locale={locale} />;

  return <>
    <div className="page-header">
      <div className="eyebrow">{copy.title.toLocaleUpperCase(locale)}</div>
      <h1>{copy.headline}</h1>
      <p>{copy.intro}</p>
    </div>
    <PaymentSync locale={locale} />
    <div className="billing-overview">
      <section className="billing-balance">
        <span className="eyebrow">{copy.ready}</span>
        <strong>{credits.toLocaleString(formatLocale)}</strong>
        <h2>{copy.available(credits)}</h2>
        <p>{reserved ? copy.reserved(reserved) + ' ' : ''}{copy.cost}</p>
        <Link href={localizedPath('editor', locale)} className="button button-dark">{copy.create}</Link>
      </section>
      <section className="panel billing-plan">
        <span className="tiny-tag">{subscribed ? copy.planTag : copy.noPlanTag}</span>
        <h2>{subscribed ? copy.planName(sub.planCode, provider) : copy.noPlan}</h2>
        {subscribed ? <>
          <p className="plan-status">{copy.status(sub.status ?? '')}{sub.cancelAtPeriodEnd && ' · ' + copy.canceled}</p>
          <p>{sub.cancelAtPeriodEnd ? copy.until : copy.ends}{' '}
            {sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd).toLocaleDateString(formatLocale, { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}.
          </p>
          <p>{copy.allowance(sub.planCode, provider)}</p>
          <div className="billing-actions">
            {!whop && sub.status === 'active' && sub.planCode === 'weekly' && !sub.cancelAtPeriodEnd &&
              <PlanChange locale={locale} disabled={Boolean(busy)} />}
            <button className="button button-outline" disabled={Boolean(busy)} onClick={portal}>
              {busy === 'portal' ? copy.opening : copy.details}
            </button>
            {!sub.cancelAtPeriodEnd && <button className="button button-outline" disabled={Boolean(busy)} onClick={() => setConfirmCancel(true)}>
              {copy.cancel}
            </button>}
          </div>
          {whop && <p className="billing-hint">{copy.switchPlan}</p>}
          {!whop && sub.planCode === 'monthly' && <p className="billing-hint">{copy.switchWeekly}</p>}
        </> : <>
          <p>{copy.compareHint}</p>
          <Link href={localizedPath('pricing', locale)} className="button button-lime">{copy.compare}</Link>
          <button className="button button-outline" disabled={Boolean(busy)} onClick={portal}>{copy.history}</button>
        </>}
      </section>
    </div>
    {confirmCancel && <section className="panel" aria-labelledby="cancel-heading">
      <h2 id="cancel-heading">{copy.question}</h2>
      <p>{copy.consequences}</p>
      <div className="billing-actions">
        <button className="button button-outline danger-button" disabled={Boolean(busy)} onClick={cancel}>
          {busy === 'cancel' ? copy.canceling : copy.confirm}
        </button>
        <button className="button button-dark" disabled={Boolean(busy)} onClick={() => setConfirmCancel(false)}>{copy.keep}</button>
      </div>
    </section>}
    {notice && <p className="inline-notice" role="status">{notice}</p>}
    {error && <p className="inline-notice" role="alert">{error}</p>}
    <PricingCards locale={locale} packsOnly />
  </>;
}
