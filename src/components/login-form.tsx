'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { localizedPath, type Locale } from '@/lib/localization';
import { ArrowLeft, Aperture, LoaderCircle, CircleAlert } from './icons';
import { api,errorMessage } from './api-client';

const messages = {
  en: {
    title: 'Your creative space awaits.',
    description: <>Sign in to save your results, manage your credits,<br/>and keep the possibilities coming.</>,
    button: 'Continue with Google',
    error: 'Google sign-in could not start. Please try again.',
    legal: <>By continuing, you agree to our <Link href="/terms">Terms</Link><br/>and acknowledge our <Link href="/privacy">Privacy Policy</Link>.</>,
    back: 'Back to the studio',
  },
  ja: {
    title: 'SwapThisFaceにログイン', description: <>作成した写真やクレジットを管理できます。</>,
    button: 'Googleで続ける', error: 'Googleでログインできませんでした。もう一度お試しください。',
    legal: <>続行すると<Link href="/terms" hrefLang="en">利用規約</Link>に同意し、<Link href="/privacy" hrefLang="en">プライバシーポリシー</Link>を確認したことになります（いずれも英語）。</>,
    back: '編集画面に戻る',
  },
  'pt-BR': {
    title: 'Entre no SwapThisFace',
    description: 'Use sua conta do Google para salvar os resultados, comprar créditos e acompanhar suas trocas de rosto.',
    button: 'Continuar com o Google',
    error: 'Não foi possível entrar com o Google. Tente novamente.',
    legal: <>Ao continuar, você aceita os <Link href="/terms" hrefLang="en">Termos de Uso</Link> e declara que leu a <Link href="/privacy" hrefLang="en">Política de Privacidade</Link>. Os dois documentos estão em inglês.</>,
    back: 'Voltar ao editor',
  },
};

export function LoginForm({ locale = 'en' }: { locale?: Locale }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const copy = messages[locale];
  const editor = localizedPath('editor', locale);

  useEffect(() => {
    if (locale !== 'en' && new URLSearchParams(window.location.search).has('error')) {
      setError(copy.error);
    }
  }, [copy, locale]);

  async function login() {
    setBusy(true);
    setError('');
    try {
      const requested = new URLSearchParams(window.location.search).get('next');
      const fallback = localizedPath('dashboard', locale);
      const next = requested?.startsWith('/') && !requested.startsWith('//') && !requested.includes('\\') ? requested : fallback;
      const data = await api<{ url?: string }>('/api/auth/sign-in/social', {
        method: 'POST',
        body: JSON.stringify({ provider: 'google', callbackURL: next, errorCallbackURL: localizedPath('login', locale) }),
      });
      if (!data.url) throw new Error(copy.error);
      window.location.assign(data.url);
    } catch (e) {
      setError(locale === 'en' ? errorMessage(e) : copy.error);
      setBusy(false);
    }
  }

  return <section className="auth-wrap"><div className="auth-card">
    <div className="auth-symbol"><Aperture size={31}/></div>
    <h1>{copy.title}</h1>
    <p>{copy.description}</p>
    <button className="button button-outline button-full" disabled={busy} onClick={login}>
      {busy ? <LoaderCircle className="spin" size={18}/> : <GoogleIcon/>}{copy.button}
    </button>
    {error && <div role="alert" className="setup-notice error-notice"><CircleAlert size={15}/><span>{error}</span></div>}
    <p className="auth-small">{copy.legal}</p>
    <Link href={editor} className="auth-back"><ArrowLeft size={13}/>{copy.back}</Link>
  </div></section>;
}
function GoogleIcon(){return <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z"/><path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.51c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.75-5.59-4.1H3.07v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.94a6 6 0 0 1 0-3.88v-2.6H3.07a10 10 0 0 0 0 9.08l3.34-2.6Z"/><path fill="#EA4335" d="M12 5.96c1.47 0 2.79.5 3.83 1.5l2.88-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.46l3.34 2.6c.8-2.35 3-4.1 5.59-4.1Z"/></svg>;}
