'use client';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/localization';
import { api, ApiError, errorMessage } from './api-client';
import { useAccount } from './account-provider';

export type PlanQuote = { updatedAt: string; dueNow: string; recurring: string; currency: string; nextBilledAt: string | null };

const messages = {
  en: {
    wait: 'Please wait…',
    upgrade: 'Upgrade to monthly',
    review: 'Review your monthly upgrade',
    dueNow: 'Estimated charge now',
    recurring: 'Then every month',
    next: 'Next renewal',
    after: 'Shown after confirmation',
    details: 'Paddle prorates the change. Your new monthly allowance replaces unused weekly credits after payment is confirmed. Any partial period receives a proportional allowance. Purchased credit packs stay unchanged.',
    updating: 'Updating…',
    pay: 'Confirm & pay',
    cancel: 'Keep weekly plan',
    submitted: 'Plan change submitted. Your plan and credits will update after payment confirmation.',
    previewError: errorMessage,
    confirmError: errorMessage,
  },
  ja: {
    wait: 'お待ちください…', upgrade: '月額プランに変更', review: '月額プランへの変更内容', dueNow: '今回のお支払い見込み額', recurring: '次回以降の月額', next: '次の更新日', after: '確定後に表示',
    details: 'Paddleが日割り計算します。支払い確認後、週額プランの未使用分は月額プランのクレジットに置き換わります。端数期間は比例配分されます。購入済みの追加クレジットは変わりません。',
    updating: '更新中…', pay: '確定して支払う', cancel: '週額プランを継続', submitted: '変更を受け付けました。支払い確認後に反映されます。',
    previewError: () => '見積もりを表示できません。', confirmError: () => '変更を確認できません。再度お支払いの前に契約状況をご確認ください。',
  },
  'pt-BR': {
    wait: 'Aguarde…',
    upgrade: 'Mudar para o plano mensal',
    review: 'Confira a mudança para o plano mensal',
    dueNow: 'Cobrança estimada agora',
    recurring: 'Valor mensal a partir da renovação',
    next: 'Próxima renovação',
    after: 'Data disponível após a confirmação',
    details: 'A Paddle calcula a cobrança e os créditos de forma proporcional ao tempo restante. Após a confirmação do pagamento, os créditos do plano mensal substituem os créditos semanais que você ainda não usou. Os créditos avulsos continuam disponíveis.',
    updating: 'Atualizando…',
    pay: 'Confirmar e pagar',
    cancel: 'Manter plano semanal',
    submitted: 'Mudança solicitada. Seu plano e seus créditos serão atualizados após a confirmação do pagamento.',
    previewError: () => 'Não foi possível calcular o valor da mudança. Confira se há pagamentos ou alterações pendentes na sua conta.',
    confirmError: (e: unknown) => e instanceof ApiError && e.status === 409
      ? 'As condições da assinatura mudaram. Feche esta janela e consulte os valores novamente.'
      : 'Não foi possível confirmar a mudança. Verifique sua assinatura antes de tentar novamente.',
  },
};

function money(amount: string, currency: string, locale: Locale) {
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency });
  return format.format(Number(amount) / 10 ** (format.resolvedOptions().maximumFractionDigits ?? 2));
}

export function PlanChange({ disabled = false, locale = 'en' }: { disabled?: boolean; locale?: Locale }) {
  const copy = messages[locale];
  const { refresh, syncBilling } = useAccount();
  const dialog = useRef<HTMLDialogElement>(null);
  const [quote, setQuote] = useState<PlanQuote | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => { if (quote) dialog.current?.showModal(); }, [quote]);

  async function preview() {
    setBusy(true);
    setError('');
    try {
      setQuote(await api<PlanQuote>('/api/billing/subscription', {
        method: 'POST', body: JSON.stringify({ action: 'preview', planCode: 'monthly' }),
      }));
    } catch (e) {
      setError(copy.previewError(e));
    } finally {
      setBusy(false);
    }
  }

  async function confirm() {
    setBusy(true);
    setError('');
    try {
      await api('/api/billing/subscription', {
        method: 'POST',
        body: JSON.stringify({ action: 'upgrade', planCode: 'monthly', updatedAt: quote?.updatedAt, maxDueNow: quote?.dueNow, currency: quote?.currency }),
      });
      syncBilling();
      dialog.current?.close();
      setQuote(null);
      setMessage(copy.submitted);
      await refresh();
    } catch (e) {
      setError(copy.confirmError(e));
    } finally {
      setBusy(false);
    }
  }

  return <>
    <button className="button button-lime" disabled={disabled || busy} onClick={preview}>{busy ? copy.wait : copy.upgrade}</button>
    {message && <p role="status" className="inline-notice">{message}</p>}
    {error && !quote && <p role="alert" className="inline-notice">{error}</p>}
    <dialog className="billing-dialog" ref={dialog} onCancel={event => { if (busy) event.preventDefault(); else setQuote(null); }}>
      {quote && <>
        <h2>{copy.review}</h2>
        <dl className="billing-summary">
          <div><dt>{copy.dueNow}</dt><dd>{money(quote.dueNow, quote.currency, locale)}</dd></div>
          <div><dt>{copy.recurring}</dt><dd>{money(quote.recurring, quote.currency, locale)}</dd></div>
          <div><dt>{copy.next}</dt><dd>{quote.nextBilledAt ? new Date(quote.nextBilledAt).toLocaleDateString(locale === 'en' ? undefined : locale) : copy.after}</dd></div>
        </dl>
        <p>{copy.details}</p>
        {error && <p role="alert">{error}</p>}
        <div className="billing-actions">
          <button className="button button-lime" disabled={busy} onClick={confirm}>{busy ? copy.updating : copy.pay}</button>
          <button className="button button-outline" disabled={busy} onClick={() => { dialog.current?.close(); setQuote(null); setError(''); }}>{copy.cancel}</button>
        </div>
      </>}
    </dialog>
  </>;
}
