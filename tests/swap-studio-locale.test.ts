import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../src/components/api-client';
import { swapErrorDetails } from '../src/components/swap-error';
import { SwapStudio } from '../src/components/swap-studio';
import { accountPresentation, type Account } from '../src/lib/account-presentation';
import type { Locale } from '../src/lib/localization';

const state = vi.hoisted(() => ({ account: null as Account | null }));
vi.mock('../src/components/account-provider', () => ({ useAccount: () => state }));

function renderStudio(account: Account | null, locale?: Locale) {
  state.account = account;
  return renderToStaticMarkup(createElement<{ locale?: Locale }>(SwapStudio, { locale }));
}

describe('Brazilian Portuguese studio', () => {
  it('renders both upload controls before client effects and keeps English as the default', () => {
    const html = renderStudio(null, 'pt-BR');
    expect(html).toContain('Foto do rosto');
    expect(html).toContain('Foto que você quer editar');
    expect(html).toContain('Trocar rosto');
    expect(html).not.toContain('Swap my face');
    expect(renderStudio(null)).toContain('Swap my face');
  });

  it('keeps consent and the localized sign-in link after the guest trial', () => {
    const html = renderStudio({ trial: { state: 'consumed' }, service: { mockSwap: false } }, 'pt-BR');
    expect(html).toContain('Tenho 18 anos ou mais');
    expect(html).toContain('PiAPI');
    expect(html).toContain('href="/privacy#photos"');
    expect(html).toContain('href="/pt-br/entrar?next=/pt-br/planos"');
    expect(html).not.toContain('Uma troca grátis, sem cadastro.');
  });

  it('distinguishes previews, closed service, and the available trial', () => {
    const preview = renderStudio({ trial: { state: 'available' }, service: { mockSwap: true } }, 'pt-BR');
    expect(preview).toContain('Uma troca grátis, sem cadastro.');
    expect(preview).toContain('Prévia de teste');
    expect(preview).not.toContain('PiAPI');
    const closed = renderStudio({ service: { mockSwap: false, swapsEnabled: false } }, 'pt-BR');
    expect(closed).toContain('href="/pt-br/como-colocar-meu-rosto-em-outra-foto"');
    expect(closed).not.toContain('type="file"');
  });

  it('uses the available balance and localized editor URL for signed-in users', () => {
    const view = accountPresentation({ authenticated: true, credits: { available: 1, reserved: 2 } }, false, '', 'pt-BR');
    expect(view.href).toBe('/pt-br/trocar-rosto-em-foto');
    expect(view.note).toContain('1 crédito disponível.');
  });

  it('preserves support metadata and never suggests retrying ambiguous timeouts', () => {
    const error = new ApiError('Provider unavailable', 'provider_unavailable', 504, true, 'task-3');
    expect(swapErrorDetails(error, 'pt-BR')).toMatchObject({
      kind: 'unknown-completion', taskId: 'task-3', code: 'provider_unavailable', canRetry: false,
      guidance: expect.stringContaining('Confira o histórico'),
    });
    expect(swapErrorDetails(new ApiError('Invalid photo', 'no_face', 422), 'pt-BR').guidance).toContain('outra foto');
    expect(swapErrorDetails(new ApiError('Trial consumed', 'TRIAL_USED', 402), 'pt-BR').message).toContain('já usou sua troca grátis');
  });
});
