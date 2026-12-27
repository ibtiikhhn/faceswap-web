'use client';

import { useState } from 'react';

export function CopyPrompt({ text }: { text: string }) {
  const [message, setMessage] = useState('');
  return <>
    <button type="button" className="button button-dark button-small" onClick={async () => {
      try {
        await navigator.clipboard.writeText(text);
        setMessage('Prompt copiado.');
      } catch {
        setMessage('Selecione o texto acima e use a opção Copiar.');
      }
    }}>Copiar prompt</button>
    <div role="status">{message}</div>
  </>;
}
