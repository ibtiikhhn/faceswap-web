'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { initializePaddle } from '@paddle/paddle-js';
import { localizedPath, type Locale } from '@/lib/localization';
import { PricingCards } from './pricing';
import { api, ApiError, errorMessage } from './api-client';

const messages = {
  en: {
    opening: 'Opening secure checkout…',
    choose: 'Choose your swaps',
    offer: 'Choose a plan or credit pack to start checkout.',
    confirmed: 'Payment confirmed. Your credits are ready.',
    unavailable: 'This checkout is unavailable. Contact support for help.',
    failed: 'Checkout could not load. Please refresh and try again.',
    sandbox: 'Sandbox checkout — test payments only.',
    complete: 'Complete your payment in the secure checkout window.',
    title: 'Secure checkout',
    hint: 'Credits appear after payment confirmation. This can take a few moments.',
    balance: 'View my credits',
    pricing: 'Back to pricing',
    login: 'Sign in to continue',
  },
  ja: {
    opening: '決済画面を開いています…', choose: '購入内容を選択', offer: 'プランまたはクレジットパックをお選びください。', confirmed: '支払いが完了しました。クレジットを利用できます。',
    unavailable: 'この決済は利用できません。サポートにお問い合わせください。', failed: '決済画面を読み込めません。ページを更新してください。',
    sandbox: 'テスト決済専用です。', complete: '決済画面でお支払いを完了してください。', title: 'お支払い', hint: '確認後にクレジットが反映されます。数分かかる場合があります。',
    balance: '残高を見る', pricing: '料金ページに戻る', login: 'ログインして続ける',
  },
  'pt-BR': {
    opening: 'Abrindo a página de pagamento…',
    choose: 'Escolha um plano ou pacote de créditos',
    offer: 'Selecione uma opção para continuar com o pagamento.',
    confirmed: 'Pagamento confirmado. Seus créditos já estão disponíveis.',
    unavailable: 'Esta compra está indisponível. Fale com o suporte se precisar de ajuda.',
    failed: 'Não foi possível abrir a página de pagamento. Atualize a página e tente novamente.',
    sandbox: 'Ambiente de teste. Use apenas pagamentos de teste.',
    complete: 'Conclua o pagamento na janela que se abriu.',
    title: 'Pagamento seguro',
    hint: 'Os créditos aparecem no seu saldo após a confirmação do pagamento. Isso pode levar alguns instantes.',
    balance: 'Ver meus créditos',
    pricing: 'Voltar aos planos',
    login: 'Entrar para continuar',
  },
};

type Transaction = {
  transactionId: string;
  state: string;
  token: string;
  environment: 'sandbox' | 'production';
};

export function checkoutSettings(locale: Locale, origin: string, transactionId: string) {
  const success = new URL(localizedPath('billing', locale), origin);
  success.searchParams.set('checkout', 'success');
  success.searchParams.set('transaction', transactionId);
  return {
    displayMode: 'overlay',
    variant: 'one-page',
    allowLogout: false,
    ...(locale !== 'en' && { locale }),
    successUrl: success.href,
  } as const;
}

let initialized: ReturnType<typeof initializePaddle> | undefined;

export function PaddleCheckout({ locale = 'en' }: { locale?: Locale } = {}) {
  const copy = messages[locale];
  const [message, setMessage] = useState(copy.opening);
  const [error, setError] = useState('');
  const [login, setLogin] = useState('');
  const [chooseOffer, setChooseOffer] = useState(false);
  useEffect(() => {
    let disposed = false;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('transaction') ?? params.get('_ptxn');
    if (!id) {
      setChooseOffer(true);
      setMessage(copy.offer);
      return;
    }
    api<Transaction>(`/api/billing/transaction?id=${encodeURIComponent(id)}`).then(async data => {
      if (disposed) return;
      if (data.state === 'completed') {
        setMessage(copy.confirmed);
        return;
      }
      if (data.state !== 'ready') {
        setError(copy.unavailable);
        return;
      }
      initialized ??= initializePaddle({ token: data.token, environment: data.environment });
      const paddle = await initialized;
      if (disposed) return;
      if (!paddle) {
        setError(copy.failed);
        return;
      }
      paddle.Checkout.open({
        transactionId: data.transactionId,
        settings: checkoutSettings(locale, window.location.origin, data.transactionId),
      });
      setMessage(data.environment === 'sandbox' ? copy.sandbox : copy.complete);
    }).catch(e => {
      if (disposed) return;
      if (e instanceof ApiError && e.status === 401) {
        const next = localizedPath('checkout', locale) + '?transaction=' + encodeURIComponent(id);
        setLogin(localizedPath('login', locale) + '?next=' + encodeURIComponent(next));
      } else {
        setError(locale === 'en' ? errorMessage(e) : e instanceof ApiError && [400, 404].includes(e.status ?? 0) ? copy.unavailable : copy.failed);
      }
    });
    return () => { disposed = true; };
  }, [copy, locale]);

  if (chooseOffer) return <div className="wrap">
    <div className="page-header"><h1>{copy.choose}</h1><p>{message}</p></div>
    <PricingCards locale={locale} />
  </div>;
  return <div className="wrap"><div className="page-header">
    <h1>{copy.title}</h1>
    {login ? <Link href={login} className="button button-dark">{copy.login}</Link>
      : error ? <p role="alert">{error}</p> : <p role="status">{message}</p>}
    <p>{copy.hint}</p>
    <Link href={localizedPath('billing', locale)} className="button button-outline">{copy.balance}</Link>{' '}
    <Link href={localizedPath('pricing', locale)} className="text-link">{copy.pricing}</Link>
  </div></div>;
}
