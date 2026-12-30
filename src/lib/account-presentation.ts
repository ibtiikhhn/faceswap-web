import { localizedPath, type Locale } from './localization';

export type Account = {
  authenticated?: boolean;
  billingProvider?: "paddle" | "whop";
  service?: { mockSwap: boolean; swapsEnabled?: boolean };
  user?: { id: string; name?: string | null; email?: string | null } | null;
  credits?: number | { available?: number; reserved?: number };
  subscription?: { status?: string; planCode?: string | null; cancelAtPeriodEnd?: boolean; currentPeriodEnd?: string | null } | null;
  trial?: { state?: string | null };
};

const english = {
  explore: 'Explore the studio',
  closed: 'Photo swaps are coming soon. Purchases are not available yet.',
  create: 'Create a swap',
  balance: (credits: number) => `${credits} available ${credits === 1 ? 'credit' : 'credits'}. Manage your plan in your account.`,
  open: 'Open studio',
  start: 'Upload two photos to get started.',
  continue: 'Continue creating',
  consumed: 'Your free swap is used. Sign in and choose a plan to continue.',
  reserved: 'Your free swap is already in progress.',
  try: 'Try for free',
  free: 'One free swap. No account needed.',
};

const copy = {
  en: english,
  ja: {
    explore: '編集画面を見る', closed: '現在、顔交換と購入を一時停止しています。',
    create: '顔を入れ替える', balance: (credits: number) => `残り${credits}クレジット。プランはマイページで管理できます。`,
    open: '編集画面へ', start: '写真を2枚選んでください。', continue: '続ける',
    consumed: '無料体験は終了しました。ログインしてプランをお選びください。',
    reserved: '無料の顔交換を処理中です。', try: '無料で試す', free: '初回1回無料・登録不要',
  },
  'pt-BR': {
    explore: 'Ver editor',
    closed: 'Em breve você poderá trocar rostos. As compras ainda estão indisponíveis.',
    create: 'Trocar rosto',
    balance: (credits: number) => `${credits} ${credits === 1 ? 'crédito disponível' : 'créditos disponíveis'}. Gerencie seu plano na sua conta.`,
    open: 'Abrir editor',
    start: 'Envie duas fotos para começar.',
    continue: 'Continuar criando',
    consumed: 'Você já usou sua troca grátis. Entre e escolha um plano ou pacote de créditos para continuar.',
    reserved: 'Sua troca grátis já está em andamento.',
    try: 'Testar grátis',
    free: 'Uma troca grátis, sem cadastro.',
  },
} satisfies Record<Locale, typeof english>;

export function accountPresentation(account: Account | null, loading: boolean, error: string, locale: Locale = 'en') {
  const text = copy[locale];
  const signedIn = Boolean(account?.authenticated || account?.user);
  const credits = typeof account?.credits === 'number' ? account.credits : account?.credits?.available ?? 0;
  const view = { signedIn, credits, href: localizedPath('editor', locale) };
  if (account?.service?.swapsEnabled === false) return { ...view, label: text.explore, note: text.closed };
  if (signedIn) return { ...view, label: text.create, note: text.balance(credits) };
  if (loading || error) return { ...view, label: text.open, note: text.start };
  if (account?.trial?.state === 'consumed') return {
    ...view, label: text.continue, note: text.consumed,
    href: `${localizedPath('login', locale)}?next=${localizedPath('pricing', locale)}`,
  };
  if (account?.trial?.state === 'reserved') return { ...view, label: text.open, note: text.reserved };
  return { ...view, label: text.try, note: text.free };
}
