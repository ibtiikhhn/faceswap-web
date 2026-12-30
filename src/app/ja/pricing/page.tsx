import Link from 'next/link';
import { PricingCards } from '@/components/pricing';
import { publicBillingCatalog } from '@/server/billing/public-catalog';

export const dynamic = 'force-dynamic';
export const metadata = { title: '料金とクレジット', robots: { index: false, follow: false } };

export default function Pricing() {
  return <div className="wrap">
    <header className="page-header center-header">
      <div className="eyebrow">料金とクレジット</div>
      <h1>AI顔交換の料金</h1>
      <p>顔交換が成功するごとに1クレジットを使います。価格は米ドル表示です。定期プランと買い切りのクレジットパックから選べます。</p>
      <p>購入にはGoogleでのログインが必要です。決済画面は英語で表示される場合があります。購入後の残高は<Link className="text-link" href="/ja/dashboard/billing">マイページ</Link>で確認できます。</p>
    </header>
    <PricingCards locale="ja" initialCatalog={publicBillingCatalog()}/>
    <section className="panel">
      <h2>初めての方へ</h2>
      <p>登録せずに1回無料で顔交換を試せます。Googleでログインしても無料枠はリセットされません。失敗した場合は無料枠またはクレジットが戻ります。</p>
      <p><Link className="text-link" href="/ja/face-swap">顔交換ツールを開く</Link></p>
      <p><Link href="/terms" hrefLang="en">利用規約</Link>・<Link href="/refunds" hrefLang="en">返金ポリシー</Link>（英語）</p>
    </section>
  </div>;
}
