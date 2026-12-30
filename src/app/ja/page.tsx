import Link from 'next/link';
import { FaceSwapShowcase } from '@/components/face-swap-showcase';
import { ArrowUpRight } from '@/components/icons';
import { pageMetadata } from '@/lib/seo';
import { Learn, Example } from './sections';
import '../(frontend)/home.css';
import styles from './sections.module.css';

const title = 'AI顔入れ替え・顔交換サイト｜フェイススワップを初回無料で';
const description = '自撮りと好きな写真を選んで、AIで顔を入れ替え。スマホやPCのブラウザで、アプリを入れずにフェイススワップを初回1回無料で試せます。登録不要で仕上がりを比較・保存できます。';
export const metadata = pageMetadata(title, description, '/ja');
const faq = [
  ['フェイススワップとは何ですか？', '写真に写っている人の顔を、別の顔写真をもとにAIで入れ替える加工です。2人の顔を混ぜて新しい顔を作る加工とは異なり、元の写真のポーズや背景を生かせます。'],
  ['無料で顔入れ替えができるサイトですか？', 'はい。初回は会員登録なしで1回、顔交換からダウンロードまで無料です。処理に失敗した場合はやり直せます。2回目以降はGoogleでログインし、クレジットをご購入ください。'],
  ['スマホだけで顔交換できますか？', 'はい。iPhoneやAndroidのブラウザから写真を選べます。専用アプリのインストールは不要です。パソコンでは写真を編集欄にドラッグして追加することもできます。'],
  ['動画や集合写真にも使えますか？', '現在は静止画専用です。集合写真から特定の人を指定する機能はありません。加工したい人だけが写るようにトリミングした写真をお使いください。'],
  ['アップロードした写真は公開されますか？', '写真が公開ギャラリーに掲載されることはありません。写真と結果は削除されるまで非公開で保存されます。送信前に処理内容を確認し、本人の許可を得た写真だけをお使いください。'],
] as const;

export default function Home() {
  return <>
    <div className="home-redesign">
      <section className={`hero wrap ${styles.hero}`}>
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" />ブラウザで写真を編集</div>
          <h1>AI顔入れ替え<span>写真2枚でフェイススワップ</span></h1>
          <p className="hero-description">自撮りの顔を、旅先やカフェで撮った一枚に。スライダーを動かすと、写真のどこが変わるか見比べられます。</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/ja/face-swap">顔交換を試す <ArrowUpRight size={17}/></Link>
            <a href="#examples" className="text-link">作例を選ぶ</a>
          </div>
          <p className="hero-trial-note">初回1回無料・登録不要・アプリ不要</p>
        </div>
        <FaceSwapShowcase locale="ja" />
      </section>
    </div>
    <Learn page="home" title={title} description={description} faq={faq}>
      <section id="examples">
        <h2>写真の顔だけを入れ替えると、どう変わる？</h2>
        <p>カフェでの一枚を見てみましょう。髪の分け目や服、後ろの街並みは2枚目の写真のままです。目元や口元には1枚目の自撮りの特徴が反映されます。まずは手元の顔写真1枚で同じ構図を試せます。</p>
        <Example scene="city" />
      </section>
      <section>
        <h2>顔交換に使う写真の選び方</h2>
        <h3>旅行の写真で目を閉じてしまったら</h3>
        <p>同じ場所で撮った、目を開けている写真を1枚目に選びます。残したい景色が写った写真を2枚目にすると、構図を生かしたまま顔を入れ替えられます。目以外の表情も変わることがあるので、笑い方が近い写真を選びましょう。</p>
        <h3>プロフィール写真の雰囲気を変えたいとき</h3>
        <p><Link href="/ja/face-swap?template=studio-headshot">スタジオ風の写真</Link>で試すときは、正面から光が当たった自撮りがおすすめです。仕上がりを小さく表示し、丸いアイコンにしても顔が見切れないか確認してください。</p>
        <h3>顔入れ替えサイトとアプリ、どちらが便利？</h3>
        <p>スマホの写真を今すぐ1枚だけ加工するならブラウザが手軽です。文字を入れて招待状にしたいときや、動画も編集したいときは、<Link href="/ja/best-face-swap-apps">顔交換アプリとサイトの比較</Link>から用途に合うものを選べます。</p>
      </section>
    </Learn>
  </>;
}
