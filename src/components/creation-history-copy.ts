import type { Locale } from '@/lib/localization';
import { ApiError, errorMessage } from './api-client';
import { swapErrorDetails } from './swap-error';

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
