import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { PricingCards } from '@/components/pricing';
import { publicBillingCatalog } from '@/server/billing/public-catalog';

export const dynamic = 'force-dynamic';
export const metadata = pageMetadata(
  'AI顔入れ替えの料金｜フェイススワップの買い切り・定期プラン比較',
  '写真の顔交換は初回1枚無料。登録なしで試せます。AIフェイススワップの料金を米ドルで比較し、期限のない買い切りクレジットと自動更新の定期プランから選べます。',
  '/ja/pricing',
);

export default function Pricing() {
  return <div className="wrap">
    <header className="page-header center-header">
      <div className="eyebrow">フェイススワップ</div>
      <h1>AI顔入れ替えの料金</h1>
      <p>初回は登録なしで1枚無料。2枚目からは顔交換に成功した写真1枚につき1クレジットを使います。価格は米ドル表示です。定期プランと買い切りのクレジットパックから選べます。</p>
      <p>購入にはGoogleでのログインが必要です。決済画面は英語で表示される場合があります。購入後の残高は<Link className="text-link" href="/ja/dashboard/billing">マイページ</Link>で確認できます。</p>
    </header>
    <PricingCards locale="ja" initialCatalog={publicBillingCatalog()}/>
    <section className="panel">
      <h2>買い切りと定期プラン、どちらがお得？</h2>
      <p>プロフィール写真を数枚作るなら、有効期限のない買い切りパックが便利です。使い切れなかった分は、次に写真を更新するときに使えます。</p>
      <p>毎週まとめて加工する場合は、更新日までに実際に作る枚数で定期プランの料金を割ってみましょう。例えば、期間内に20枚作るなら、料金の20分の1が写真1枚あたりの費用です。</p>
      <p><Link className="text-link" href="/ja/face-swap">写真の顔入れ替えを無料で試す</Link></p>
      <p><Link href="/terms" hrefLang="en">利用規約</Link>・<Link href="/refunds" hrefLang="en">返金ポリシー</Link>（英語）</p>
    </section>
    <section className="faq">
      <h2>フェイススワップの料金に関するよくある質問</h2>
      <details><summary>サブスクなしで顔交換はできますか？</summary><p>はい。Googleでログインしてクレジットパックを購入すれば、必要なときだけ使えます。支払いは購入時の1回だけで、自動更新はありません。</p></details>
      <details><summary>定期プランのクレジットは繰り越せますか？</summary><p>定期プランの未使用分は各利用期間の終了時に失効します。別途購入したパックの残高は解約後も使えます。</p></details>
      <details><summary>自動更新を止めるには？</summary><p>マイページの「プランとクレジット」から解約できます。支払い済みの期間が終わるまでは引き続き利用できます。</p></details>
      <details><summary>顔入れ替えに失敗しても料金はかかりますか？</summary><p>処理に失敗した場合はクレジットまたは無料枠が戻ります。初回無料で作成に成功した後は、ログインしても無料枠は増えません。</p></details>
    </section>
  </div>;
}
