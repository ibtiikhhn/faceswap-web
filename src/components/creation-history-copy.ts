import type { Locale } from '@/lib/localization';
import { ApiError, errorMessage } from './api-client';
import { swapErrorDetails } from './swap-error';

const jaStatuses = new Map([
  ['queued','順番待ち'], ['validating','写真を確認中'], ['processing','処理中'], ['saving','保存中'], ['succeeded','完了'],
  ['retry_wait','再試行待ち'], ['reconciling','結果を確認中'], ['failed','失敗'], ['canceled','キャンセル済み'],
]);
const jaTools = new Map([
  ['face-enhancer','顔の補正'], ['gender-swap','性別フィルター'], ['age-progression','年齢加工'], ['hairstyle-changer','髪型変更'],
  ['beard-filter','ひげフィルター'], ['headshot-generator','プロフィール写真'], ['image-filters','写真フィルター'], ['hair-color-changer','髪色変更'],
]);

const ptStatuses = new Map([
  ['queued', 'Na fila'],
  ['validating', 'Verificando fotos'],
  ['processing', 'Em processamento'],
  ['saving', 'Salvando'],
  ['succeeded', 'Concluída'],
  ['retry_wait', 'Aguardando nova tentativa'],
  ['reconciling', 'Verificando resultado'],
  ['failed', 'Falha no processamento'],
  ['canceled', 'Cancelada'],
]);

const ptTools = new Map([
  ['face-enhancer', 'Melhoria de rosto'],
  ['gender-swap', 'Filtro de gênero'],
  ['age-progression', 'Simulação de idade'],
  ['hairstyle-changer', 'Simulador de penteados'],
  ['beard-filter', 'Filtro de barba'],
  ['headshot-generator', 'Retrato profissional'],
  ['image-filters', 'Filtros de foto'],
  ['hair-color-changer', 'Simulador de cor de cabelo'],
]);

type JobState = { status: string; errorCode?: string | null; errorMessage?: string | null };

export function creationNotice(job: JobState, locale: Locale) {
  if (locale === 'en') return job.errorMessage;
  if (locale === 'ja') {
    if (job.status === 'retry_wait') return '自動で再試行します。しばらくしてから更新してください。';
    if (job.status === 'reconciling') return '処理結果を確認中です。再送せずお待ちください。';
    if (job.status === 'canceled') return '処理がキャンセルされました。';
  }
  if (job.status === 'retry_wait') {
    return 'O processamento foi interrompido. Vamos tentar de novo automaticamente. Atualize a lista em alguns instantes.';
  }
  if (job.status === 'reconciling') {
    return 'Estamos verificando se a edição foi concluída. Aguarde antes de enviar a foto de novo.';
  }
  if (job.status === 'canceled') return 'O processamento desta criação foi cancelado.';
  if (!job.errorCode && !job.errorMessage && job.status !== 'failed') return;
  const failure = swapErrorDetails(new ApiError(job.errorMessage ?? '', job.errorCode ?? undefined), locale);
  return [failure.message, failure.guidance].filter(Boolean).join(' ');
}

function requestError(error: unknown, fallback: string) {
  if (error instanceof ApiError && error.status === 401) return 'Sua sessão expirou. Entre de novo para acessar suas criações.';
  if (error instanceof ApiError && error.status === 404) return 'Esta foto não está mais disponível. Atualize a lista de criações.';
  return fallback;
}

const en = {
  eyebrow: 'YOUR PHOTO COLLECTION',
  title: 'My creations.',
  description: 'Open a creation to compare your original photos and result.',
  sort: 'Sort by',
  newest: 'Newest first',
  oldest: 'Oldest first',
  pageSize: 'Per page',
  count: (n: number) => `${n} creations`,
  refresh: 'Refresh',
  create: 'Create a swap',
  retry: 'Try again',
  loading: 'Loading your creations…',
  loadError: errorMessage,
  dateUnavailable: 'Date unavailable',
  open: (date: string) => `Open creation from ${date}`,
  saved: 'Saved creation',
  view: 'View photos',
  status: (status: string) => status.replaceAll('_', ' '),
  tool: (tool: string) => tool.replaceAll('-', ' '),
  preview: 'Preview',
  toolPhotos: 'Original · Result',
  swapPhotos: 'Source · Target · Result',
  downloadResult: 'Download result',
  noResults: 'No creations on this page.',
  previousHint: 'Return to the previous page to view your photos.',
  empty: 'Your first creation belongs here.',
  emptyHint: 'Your completed swaps and processing jobs will appear here.',
  pages: 'Creations pages',
  previous: 'Previous',
  page: 'Page',
  next: 'Next',
  dialogTitle: 'Your creation',
  closeLabel: 'Close image viewer',
  close: 'Close',
  choose: 'Choose photo',
  labels: { source: 'Source face', target: 'Target photo', result: 'Result' },
  original: 'Original',
  imageError: 'Image unavailable',
  missing: 'No image available',
  fullSize: 'Open full size',
  download: 'Download',
  confirm: 'Permanently delete this saved result? Your original uploads will remain.',
  remove: 'Delete result',
  deleting: 'Deleting…',
  deleteError: errorMessage,
};

export const historyCopy: Record<Locale, typeof en> = {
  en,
  ja: {
    eyebrow: 'マイページ', title: '作成履歴', description: '写真を開くと、加工前と加工後の画像を比較できます。',
    sort: '並べ替え', newest: '新しい順', oldest: '古い順', pageSize: '表示件数', count: n => `${n}件`, refresh: '更新', create: '顔を入れ替える',
    retry: '再試行', loading: '作成履歴を読み込んでいます…', loadError: () => '履歴を読み込めませんでした。再度ログインしてお試しください。',
    dateUnavailable: '日付不明', open: date => `${date}の写真を開く`, saved: '保存済みの写真', view: '写真を見る',
    status: status => jaStatuses.get(status) ?? '状態を確認中', tool: tool => jaTools.get(tool) ?? '顔交換',
    preview: 'プレビュー', toolPhotos: '元の写真・結果', swapPhotos: '顔写真・元の写真・結果', downloadResult: '結果をダウンロード',
    noResults: 'このページには写真がありません。', previousHint: '前のページに戻ってください。', empty: 'まだ写真はありません。', emptyHint: '処理中の写真や完成した写真がここに表示されます。',
    pages: '作成履歴のページ', previous: '前へ', page: 'ページ', next: '次へ', dialogTitle: '作成した写真', closeLabel: '写真を閉じる', close: '閉じる', choose: '表示する写真',
    labels: {source: '顔写真', target: '元の写真', result: '交換後'}, original: '元の写真', imageError: '画像を読み込めません', missing: '画像がありません', fullSize: '原寸で表示',
    download: 'ダウンロード', confirm: 'この結果を完全に削除しますか？送信した元の写真は残ります。', remove: '結果を削除', deleting: '削除中…', deleteError: () => '削除できませんでした。履歴を更新してください。',
  },
  'pt-BR': {
    eyebrow: 'HISTÓRICO DE FOTOS',
    title: 'Minhas criações',
    description: 'Abra uma criação para comparar as fotos originais com o resultado e baixar a montagem.',
    sort: 'Ordenar por',
    newest: 'Recentes',
    oldest: 'Antigas',
    pageSize: 'Itens por página',
    count: n => String(n),
    refresh: 'Atualizar',
    create: 'Trocar rosto',
    retry: 'Tentar de novo',
    loading: 'Carregando suas criações…',
    loadError: e => requestError(e, 'Não foi possível carregar suas criações. Tente de novo em instantes.'),
    dateUnavailable: 'Data indisponível',
    open: date => `Abrir criação de ${date}`,
    saved: 'Criação salva',
    view: 'Ver fotos',
    status: status => ptStatuses.get(status) ?? 'Status indisponível',
    tool: tool => ptTools.get(tool) ?? 'Edição de foto',
    preview: 'Prévia',
    toolPhotos: 'Original · Resultado',
    swapPhotos: 'Rosto · Foto · Resultado',
    downloadResult: 'Baixar resultado',
    noResults: 'Não há criações nesta página.',
    previousHint: 'Volte à página anterior para ver suas fotos.',
    empty: 'Você ainda não tem criações.',
    emptyHint: 'Suas trocas de rosto vão aparecer aqui, tanto as concluídas quanto as que ainda estão em andamento.',
    pages: 'Páginas do histórico de criações',
    previous: 'Anterior',
    page: 'Página',
    next: 'Próxima',
    dialogTitle: 'Sua criação',
    closeLabel: 'Fechar visualização de fotos',
    close: 'Fechar',
    choose: 'Escolha a foto',
    labels: { source: 'Rosto', target: 'Foto base', result: 'Resultado' },
    original: 'Original',
    imageError: 'Não foi possível abrir a foto',
    missing: 'Foto indisponível',
    fullSize: 'Ver em tamanho real',
    download: 'Baixar foto',
    confirm: 'Excluir este resultado permanentemente? As fotos originais serão mantidas.',
    remove: 'Excluir resultado',
    deleting: 'Excluindo…',
    deleteError: e => requestError(e, 'Não foi possível excluir o resultado. Tente de novo em instantes.'),
  },
};

export function creationDate(createdAt: string | undefined, locale: Locale) {
  const date = createdAt && new Date(createdAt);
  if (!date || Number.isNaN(date.getTime())) return historyCopy[locale].dateUnavailable;
  return date.toLocaleString(locale === 'en' ? undefined : locale, { dateStyle: 'medium', timeStyle: 'short' });
}
