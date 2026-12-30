'use client';

import { Suspense, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, History, CreditCard, Settings, ArrowUpRight, ImageIcon,
  LoaderCircle, Trash2, Zap, LogOut, ShieldCheck, CircleAlert,
} from './icons';
import { api, ApiError, errorMessage } from './api-client';
import { useAccount } from './account-provider';
import { dashboardCopy } from './dashboard-copy';
import { useDashboardLogin } from './dashboard-login';
import { planNameJa, planStatusJa, planNamePt, planStatusPt } from './billing-copy';
import type { Account } from '@/lib/account-presentation';
import { localizedPath, type Locale } from '@/lib/localization';
import styles from './dashboard.module.css';

export { HistoryPage } from './creation-history';
export { BillingPage } from './billing-page';

type Localized = { locale?: Locale };
type WithChildren = Localized & { children: ReactNode };

const sections = [
  { page: 'dashboard', icon: LayoutDashboard },
  { page: 'history', icon: History },
  { page: 'billing', icon: CreditCard },
  { page: 'settings', icon: Settings },
] as const;

export function DashboardShell({ children, locale = 'en' }: WithChildren) {
  const path = usePathname();
  const text = dashboardCopy[locale];
  return <div className={`wrap dashboard-wrap ${styles.shell}`}>
    <aside className="dashboard-sidebar">
      <p className="sidebar-title">{text.workspace}</p>
      <nav className="dashboard-nav" aria-label={text.navigation}>
        {sections.map(({ page, icon: Icon }) => {
          const href = localizedPath(page, locale);
          return <Link key={page} href={href} className={path === href ? 'active' : ''} aria-current={path === href ? 'page' : undefined}>
            <Icon size={16} />{text[page]}
          </Link>;
        })}
      </nav>
    </aside>
    <div className="dashboard-content">
      <Suspense fallback={<p role="status" className="loading-line">{text.loading}</p>}>{children}</Suspense>
    </div>
  </div>;
}

function SignInLink({ locale }: { locale: Locale }) {
  const href = useDashboardLogin(locale);
  return <Link href={href} className="button button-dark">
    {dashboardCopy[locale].login} <ArrowUpRight size={15} />
  </Link>;
}

type GateProps = WithChildren & { account: Account | null; error: string; loading: boolean };

export function AccountGate({ account, error, loading, children, locale = 'en' }: GateProps) {
  const text = dashboardCopy[locale];
  if (loading) return <div role="status" className="loading-line"><LoaderCircle className="spin" size={17} />{text.loading}</div>;
  if (error) return <div className="empty-state" role="alert">
    <div className="empty-icon"><CircleAlert /></div>
    <h2>{text.loadError}</h2>
    <p>{text.loadAdvice(error)}</p>
    <Link href={localizedPath('editor', locale)} className="button button-outline">{text.back}</Link>
  </div>;
  if (!account?.authenticated && !account?.user) return <div className="empty-state">
    <div className="empty-icon"><ImageIcon /></div>
    <h2>{text.guestHeading}</h2>
    <p>{text.guestIntro}</p>
    <SignInLink locale={locale} />
  </div>;
  return <>{children}</>;
}

function subscriptionDetails(account: Account | null, locale: Locale) {
  const sub = account?.subscription;
  if (locale === 'en') return {
    value: sub?.status === 'active' ? 'Active' : 'No plan',
    caption: sub?.planCode ?? 'Choose a plan to keep creating',
  };
  if (locale === 'ja') {
    const end = sub?.currentPeriodEnd && new Date(sub.currentPeriodEnd);
    const date = end && Number.isFinite(end.getTime()) ? `（${sub?.cancelAtPeriodEnd ? '終了' : '更新'}日 ${end.toLocaleDateString(locale)}）` : '';
    return {value: planStatusJa(sub?.status), caption: sub ? planNameJa(sub.planCode, account?.billingProvider) + date : 'クレジットパックも購入できます。'};
  }
  const value = planStatusPt(sub?.status);
  if (!sub) return { value, caption: 'Você pode comprar créditos avulsos.' };
  const name = planNamePt(sub.planCode, account?.billingProvider);
  const end = sub.currentPeriodEnd && new Date(sub.currentPeriodEnd);
  if (end && Number.isFinite(end.getTime()) && ['active', 'trialing'].includes(sub.status ?? '')) {
    const action = sub.cancelAtPeriodEnd ? 'até' : 'com renovação em';
    return { value, caption: `${name} ${action} ${end.toLocaleDateString(locale)}` };
  }
  return { value, caption: name };
}

export function DashboardOverview({ locale = 'en' }: Localized) {
  const state = useAccount();
  const text = dashboardCopy[locale];
  const { account } = state;
  const name = account?.user?.name?.trim().split(/\s+/)[0];
  const credits = typeof account?.credits === 'number' ? account.credits : account?.credits?.available ?? 0;
  const plan = subscriptionDetails(account, locale);
  return <>
    <div className="page-header">
      <div className="eyebrow">{text.overview}</div>
      <h1>{text.greeting(name)}</h1>
      <p>{text.intro}</p>
    </div>
    <AccountGate {...state} locale={locale}>
      <div className="metrics-grid">
        <Metric title={text.credits} value={locale === 'en' ? String(credits) : credits.toLocaleString(locale)} caption={text.creditsHint} icon={<Zap size={15} />} />
        <Metric title={text.subscription} {...plan} icon={<CreditCard size={15} />} />
        <Metric title={text.privacy} value={text.private} caption={text.privateHint} icon={<ShieldCheck size={15} />} />
      </div>
      <div className="panel">
        <h2>{text.createHeading}</h2>
        <p>{text.createIntro}</p>
        <Link href={localizedPath('editor', locale)} className="button button-lime">{text.create} <ArrowUpRight size={15} /></Link>
      </div>
      <div className="panel">
        <h2>{text.resultsHeading}</h2>
        <p>{text.resultsIntro}</p>
        <Link href={localizedPath('history', locale)} className="text-link" style={{ marginTop: 14 }}>{text.results} <ArrowUpRight size={14} /></Link>
      </div>
    </AccountGate>
  </>;
}

function Metric({ title, value, caption, icon }: { title: string; value: string; caption: string; icon: ReactNode }) {
  return <div className="metric-card">
    <div className="metric-label">{title}{icon}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-caption">{caption}</div>
  </div>;
}

type Action = 'logout' | 'delete';

function actionError(error: unknown, action: Action, locale: Locale) {
  if (locale === 'en') return errorMessage(error);
  if (locale === 'ja') {
    if (error instanceof ApiError && error.code === 'active_subscription') return '自動更新を停止し、契約期間が終了してから申請してください。';
    return action === 'delete' ? '削除を申請できませんでした。サポートにご連絡ください。' : 'ログアウトできませんでした。再度お試しください。';
  }
  if (error instanceof ApiError) {
    if (error.code === 'active_subscription') return 'Cancele a renovação em Plano e créditos e aguarde o fim da assinatura antes de excluir a conta.';
    if (error.status === 401) return 'Sua sessão expirou. Entre novamente para continuar.';
    if (error.status === 429) return 'Você fez várias tentativas. Aguarde um momento e tente de novo.';
  }
  return action === 'delete'
    ? 'Não foi possível solicitar a exclusão da conta. Tente novamente ou fale com o suporte.'
    : 'Não foi possível sair da conta. Confira a conexão e tente novamente.';
}

export function SettingsPage({ locale = 'en' }: Localized) {
  const state = useAccount();
  const text = dashboardCopy[locale];
  const [error, setError] = useState<{ action: Action; message: string } | null>(null);
  const [busy, setBusy] = useState<Action | null>(null);
  async function submit(action: Action) {
    if (busy || (action === 'delete' && !window.confirm(text.confirmDeletion))) return;
    setBusy(action);
    setError(null);
    try {
      if (action === 'logout') await api('/api/auth/sign-out', { method: 'POST', body: '{}' });
      else await api('/api/account/deletion', { method: 'POST' });
      window.location.assign(localizedPath('home', locale));
    } catch (e) {
      setError({ action, message: actionError(e, action, locale) });
      setBusy(null);
    }
  }
  return <>
    <div className="page-header">
      <div className="eyebrow">{text.settingsLabel}</div>
      <h1>{text.settingsHeading}</h1>
      <p>{text.settingsIntro}</p>
    </div>
    <AccountGate {...state} locale={locale}>
      <div className="panel" style={{ marginTop: 0 }}>
        <h2>{text.account}</h2>
        <div className="setting-row">{text.name}<span>{state.account?.user?.name ?? '—'}</span></div>
        <div className="setting-row">{text.email}<span>{state.account?.user?.email ?? '—'}</span></div>
        <div className="setting-row">{text.method}<span>Google</span></div>
        <button className="button button-outline" disabled={Boolean(busy)} onClick={() => submit('logout')}>
          {busy === 'logout' ? <LoaderCircle size={15} className="spin" /> : <LogOut size={15} />}{text.logout}
        </button>
        {error?.action === 'logout' && <div className="inline-notice" role="alert">{error.message}</div>}
      </div>
      <div className="panel">
        <h2>{text.photos}</h2>
        <p>{text.photosIntro}</p>
        <Link href={localizedPath('history', locale)} className="text-link" style={{ marginTop: 15 }}>{text.manage} <ArrowUpRight size={14} /></Link>
      </div>
      <div className="panel">
        <h2>{text.deletion}</h2>
        <p>{text.deletionIntro}</p>
        {locale !== 'en' && <p>
          <Link className="text-link" href={localizedPath('billing', locale)}>{locale === 'ja' ? 'プランとクレジットを管理' : 'Gerenciar plano e créditos'} <ArrowUpRight size={14} /></Link>
        </p>}
        <button className="button button-outline danger-button" disabled={Boolean(busy)} onClick={() => submit('delete')}>
          {busy === 'delete' ? <LoaderCircle size={15} className="spin" /> : <Trash2 size={15} />}{text.deleteAccount}
        </button>
        {error?.action === 'delete' && <div className="inline-notice" role="alert">{error.message}</div>}
      </div>
    </AccountGate>
  </>;
}
