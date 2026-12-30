import type { Locale } from '@/lib/localization';
import { ApiError, errorMessage } from './api-client';

const ptBrMessages = new Map([
 ['invalid_provider_input', 'Não foi possível preparar uma das imagens. Escolha outra foto.'],
 ['provider_rejected', 'Use uma selfie nítida e uma segunda foto com o rosto bem visível.'],
 ['provider_busy', 'O serviço de troca de rosto está ocupado. Tente mais tarde.'],
 ['provider_network_error', 'Não foi possível acessar o serviço de troca de rosto. Tente mais tarde.'],
 ['provider_not_configured', 'A troca de rosto está indisponível. Fale com o suporte.'],
 ['provider_invalid_response', 'O serviço não devolveu um resultado válido. Tente de novo.'],
 ['provider_download_failed', 'Não foi possível baixar a foto gerada. Tente mais tarde.'],
 ['provider_invalid_image', 'Não foi possível abrir a foto gerada. Tente de novo.'],
 ['provider_or_storage_error', 'Não foi possível processar ou salvar a foto. Tente mais tarde.'],
 ['worker_recovered_stale_job', 'A troca foi interrompida antes da conclusão. Confira suas criações antes de tentar de novo.'],
 ['trial_used', 'Você já usou sua troca grátis. Entre e escolha um plano ou pacote de créditos para continuar.'],
 ['trial_daily_limit_reached', 'O limite de trocas grátis de hoje foi atingido. Tente amanhã.'],
 ['credits_required', 'Você não tem créditos disponíveis para esta troca.'],
 ['subscription_required', 'Você precisa de um plano para continuar.'],
 ['payment_required', 'Você precisa de créditos para continuar.'],
 ['auth_required', 'Entre na sua conta para continuar.'],
 ['unauthorized', 'Entre na sua conta para continuar.'],
 ['account_unavailable', 'Esta conta está indisponível. Entre em contato com o suporte.'],
 ['session_required', 'Sua sessão expirou. Recarregue a página para continuar.'],
 ['provider_consent_required', 'Confirme a autorização para processar as duas fotos.'],
 ['unsupported_image_type', 'Use uma foto em JPG, PNG ou WebP, sem animação.'],
 ['image_too_large', 'Escolha uma foto de até 10 MB.'],
 ['request_too_large', 'Escolha uma foto de até 10 MB.'],
 ['image_dimensions_too_large', 'A resolução desta foto é alta demais. Reduza as dimensões e envie de novo.'],
 ['file_required', 'Escolha uma foto antes de continuar.'],
 ['invalid_asset_kind', 'Escolha um retrato e a foto que você quer editar.'],
 ['asset_not_found', 'Uma das fotos não está mais disponível. Selecione as fotos novamente.'],
 ['swap_not_found', 'Não encontramos essa troca de rosto. Confira o histórico de criações.'],
 ['rate_limited', 'Você fez várias tentativas em pouco tempo. Aguarde um momento.'],
 ['request_conflict', 'Esta solicitação já foi usada com outras fotos ou opções.'],
]);

export function swapErrorDetails(error: unknown, locale: Locale = 'en') {
 const apiError = error instanceof ApiError ? error : undefined;
 const code = apiError?.code?.toLowerCase();
 // Status takes precedence: in particular a timeout must never become a retry.
 const kind = apiError?.status === 504 ? 'unknown-completion'
  : apiError?.status === 410 ? 'retired'
  : apiError?.status === 422 ? 'invalid-image'
  : [502, 503].includes(apiError?.status ?? 0) ? 'service'
  : ['processing_timeout', 'processing_timed_out', 'completion_unknown', 'timeout'].includes(code ?? '') ? 'unknown-completion'
  : ['endpoint_retired', 'endpoint_gone'].includes(code ?? '') ? 'retired'
  : ['invalid_image', 'invalid_images', 'no_face', 'no_face_detected', 'face_not_detected'].includes(code ?? '') ? 'invalid-image'
  : ['service_unavailable', 'service_failure', 'provider_error', 'provider_unavailable', 'bad_gateway'].includes(code ?? '') ? 'service' : 'other';
 const details = {
  code: apiError?.code, taskId: apiError?.taskId, kind,
  canRetry: kind === 'service' && apiError?.retryable === true,
 };
 if (locale === 'ja') {
  const other: Record<string,string> = {
   trial_used: '初回無料の顔交換は利用済みです。ログインしてクレジットを購入してください。',
   trial_daily_limit_reached: '本日の無料枠は終了しました。明日お試しください。',
   provider_consent_required: '写真の処理への同意が必要です。', provider_rejected: '顔がはっきり写った写真を選んでください。',
   credits_required: 'クレジットが不足しています。', payment_required: 'クレジットを購入してください。', subscription_required: 'プランの契約が必要です。',
   session_required: 'ページを更新してください。', auth_required: 'ログインしてください。', unauthorized: 'ログインしてください。',
   unsupported_image_type: 'JPG、PNG、WebPの静止画を選んでください。', image_too_large: '写真は10MB以下にしてください。',
   rate_limited: 'しばらく待ってからお試しください。', asset_not_found: '写真を選び直してください。',
  };
  const message = {
   'unknown-completion': '処理が完了したか確認できません。再送する前に履歴を確認するか、サポートにお問い合わせください。',
   retired: 'この機能の提供は終了しました。', 'invalid-image': '顔を検出できません。顔がはっきり写った写真を選んでください。',
   service: code === 'swaps_disabled' ? '現在、顔交換を休止しています。' : '現在、写真を処理できません。',
   other: other[code ?? ''] ?? '処理できませんでした。問題が続く場合はサポートにお問い合わせください。',
  }[kind];
  return {...details, message, guidance: details.canRetry ? 'もう一度お試しください。' : ''};
 }
 if (locale === 'pt-BR') {
  const messages = {
   'invalid-image': 'Não foi possível identificar o rosto na foto ou ler o arquivo.',
   retired: 'Esta versão do serviço foi desativada.',
   'unknown-completion': 'O tempo de espera acabou. Ainda não sabemos se a troca foi concluída.',
   service: code === 'swaps_disabled' ? 'As trocas de rosto estão pausadas.' : 'O serviço não conseguiu processar esta solicitação.',
   other: ptBrMessages.get(code ?? '') ?? (error instanceof TypeError
    ? 'Não foi possível acessar o serviço. Verifique sua conexão.'
    : 'Não foi possível concluir a solicitação. Se o problema persistir, fale com o suporte.'),
  };
  const guidance = {
   'invalid-image': 'Escolha outra foto com o rosto nítido e bem visível.',
   retired: 'Entre em contato com o suporte.',
   'unknown-completion': 'Confira o histórico ou fale com o suporte antes de enviar as fotos novamente.',
   service: details.canRetry ? 'Você pode tentar novamente.' : 'Tente mais tarde ou fale com o suporte.',
   other: '',
  };
  return { ...details, message: messages[kind], guidance: guidance[kind] };
 }
 return {
  ...details, message: errorMessage(error),
  guidance: kind === 'invalid-image' ? 'Choose another image with a clear, visible face.'
   : kind === 'retired' ? 'This endpoint is retired. Please contact support.'
   : kind === 'unknown-completion' ? 'Processing timed out; completion is unknown. Check your history or contact support before submitting again.'
   : kind === 'service' ? (apiError?.retryable === true ? 'The service could not complete this request. You can retry when you are ready.' : 'The service could not complete this request. Please try later or contact support.') : '',
 };
}
