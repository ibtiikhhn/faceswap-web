'use client';

export default function PageError({ reset }: { reset: () => void }) {
  return <div className="wrap studio-page">
    <div className="empty-state">
      <h2>Não foi possível carregar esta página.</h2>
      <button className="button button-outline" onClick={reset}>Tentar novamente</button>
    </div>
  </div>;
}
