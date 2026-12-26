'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ArrowUpRight, LoaderCircle, CircleAlert, Zap } from './icons';
import { api, ApiError } from './api-client';
import { useAccount } from './account-provider';
import { PlanChange } from './plan-change';
import { pricingCopy } from './pricing-copy';
import { localizedPath, type Locale } from '@/lib/localization';
import type { PricingCatalog, PricingPlan } from '@/lib/pricing-catalog';

const defaults: PricingPlan[] = [
  { code: 'weekly', name: 'Weekly', interval: 'week', configured: false, includedCredits: null },
  { code: 'monthly', name: 'Monthly', interval: 'month', configured: false, includedCredits: null },
];

type PricingProps = { packsOnly?: boolean; initialCatalog?: PricingCatalog; locale?: Locale };

export function PricingCards({ packsOnly = false, initialCatalog, locale = 'en' }: PricingProps = {}) {
  const copy = pricingCopy[locale];
  const { account, loading } = useAccount();
  const subscription = account?.subscription;
  const hasSubscription = Boolean(subscription && ['active', 'trialing', 'past_due', 'paused'].includes(subscription.status ?? ''));
  const [catalog, setCatalog] = useState<PricingCatalog>(initialCatalog ?? { subscriptions: defaults, creditPacks: [] });
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  useEffect(() => {
    api<PricingCatalog>('/api/billing/plans').then(setCatalog).catch(e => setError(copy.loadError(e)));
  }, [copy]);

  function price(amount: number, currency: string) {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount / 100);
  }

  async function checkout(code: string, kind: 'plan' | 'pack') {
    setBusy(code);
    setError('');
    setPending(false);
    try {
      const data = await api<{ url: string }>(kind === 'plan' ? '/api/billing/checkout' : '/api/billing/credits', {
        method: 'POST',
        body: JSON.stringify(kind === 'plan' ? { planCode: code, locale } : { packCode: code, locale }),
      });
      window.location.assign(data.url);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        window.location.assign(`${localizedPath('login', locale)}?next=${localizedPath('pricing', locale)}`);
        return;
      }
      setPending(e instanceof ApiError && e.code === 'checkout_pending');
      setError(copy.checkoutError(e));
    } finally {
      setBusy('');
    }
  }

  async function cancelPending() {
    try {
      await api('/api/billing/cancel-checkout', { method: 'POST' });
      setPending(false);
      setError(copy.cancelled);
    } catch (e) {
      setError(copy.cancelError(e));
    }
  }

  const hasLivePlans = catalog.subscriptions.some(plan => plan.configured);
  return <div className="pricing-options">
    {catalog.environment === 'sandbox' && hasLivePlans && <p className="inline-notice" role="status">{copy.sandbox}</p>}
    {!packsOnly && <>
      <div className="pricing-option-heading">
        <span className="eyebrow">{copy.subscriptionTag}</span>
        <h2>{copy.subscriptions}</h2>
        <p>{copy.subscriptionIntro}</p>
      </div>
      <div className="pricing-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}>
        {catalog.subscriptions.map(plan => {
          const current = hasSubscription && subscription?.planCode === plan.code;
          const canUpgrade = catalog.provider !== 'whop' && plan.code === 'monthly' && subscription?.status === 'active' && !subscription.cancelAtPeriodEnd;
          const amount = plan.unitAmount ?? plan.amount;
          const formatted = amount != null && plan.currency ? price(amount, plan.currency) : null;
          const label = copy.plan(plan);
          return <article key={plan.code} className={`price-card ${current ? 'current-plan' : ''}`}>
            {current && <span className="plan-badge">{copy.current}</span>}
            <h3>{label.name}</h3>
            <p>{label.description}</p>
            <div className={`price-amount ${formatted ? '' : 'unset'}`}>
              {formatted ?? (plan.configured ? copy.priceAtCheckout : copy.comingSoon)}
              {formatted && <small>/{label.interval}</small>}
            </div>
            <p>{label.credits}</p>
            <ul>{copy.features.map(feature => <li key={feature}><Check/>{feature}</li>)}</ul>
            {current ? <>
              <p className="plan-status">
                {subscription?.cancelAtPeriodEnd ? copy.ends : copy.renews}{' '}
                {subscription?.currentPeriodEnd ? new Date(subscription.currentPeriodEnd).toLocaleDateString(locale === 'en' ? undefined : locale) : copy.afterPeriod}
                {' · '}{copy.status(subscription?.status ?? '')}
              </p>
              <Link href={localizedPath('billing', locale)} className="button button-outline button-full">{copy.managePlan}</Link>
            </> : hasSubscription ? (
              canUpgrade
                ? <PlanChange locale={locale} disabled={!plan.configured || Boolean(busy)}/>
                : <Link href={localizedPath('billing', locale)} className="button button-outline button-full">{copy.manageSubscription}</Link>
            ) : <button onClick={() => checkout(plan.code, 'plan')} disabled={loading || !plan.configured || Boolean(busy)} className="button button-full button-dark">
              {busy === plan.code ? <LoaderCircle size={15} className="spin"/> : <ArrowUpRight size={15}/>}
              {plan.configured ? label.choose : copy.unavailable}
            </button>}
          </article>;
        })}
      </div>
      <p className="pricing-footnote">{copy.successfulSwap}<br/>{hasLivePlans ? copy.automatic : copy.notOpen} {copy.expiry}</p>
    </>}
    {error && <div role="alert" className="inline-notice">
      <CircleAlert size={14} style={{ verticalAlign: 'middle', marginRight: 7 }}/>{error}
      {pending && catalog.provider !== 'whop' && <button className="button button-outline" onClick={cancelPending}>{copy.cancelPending}</button>}
    </div>}
    {!packsOnly && <div className="pricing-or"><span>{copy.or}</span><p>{copy.preferPack}</p></div>}
    <section className="credit-packs-section" aria-labelledby="credit-packs-heading">
      <div className="section-heading"><div>
        <div className="eyebrow">{copy.packTag}</div>
        <h2 id="credit-packs-heading">{copy.packs}</h2>
        <p>{copy.packIntro}</p>
      </div></div>
      <div className="credit-packs-grid">
        {catalog.creditPacks.map(pack => {
          const credits = pack.credits?.toLocaleString(locale) ?? '';
          return <article key={pack.code} className="credit-pack-card">
            <div className="pack-icon"><Zap size={24}/></div>
            <span className="tiny-tag">{pack.code === 'large' ? copy.large : copy.small}</span>
            <h3>{credits} <span>{copy.credits}</span></h3>
            <div className="pack-price">{price(pack.amount ?? 0, pack.currency ?? 'USD')}<small>{copy.once}</small></div>
            <ul>{copy.packBenefits.map(benefit => <li key={benefit}><Check size={17}/>{benefit}</li>)}</ul>
            <button className="button button-dark button-full" disabled={!pack.configured || Boolean(busy)} onClick={() => checkout(pack.code, 'pack')}>
              {busy === pack.code ? copy.opening : pack.configured ? copy.buy(credits) : copy.unavailable}
              <ArrowUpRight size={17}/>
            </button>
          </article>;
        })}
      </div>
      <p className="pricing-footnote">{copy.packNote}</p>
    </section>
  </div>;
}
