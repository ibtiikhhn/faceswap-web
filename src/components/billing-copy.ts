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

export const billingCopy: Record<Locale, typeof en> = { en, 'pt-BR': pt };
