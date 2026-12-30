'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Aperture, ArrowUpRight, Menu, X } from './icons';
import { useAccount } from './account-provider';
import { accountPresentation } from '@/lib/account-presentation';
import { localeNames, locales, localizedPath, localizedRoute, switchedPath, type Locale, type LocalizedPage } from '@/lib/localization';
import { Globe2 } from 'lucide-react';
import styles from './site-shell.module.css';

type LocaleProps = { locale?: Locale };

export function Brand({ locale = 'en' }: LocaleProps) {
  return <Link href={localizedPath('home', locale)} className="brand" aria-label={locale === 'ja' ? 'SwapThisFace.com ホーム' : locale === 'en' ? 'SwapThisFace.com home' : 'SwapThisFace.com — Início'}><span className="brand-symbol"><Aperture size={23} strokeWidth={2.3} /></span><span>SwapThisFace<span className="brand-domain">.com</span></span></Link>;
}

function LanguageLink({ language, href }: { language: Locale; href: string }) {
  return <a href={href} hrefLang={language} lang={language} className={styles.language}>
    <Globe2 size={15} aria-hidden="true" />{localeNames[language]}
  </a>;
}

function ContextLanguageLink({ language, page }: { language: Locale; page: LocalizedPage }) {
  const search = useSearchParams();
  return <LanguageLink language={language} href={switchedPath(page, language, search)} />;
}

function LanguageLinks({ locale, footer = false }: { locale: Locale; footer?: boolean }) {
  const route = localizedRoute(usePathname());
  if (!route && !footer) return null;
  const page = route?.page ?? 'home';
  return locales.filter(language => language !== locale).map(language => {
    const link = <LanguageLink key={language} language={language} href={localizedPath(page, language)} />;
    return ['editor', 'checkout', 'billing', 'login'].includes(page)
      ? <Suspense key={language} fallback={link}><ContextLanguageLink language={language} page={page} /></Suspense>
      : link;
  });
}

export function Header({ locale = 'en' }: LocaleProps) {
  const pathname = usePathname();
  const state = useAccount();
  const view = accountPresentation(state.account, state.loading, state.error, locale);
  const ja = locale === 'ja';
  const pt = locale === 'pt-BR';
  const login = localizedPath('login', locale);
  const account = ja ? 'マイページ' : pt ? 'Minha conta' : 'My account';
  const dashboard = localizedPath('dashboard', locale);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', escape); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  const links = ja ? [
    { href: '/ja/face-swap', label: '顔交換' }, { href: '/ja/how-to-swap-faces', label: '使い方' },
    { href: '/ja/pricing', label: '料金' },
  ] : pt ? [
    { href: localizedPath('editor', locale), label: 'Editor' },
    { href: localizedPath('guide', locale), label: 'Guia' },
    { href: localizedPath('pricing', locale), label: 'Planos' },
  ] : [{ href: '/face-swap', label: 'Face swap' }, { href: '/pricing', label: 'Pricing' }, { href: '/blog', label: 'Journal' }];
  return <header className="site-header" ref={header}><div className="header-inner"><Brand locale={locale} />
    <nav id="main-navigation" aria-label={ja ? 'メインメニュー' : pt ? 'Navegação principal' : 'Main navigation'} className={open ? 'main-nav is-open' : 'main-nav'} onClick={() => setOpen(false)}>
      {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? 'page' : undefined}>{link.label}</Link>)}
      <LanguageLinks locale={locale} />
      <div className="mobile-account-links">
        {view.signedIn ? <>
          <Link href={dashboard}>{account} <span>{view.credits} {ja ? 'クレジット' : pt ? (view.credits === 1 ? 'crédito' : 'créditos') : 'credits'}</span></Link>
          <Link href={localizedPath('history', locale)}>{ja ? '作成履歴' : pt ? 'Minhas criações' : 'My creations'}</Link>
          <Link href={localizedPath('billing', locale)}>{ja ? 'プランとクレジット' : pt ? 'Plano e créditos' : 'Plan & credits'}</Link>
          <Link href={localizedPath('settings', locale)}>{ja ? '設定・ログアウト' : pt ? 'Configurações e sair' : 'Settings & sign out'}</Link>
        </> : <Link href={login}>{ja ? 'Googleでログイン' : pt ? 'Entrar com o Google' : 'Sign in with Google'}</Link>}
        <Link href={view.href} className="button button-dark">{view.label}<ArrowUpRight size={16}/></Link>
      </div>
    </nav>
    <div className="header-actions">
      <Link href={view.signedIn ? dashboard : login} className="sign-in-link">{view.signedIn ? account : ja ? 'ログイン' : pt ? 'Entrar' : 'Sign in'}</Link>
      <Link href={view.href} className="button button-dark button-small header-cta">{view.label}<ArrowUpRight size={15}/></Link>
      <button ref={toggle} className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label={ja ? (open ? '閉じる' : 'メニュー') : pt ? (open ? 'Fechar menu' : 'Abrir menu') : (open ? 'Close menu' : 'Open menu')} aria-expanded={open} aria-controls="main-navigation">{open ? <X size={22}/> : <Menu size={22}/>}</button>
    </div>
  </div></header>;
}

export function StudioInvitation() {
  const state = useAccount();
  const view = accountPresentation(state.account, state.loading, state.error);
  return <div className="hero-actions"><Link href={view.href === '/face-swap' ? '#studio' : view.href} className="button button-dark">{view.label === 'Try for free' ? 'Try AI face swap free' : view.label}<ArrowUpRight size={18}/></Link>{view.label !== 'Try for free' && <span className="subtle-note">{view.note}</span>}</div>;
}

export function Footer({ locale = 'en' }: LocaleProps) {
  const ja = locale === 'ja';
  const pt = locale === 'pt-BR';
  return <footer className="site-footer"><div className="footer-top">
    <div><Brand locale={locale}/><p>{ja ? '写真の顔をAIで入れ替え。' : pt ? 'Troca de rosto em fotos com IA.' : 'A new perspective, one photo at a time.'}</p>
      <LanguageLinks locale={locale} footer />
    </div>
    {ja ? <div className={`footer-groups ${styles.groups}`}>
      <nav aria-label="顔交換"><strong>顔交換</strong>
        <Link href="/ja">AI顔入れ替え</Link><Link href="/ja/face-swap">写真を編集</Link>
      </nav>
      <nav aria-label="ガイド"><strong>ガイド</strong>
        <Link href="/ja/how-to-swap-faces">写真の顔を入れ替える方法</Link><Link href="/ja/best-face-swap-apps">顔交換アプリ比較</Link>
      </nav>
      <nav aria-label="アカウント"><strong>アカウント</strong>
        <Link href="/ja/dashboard">マイページ</Link><Link href="/ja/dashboard/history">作成履歴</Link><Link href="/ja/pricing">料金・クレジット</Link>
      </nav>
      <nav aria-label="ポリシー"><strong>ポリシー（英語）</strong>
        <Link href="/privacy" hrefLang="en">プライバシー</Link><Link href="/terms" hrefLang="en">利用規約</Link><Link href="/refunds" hrefLang="en">返金ポリシー</Link>
      </nav>
    </div> : pt ? <div className={`footer-groups ${styles.groups}`}>
      <nav aria-label="Editor e guia"><strong>Editor e guia</strong>
        <Link href={localizedPath('home', locale)}>Face swap online</Link>
        <Link href={localizedPath('editor', locale)}>Trocar rosto em foto</Link>
        <Link href={localizedPath('guide', locale)}>Como colocar meu rosto em outra foto</Link>
        <Link href={localizedPath('apps', locale)}>Apps para trocar o rosto</Link>
      </nav>
      <nav aria-label="Fotos com IA"><strong>Fotos com IA</strong>
        <Link href={localizedPath('professional', locale)}>Foto profissional</Link>
        <Link href={localizedPath('prompts', locale)}>Prompts para retratos</Link>
        <Link href={localizedPath('birthday', locale)}>Foto de aniversário</Link>
      </nav>
      <nav aria-label="Conta"><strong>Conta</strong>
        <Link href={localizedPath('dashboard', locale)}>Minha conta</Link>
        <Link href={localizedPath('history', locale)}>Minhas criações</Link>
        <Link href={localizedPath('pricing', locale)}>Planos e créditos</Link>
        <Link href={localizedPath('login', locale)}>Entrar com o Google</Link>
      </nav>
      <nav aria-label="Políticas em inglês"><strong>Políticas (em inglês)</strong>
        <Link href="/privacy" hrefLang="en">Privacidade</Link>
        <Link href="/terms" hrefLang="en">Termos de uso</Link>
        <Link href="/refunds" hrefLang="en">Reembolsos</Link>
      </nav>
    </div> : <div className="footer-groups">
    <nav aria-label="Photo tools"><strong>Photo tools</strong>
      <Link href="/face-swap">Create a swap</Link><Link href="/multiple-face-swap">Multiple face swaps</Link>
      <Link href="/face-changer">Face changer</Link><Link href="/custom-face-swap">Custom face swaps</Link><Link href="/face-edit">Face editor</Link>
    </nav>
    <nav aria-label="Photo templates"><strong>Templates</strong>
      <Link href="/templates">All templates</Link><Link href="/templates/professional-headshots">Headshots</Link>
      <Link href="/templates/travel">Travel</Link><Link href="/templates/birthday">Birthdays</Link><Link href="/templates/costumes">Costumes</Link>
    </nav>
    <nav aria-label="Learn"><strong>Guides</strong>
      <Link href="/blog">All photo guides</Link><Link href="/examples">Examples</Link><Link href="/realistic-face-swap">Realistic face swaps</Link>
      <Link href="/face-swap-for-memes">Face swap memes</Link><Link href="/face-morph">Morph vs swap</Link>
    </nav>
    <nav aria-label="Support and policies"><strong>Help &amp; policies</strong>
      <Link href="/blog/face-swap-not-working">Troubleshooting</Link><Link href="/pricing">Pricing</Link>
      <Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms &amp; conditions</Link><Link href="/refunds">Refund policy</Link>
    </nav>
  </div>}</div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} SwapThisFace.com</span>
      <a href="mailto:jasperburges0@gmail.com">{ja ? 'お問い合わせ' : pt ? 'Falar com o suporte' : 'Contact support'} <ArrowUpRight size={13}/></a>
    </div>
  </footer>;
}
