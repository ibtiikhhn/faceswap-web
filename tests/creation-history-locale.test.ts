import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/components/api-client';
import { HistoryPage } from '@/components/creation-history';
import { creationDate, creationNotice, historyCopy } from '@/components/creation-history-copy';
import { localizedPath, type Locale } from '@/lib/localization';
import { formatSwapJob } from '@/server/swaps/service';

vi.mock('@/components/account-provider', () => ({ useAccount: () => ({ account: { authenticated: true } }) }));

function history(locale?: Locale) {
  return renderToStaticMarkup(createElement<{locale?: Locale}>(HistoryPage, { locale }));
}

describe('Brazilian Portuguese creation history', () => {
  it('uses localized controls, a matching editor link and the existing English default', () => {
    const pt = history('pt-BR');
    expect(pt).toContain('Minhas criações');
    expect(pt).toContain('Carregando suas criações');
    expect(pt).toContain('Ordenar por');
    expect(pt).toContain('Páginas do histórico de criações');
    expect(pt).toContain(`href="${localizedPath('editor', 'pt-BR')}"`);
    expect(history()).toContain('My creations.');
    expect(history()).toContain('href="/face-swap"');
  });

  it('localizes each saved tool, processing stage, preview and fallback without leaking identifiers', () => {
    const pt = historyCopy['pt-BR'];
    const tools = ['face-enhancer', 'gender-swap', 'age-progression', 'hairstyle-changer',
      'beard-filter', 'headshot-generator', 'image-filters', 'hair-color-changer'];
    for (const tool of tools) {
      expect(pt.tool(tool)).not.toBe('Edição de foto');
      expect(pt.tool(tool)).not.toBe(tool);
    }
    const stages = ['queued', 'validating', 'processing', 'saving', 'succeeded', 'retry_wait', 'reconciling', 'failed', 'canceled'];
    for (const stage of stages) expect(pt.status(stage)).not.toBe('Status indisponível');
    expect(pt.status('succeeded')).toBe('Concluída');
    expect(pt.status('unknown_status')).toBe('Status indisponível');
    expect(pt.preview).toBe('Prévia');
    expect(pt.deleteError(new ApiError('Not found', 'asset_not_found', 404))).toContain('foto não está mais disponível');
    expect(pt.loadError(new ApiError('Session expired', 'session_required', 401))).toContain('sessão expirou');
  });

  it('uses the stored error code for actionable guidance and preserves English messages', () => {
    const job = formatSwapJob({ id: '1', state: 'failed', error_code: 'no_face', error_message: 'No face detected.' });
    expect(creationNotice(job, 'pt-BR')).toContain('Escolha outra foto');
    expect(creationNotice(job, 'en')).toBe(job.errorMessage);
    expect(creationNotice({status: 'retry_wait', errorMessage: 'Job recovered'}, 'pt-BR')).toContain('automaticamente');
    expect(creationNotice({status: 'reconciling'}, 'pt-BR')).toContain('Aguarde');
    expect(creationNotice({status: 'failed', errorMessage: 'Unknown failure'}, 'pt-BR')).not.toContain('Unknown failure');
    expect(creationNotice({status: 'succeeded'}, 'pt-BR')).toBeUndefined();
  });

  it('uses local Brazilian date and time formats and handles missing timestamps', () => {
    expect(creationDate('2026-10-11T18:09:00', 'pt-BR')).toMatch(/11 de out.*2026.*18:09/);
    expect(creationDate(undefined, 'pt-BR')).toBe('Data indisponível');
    expect(creationDate(undefined, 'en')).toBe('Date unavailable');
  });
});
