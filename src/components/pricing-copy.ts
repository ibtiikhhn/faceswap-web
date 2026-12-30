import { planStatusJa } from './billing-copy';
import type { Locale } from '@/lib/localization';
import type { PricingPlan } from '@/lib/pricing-catalog';
import { ApiError, errorMessage } from './api-client';

const englishDescriptions: Record<string, string> = {
  weekly: 'For a little creative adventure.',
  monthly: 'Make room for more possibilities.',
  yearly: 'A full year of fresh perspectives.',
};

// The same "monthly" plan code means a 30-day period on Whop and a calendar month on Paddle.
const ptPeriods: Record<string, { name: string; interval: string; allowance: string }> = {
  week: { name: 'Semanal', interval: 'semana', allowance: 'por semana' },
  '30 days': { name: '30 dias', interval: '30 dias', allowance: 'a cada 30 dias' },
  month: { name: 'Mensal', interval: 'mês', allowance: 'por mês' },
  year: { name: 'Anual', interval: 'ano', allowance: 'por ano' },
};

const ptStatus: Record<string, string> = {
  active: 'ativa',
  trialing: 'em teste',
  past_due: 'pagamento em atraso',
  paused: 'pausada',
};

const en = {
  sandbox: 'Sandbox testing: checkout accepts test payments only. Test credits will not carry over when live billing opens.',
  subscriptionTag: 'FOR REGULAR CREATING',
  subscriptions: 'Choose a subscription',
  subscriptionIntro: 'A fresh allowance of swaps each billing period. Choose the schedule that suits you.',
  current: 'YOUR CURRENT PLAN',
  plan: (plan: PricingPlan) => ({
    name: plan.name,
    description: englishDescriptions[plan.code],
    interval: plan.interval,
    credits: plan.includedCredits != null ? `${plan.includedCredits} credits every ${plan.interval}` : 'Credit allowance loading',
    choose: `Choose ${plan.name.toLowerCase()}`,
  }),
  priceAtCheckout: 'See checkout',
  comingSoon: 'Coming soon',
  features: ['Single-face photo swaps', 'Private photos and saved history', 'Download your results', 'Buy extra credits when you need them', 'Cancel future renewals anytime'],
  ends: 'Ends',
  renews: 'Renews',
  afterPeriod: 'after your billing period',
  status: (status: string) => status.replaceAll('_', ' '),
  managePlan: 'Manage current plan',
  manageSubscription: 'Manage subscription',
  unavailable: 'Not available yet',
  successfulSwap: 'One credit per successful swap. Failed swaps release your credit.',
  notOpen: 'Purchases are not open yet. Prices shown are in USD; applicable taxes are shown at checkout.',
  automatic: 'Subscriptions renew automatically. Manage or cancel future renewals from your billing page.',
  expiry: 'Subscription credits expire at the end of their billing period.',
  cancelled: 'Pending checkout canceled. You can choose another offer.',
  cancelPending: 'Cancel pending checkout',
  or: 'OR',
  preferPack: 'Prefer a one-time purchase?',
  packTag: 'PAY AS YOU GO',
  packs: 'Buy credits instead.',
  packIntro: 'No subscription. No automatic renewal. Buy once and use your credits whenever you like.',
  large: 'FOR BIG IDEAS',
  small: 'A CREATIVE BOOST',
  credits: 'swap credits',
  once: 'one-time payment',
  packBenefits: ['Credits never expire', 'Use with or without a subscription', 'One credit per successful photo swap'],
  opening: 'Opening checkout…',
  buy: (credits: string) => `Buy ${credits} credits`,
  packNote: 'Prices in USD. Applicable taxes are shown at checkout. Credit packs do not renew automatically.',
  loadError: errorMessage,
  checkoutError: errorMessage,
  cancelError: errorMessage,
};

const ptBR: typeof en = {
  sandbox: 'Ambiente de teste. Não há cobrança real. Os créditos de teste não serão transferidos para a versão com pagamentos reais.',
  subscriptionTag: 'PARA QUEM EDITA COM FREQUÊNCIA',
  subscriptions: 'Escolha sua assinatura',
  subscriptionIntro: 'Você recebe novos créditos a cada renovação. Escolha o período que funciona melhor para você.',
  current: 'SEU PLANO ATUAL',
  plan: (plan) => {
    const period = ptPeriods[plan.interval ?? ''] ?? { name: 'Assinatura', interval: 'período', allowance: 'por período' };
    return {
      name: period.name,
      interval: period.interval,
      description: plan.code === 'weekly' ? 'Para editar suas fotos ao longo da semana.' : 'Para quem precisa de mais trocas de rosto.',
      credits: plan.includedCredits != null ? `${plan.includedCredits.toLocaleString('pt-BR')} créditos ${period.allowance}` : 'Carregando créditos…',
      choose: plan.interval === '30 days' ? 'Assinar plano de 30 dias' : `Assinar plano ${period.name.toLowerCase()}`,
    };
  },
  priceAtCheckout: 'Ver preço ao pagar',
  comingSoon: 'Em breve',
  features: ['Troca de um rosto por foto', 'Fotos privadas e histórico salvo', 'Download dos resultados', 'Compra de créditos extras quando precisar', 'Cancele a renovação quando quiser'],
  ends: 'Termina',
  renews: 'Renova',
  afterPeriod: 'ao fim do período',
  status: (status) => ptStatus[status] ?? 'consulte sua conta',
  managePlan: 'Gerenciar meu plano',
  manageSubscription: 'Gerenciar assinatura',
  unavailable: 'Ainda indisponível',
  successfulSwap: 'Cada troca concluída usa um crédito. Se a troca falhar, seu crédito fica disponível de novo.',
  notOpen: 'As compras ainda não estão disponíveis. Preços em dólares americanos. Eventuais impostos aparecem antes da confirmação.',
  automatic: 'A assinatura se renova automaticamente. Para cancelar as próximas cobranças, acesse a área de pagamentos da sua conta.',
  expiry: 'Os créditos da assinatura expiram no fim de cada período.',
  cancelled: 'Compra pendente cancelada. Você já pode escolher outra opção.',
  cancelPending: 'Cancelar compra pendente',
  or: 'OU',
  preferPack: 'Prefere pagar uma vez só?',
  packTag: 'SEM ASSINATURA',
  packs: 'Compre créditos avulsos',
  packIntro: 'Escolha um pacote e use seus créditos quando quiser, sem renovação automática.',
  large: 'PACOTE MAIOR',
  small: 'PACOTE MENOR',
  credits: 'créditos',
  once: 'pagamento único',
  packBenefits: ['Créditos sem prazo de validade', 'Use com ou sem assinatura', 'Um crédito por troca de rosto concluída'],
  opening: 'Abrindo pagamento…',
  buy: (credits) => `Comprar ${credits} créditos`,
  packNote: 'Preços em dólares americanos. Eventuais impostos aparecem antes de confirmar o pagamento. Os pacotes não se renovam automaticamente.',
  loadError: () => 'Não foi possível atualizar os preços. Recarregue a página.',
  checkoutError: (e) => {
    if (e instanceof ApiError) {
      switch (e.code) {
        case 'invalid_offer': return 'Escolha um plano ou pacote disponível.';
        case 'subscription_exists': return 'Você já tem uma assinatura. Para alterá-la, acesse a área de pagamentos da sua conta.';
        case 'checkout_pending': return 'Você tem uma compra pendente. Conclua a compra ou fale com o suporte antes de escolher outra opção.';
        case 'billing_unavailable': return 'As compras estão indisponíveis no momento.';
      }
    }
    return 'Não foi possível abrir a página de pagamento. Se o problema continuar, fale com o suporte.';
  },
  cancelError: () => 'Não foi possível cancelar a compra pendente. Consulte sua conta antes de tentar de novo.',
};

const ja: typeof en = {
  sandbox: 'テスト環境です。実際の請求はなく、テスト用クレジットは本番に引き継がれません。',
  subscriptionTag: '定期的に使う方へ', subscriptions: '定期プラン', subscriptionIntro: '更新ごとにクレジットが付与されます。', current: '契約中のプラン',
  plan: plan => {
    const periods: Record<string, string[]> = {week: ['週額', '週'], month: ['月額', '月'], '30 days': ['30日', '30日'], year: ['年額', '年']};
    const [name, interval] = periods[plan.interval ?? ''] ?? ['定期', '期間'];
    return {name: name + 'プラン', interval, description: plan.code === 'weekly' ? '短い期間にまとめて編集' : '継続的な写真編集に',
      credits: plan.includedCredits != null ? `1契約期間あたり${plan.includedCredits}クレジット` : '読み込み中…', choose: name + 'プランを選ぶ'};
  },
  priceAtCheckout: '決済時に表示', comingSoon: '準備中', features: ['写真1枚につき1人の顔交換', '非公開の写真と作成履歴', '結果のダウンロード', 'クレジットの追加購入', 'いつでも自動更新を停止可能'],
  ends: '終了日', renews: '更新日', afterPeriod: '契約期間の終了後', status: planStatusJa, managePlan: 'プランを管理', manageSubscription: '契約を管理', unavailable: '現在利用できません',
  successfulSwap: '顔交換が成功すると1クレジットを消費します。失敗時は返却されます。', notOpen: '現在購入できません。表示は米ドルで、税額は決済時に表示されます。',
  automatic: '定期プランは自動更新されます。マイページで自動更新を停止できます。', expiry: '定期プランのクレジットは契約期間ごとに失効します。',
  cancelled: '保留中の決済をキャンセルしました。', cancelPending: '保留中の決済をキャンセル', or: 'または', preferPack: '買い切りをご希望ですか？',
  packTag: '必要な分だけ購入', packs: 'クレジットパック', packIntro: '定期契約や自動更新はありません。購入分はいつでも使えます。',
  large: 'まとめて購入', small: '少しだけ追加', credits: 'クレジット', once: '1回払い', packBenefits: ['有効期限なし', '定期契約なしでも利用可能', '成功した顔交換1回につき1クレジット'],
  opening: '決済画面を開いています…', buy: credits => `${credits}クレジットを購入`, packNote: '米ドル表示です。税額は決済時に表示されます。自動更新はありません。',
  loadError: () => '料金を読み込めませんでした。', checkoutError: () => '決済を開始できませんでした。契約状況をご確認ください。', cancelError: () => 'キャンセルできませんでした。購入履歴をご確認ください。',
};

export const pricingCopy: Record<Locale, typeof en> = { en, ja, 'pt-BR': ptBR };
