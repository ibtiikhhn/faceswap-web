'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/localization';
import { api } from './api-client';
import { useAccount } from './account-provider';

const messages = {
  en: {
    checking: 'Confirming your payment… Your credits will update automatically.',
    refreshed: 'Your account has refreshed. If payment is still processing, check again shortly.',
    delayed: 'Payment confirmation is taking longer than usual. You can check again below. Please don’t pay again.',
    retry: 'Check payment status',
    settled: {
      completed: 'Payment confirmed. Your account balance is up to date.',
      refunded: 'This payment was refunded. Its credits have been removed.',
      partially_refunded: 'This payment was partially refunded. Your credit balance has been adjusted.',
      disputed: 'This payment is under dispute. Credits from this purchase are unavailable. Contact support for help.',
      canceled: 'This checkout was canceled. No credits were added.',
    },
  },
  ja: {
    checking: 'お支払いを確認中です。残高は自動更新されます。', refreshed: 'アカウントを更新しました。処理中の場合は後ほどご確認ください。',
    delayed: '確認に時間がかかっています。再度支払わず、下のボタンで状況をご確認ください。', retry: '支払い状況を確認',
    settled: {completed: '支払いが完了し、残高を更新しました。', refunded: '返金に伴い、該当クレジットを取り消しました。', partially_refunded: '一部返金に伴い残高を調整しました。', disputed: '支払いに異議が申し立てられたためクレジットは利用できません。サポートにお問い合わせください。', canceled: '決済はキャンセルされました。残高の追加はありません。'},
  },
  'pt-BR': {
    checking: 'Aguardando a confirmação do pagamento. Seu saldo será atualizado automaticamente.',
    refreshed: 'Atualizamos sua conta. Se o pagamento ainda estiver em processamento, confira o saldo daqui a pouco.',
    delayed: 'A confirmação está demorando mais do que o esperado. Consulte o status abaixo antes de fazer outra compra. Não pague de novo.',
    retry: 'Consultar pagamento',
    settled: {
      completed: 'Pagamento confirmado. Seu saldo de créditos foi atualizado.',
      refunded: 'Pagamento reembolsado. Os créditos dessa compra foram removidos.',
      partially_refunded: 'Parte do pagamento foi reembolsada. Ajustamos seu saldo de créditos.',
      disputed: 'Pagamento em contestação. Os créditos dessa compra estão indisponíveis. Fale com o suporte se precisar de ajuda.',
      canceled: 'Compra cancelada. Nenhum crédito foi adicionado.',
    },
  },
};

export function paymentStatusMessage(state: string, locale: Locale) {
  const settled = messages[locale].settled;
  return Object.hasOwn(settled, state) ? settled[state as keyof typeof settled] : undefined;
}

/** The redirect is not proof of payment: wait for our verified webhook settlement. */
export function PaymentSync({ locale = 'en' }: { locale?: Locale } = {}) {
  const { refresh } = useAccount();
  const copy = messages[locale];
  const [message, setMessage] = useState('');
  const [retry, setRetry] = useState(0);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') !== 'success') return;
    const id = params.get('transaction');
    let disposed = false;
    let timer: ReturnType<typeof setTimeout>;
    let attempts = 0;
    setWaiting(false);
    setMessage(copy.checking);
    async function poll() {
      try {
        if (!id) {
          await refresh();
          if (!disposed) setMessage(copy.refreshed);
          return;
        }
        const result = await api<{ state: string }>(`/api/billing/transaction?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
        if (disposed) return;
        await refresh();
        if (disposed) return;
        const message = paymentStatusMessage(result.state, locale);
        if (message) {
          setMessage(message);
          return;
        }
      } catch { /* Keep waiting through temporary network failures. */ }
      if (disposed) return;
      if (++attempts >= 40) {
        setMessage(copy.delayed);
        setWaiting(true);
        return;
      }
      timer = setTimeout(poll, 3000);
    }
    void poll();
    return () => { disposed = true; clearTimeout(timer); };
  }, [copy, locale, refresh, retry]);
  if (!message) return null;
  return <div className="inline-notice" role="status" aria-live="polite">
    {message}
    {waiting && <button className="button button-outline" onClick={() => setRetry(n => n + 1)}>{copy.retry}</button>}
  </div>;
}
