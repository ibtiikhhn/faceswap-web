'use client';

export default function PageError({ reset }: { reset: () => void }) {
  return <div className="wrap studio-page">
    <div className="empty-state">
      <h2>ページを読み込めませんでした。</h2>
      <button className="button button-outline" onClick={reset}>再試行</button>
    </div>
  </div>;
}
