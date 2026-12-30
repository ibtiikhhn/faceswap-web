import type { Account } from '@/lib/account-presentation';
import type { Locale } from '@/lib/localization';
import { ApiError, errorMessage } from './api-client';

type PlanCode = string | null | undefined;
type Provider = Account['billingProvider'];

export function planNamePt(code: PlanCode, provider?: Provider) {
  switch (code) {
    case 'weekly': return 'Plano semanal';
    case 'monthly': return provider === 'whop' ? 'Plano de 30 dias' : 'Plano mensal';
    case 'yearly': return 'Plano anual';
    default: return 'Assinatura';
  }
}

export function planStatusPt(status?: string | null) {
  switch (status) {
    case 'active': return 'Ativa';
    case 'trialing': return 'Em teste';
    case 'past_due': return 'Pagamento em atraso';
    case 'paused': return 'Pausada';
    case 'canceled': return 'Cancelada';
    default: return 'Sem assinatura';
  }
}

const en = {
  title: 'Your plan & credits',
  loading: 'Loading your billing account…',
  accountError: (message: string) => message,
  retry: 'Try again',
  signInHint: 'Sign in to manage your billing account.',
  signIn: 'Sign in',
  headline: 'Keep your ideas moving.',
  intro: 'Your balance, subscription, and extra credits—all in one place.',
  ready: 'READY TO CREATE',
  available: (_credits: number) => 'available credits',
  reserved: (count: number) => `${count} reserved for swaps in progress.`,
  cost: 'One credit per successful swap.',
  create: 'Create a face swap',
  planTag: 'YOUR SUBSCRIPTION',
  noPlanTag: 'YOUR WAY TO CREATE',
  noPlan: 'No active subscription',
  planName: (code: PlanCode, provider?: Provider): string =>
    `${code === 'monthly' ? (provider === 'whop' ? '30-day' : 'Monthly') : 'Weekly'} plan`,
  status: (status: string): string => status.replaceAll('_', ' '),
  canceled: 'Renewal canceled',
  until: 'Available until',
  ends: 'Current period ends',
  allowance: (code: PlanCode, provider?: Provider) =>
    `${code === 'monthly' ? (provider === 'whop' ? '500 credits every 30 days' : '500 credits per month') : '100 credits per week'}. Subscription credits expire at the end of each paid period.`,
  opening: 'Opening…',
  details: 'Payment details & invoices',
  cancel: 'Cancel renewal',
  switchPlan: 'To switch plans, cancel renewal and choose your next plan when this paid period ends. Need more swaps now? Buy a credit pack below.',
  switchWeekly: 'Prefer weekly? Cancel renewal, then choose Weekly when this paid period ends. You can keep creating with credit packs.',
  compareHint: 'Choose a recurring plan, or simply top up with a credit pack below.',
  compare: 'Compare subscription plans',
  history: 'Billing history & payment details',
  question: 'Cancel your next renewal?',
  consequences: 'Your plan stays available through the paid period. Unused subscription credits expire at its end. Purchased credit packs remain available.',
  canceling: 'Canceling renewal…',
  confirm: 'Confirm cancellation',
  keep: 'Keep my plan',
  notice: (date: string | null) => `Renewal canceled. Your plan stays available ${date ? 'until ' + date : 'through the end of your paid period'}.`,
  portalError: (error: unknown, _provider?: Provider) => errorMessage(error),
  cancelError: errorMessage,
};

const pt: typeof en = {
  title: 'Plano e créditos',
  loading: 'Carregando seu plano e seus créditos…',
  accountError: () => 'Não foi possível consultar seu plano e seus créditos.',
  retry: 'Tentar novamente',
  signInHint: 'Entre com o Google para consultar seu saldo e gerenciar sua assinatura.',
  signIn: 'Entrar com o Google',
  headline: 'Meus créditos para troca de rosto',
  intro: 'Consulte seu saldo, gerencie a renovação da assinatura ou compre créditos avulsos.',
  ready: 'SALDO ATUAL',
  available: count => count === 1 ? 'crédito disponível' : 'créditos disponíveis',
  reserved: count => count === 1 ? '1 crédito reservado para uma troca em andamento.' : `${count.toLocaleString('pt-BR')} créditos reservados para trocas em andamento.`,
  cost: 'Cada troca de rosto concluída usa um crédito.',
  create: 'Trocar rosto em foto',
  planTag: 'SUA ASSINATURA',
  noPlanTag: 'OPÇÕES DE COMPRA',
  noPlan: 'Nenhuma assinatura ativa',
  planName: planNamePt,
  status: planStatusPt,
  canceled: 'Renovação cancelada',
  until: 'Disponível até',
  ends: 'O período atual termina em',
  allowance: (code, provider) => {
    const period = code === 'monthly'
      ? (provider === 'whop' ? '500 créditos a cada 30 dias. ' : '500 créditos por mês. ')
      : code === 'weekly' ? '100 créditos por semana. ' : '';
    return period + 'Os créditos da assinatura expiram no fim de cada período pago.';
  },
  opening: 'Abrindo…',
  details: 'Pagamento e faturas',
  cancel: 'Cancelar renovação',
  switchPlan: 'Para mudar de plano, cancele a renovação e escolha outro plano quando o período pago terminar. Se precisar de mais créditos agora, compre um pacote avulso abaixo.',
  switchWeekly: 'Prefere o plano semanal? Cancele a renovação e escolha o plano semanal quando o período pago terminar. Enquanto isso, você pode comprar créditos avulsos.',
  compareHint: 'Escolha uma assinatura ou compre um pacote de créditos avulsos abaixo.',
  compare: 'Comparar planos',
  history: 'Histórico de pagamentos e faturas',
  question: 'Cancelar a próxima renovação?',
  consequences: 'Você pode usar o plano até o fim do período pago. Depois disso, os créditos da assinatura que sobrarem vão expirar. Os créditos avulsos continuam disponíveis.',
  canceling: 'Cancelando a renovação…',
  confirm: 'Confirmar cancelamento',
  keep: 'Manter meu plano',
  notice: date => `Renovação cancelada. Você pode usar o plano até ${date ?? 'o fim do período pago'}.`,
  portalError: (error, provider) => {
    if (error instanceof ApiError && error.status === 404) {
      return provider === 'whop'
        ? 'Você ainda não tem uma assinatura. Os comprovantes dos pacotes avulsos ficam na sua conta da Whop.'
        : 'Não encontramos uma conta de pagamento vinculada a este perfil.';
    }
    return 'Não foi possível abrir a página de pagamentos. Tente novamente mais tarde.';
  },
  cancelError: () => 'Não foi possível confirmar o cancelamento da renovação. Confira o status da assinatura ou fale com o suporte.',
};

export function planNameJa(code: PlanCode, provider?: Provider) {
  if (code === 'weekly') return '週額プラン';
  if (code === 'monthly') return provider === 'whop' ? '30日プラン' : '月額プラン';
  return code === 'yearly' ? '年額プラン' : '定期プラン';
}

export function planStatusJa(status?: string | null) {
  const labels: Record<string,string> = { active: '契約中', trialing: '体験中', past_due: '支払い遅延', paused: '一時停止中', canceled: '解約済み' };
  return labels[status ?? ''] ?? '未契約';
}

const ja: typeof en = {
  title: 'プランとクレジット', loading: '契約情報を読み込み中…', accountError: () => '契約情報を確認できません。', retry: '再試行',
  signInHint: 'ログインするとプランの管理や残高の確認ができます。', signIn: 'ログイン', headline: 'クレジット残高', intro: '契約内容の確認やクレジットの追加ができます。',
  ready: '現在の残高', available: () => 'クレジット利用可能', reserved: count => `処理中の写真に${count}クレジットを確保しています。`, cost: '顔交換が成功するごとに1クレジットを消費します。',
  create: '顔を入れ替える', planTag: '契約内容', noPlanTag: '料金プラン', noPlan: '契約中のプランはありません', planName: planNameJa, status: planStatusJa,
  canceled: '自動更新停止済み', until: '利用期限', ends: '現在の契約期間の終了日',
  allowance: (code, provider) => `${code === 'monthly' ? (provider === 'whop' ? '30日ごとに500' : '毎月500') : '毎週100'}クレジット。各契約期間の終了時に未使用分は失効します。`,
  opening: '読み込み中…', details: '支払い情報と請求書', cancel: '自動更新を停止',
  switchPlan: 'プランを変更するには、自動更新を停止し、現在の期間終了後に新しいプランを選択してください。今すぐ追加する場合は下のパックをご利用ください。',
  switchWeekly: '週額に切り替える場合は、自動更新を停止し、現在の期間終了後に週額プランを選択してください。',
  compareHint: '定期プランまたは買い切りパックを選べます。', compare: 'プランを比較', history: '支払い履歴と決済情報',
  question: '自動更新を停止しますか？', consequences: '期間終了まで利用できます。定期プランの残高は期間終了時に失効します。別途購入したパックは引き続き利用できます。',
  canceling: '自動更新を停止中…', confirm: '停止を確定', keep: 'プランを継続',
  notice: date => `自動更新を停止しました。${date ?? '契約期間終了'}までご利用いただけます。`,
  portalError: () => '決済ページを開けません。しばらくしてからお試しください。', cancelError: () => '更新停止を確認できません。契約状況をご確認ください。',
};

export const billingCopy: Record<Locale, typeof en> = { en, ja, 'pt-BR': pt };
