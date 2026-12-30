import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Learn, Example } from '../sections';
import styles from '../sections.module.css';

const title = '顔入れ替えアプリ・サイト4選｜無料で試せる顔交換ツールを比較';
const description = '顔交換アプリとAI顔入れ替えサイトを用途別に比較。iPhoneやAndroidで写真の顔を交換するなら？アプリ不要で試せる方法や、保存前に確認したい無料枠の違いを紹介します。';
export const metadata = pageMetadata(title, description, '/ja/best-face-swap-apps');
const faq = [
  ['無料で顔を入れ替えできるアプリのおすすめは？', '写真の加工をスマホのアプリで続けたいならYouCam Perfect、ブラウザで1枚だけ試したいならSwapThisFaceが候補です。無料でインストールできても、加工や保存に課金が必要な場合があります。'],
  ['アプリなしで顔を入れ替える方法はありますか？', 'はい。iPhoneのSafariやAndroidのChromeなどで顔交換サイトを開き、使いたい顔と元の写真を選びます。SwapThisFaceは登録なしで最初の1回を無料で保存できます。'],
  ['顔交換アプリの透かしや画質はどこで確認できますか？', '出力時の解像度やロゴの有無は保存画面で確認します。無料で保存できる場合は、ダウンロードしたファイルを開いて四隅や目元を拡大してみましょう。'],
  ['写真を送る前に確認すべきことは？', '写っている方の許可を得たうえで、各サービスの保存期間や削除方法を確認します。端末からアプリを削除しても、サービス側に送った写真が消えるとは限りません。'],
] as const;
const choices = [
  ['写真を1枚だけ試す', 'SwapThisFace', '/ja/face-swap', '顔写真を先に選び、次に服や背景を残したい写真を指定します。アプリ不要で、初回は登録なしで1回無料。2回目からはログインと有料クレジットが必要です。対象は1人の静止画です。'],
  ['スマホで続けて写真を加工する', 'YouCam Perfect', 'https://www.perfectcorp.com/ja/consumer/blog/online-photo-editing/swap-face-ja', '顔を入れ替えたあともアプリで写真を編集したい人向けです。スマホにインストールする前に、対応機種と、使いたい機能が無料枠に含まれるかをストアやアプリ内で確認しましょう。'],
  ['招待状やSNS投稿に仕上げる', 'Canva', 'https://www.canva.com/ja_jp/features/face-swap/', 'デザインに写真を配置し、顔交換後に文字や装飾を加えたいときに便利です。追加アプリの利用条件や、選択した素材が有料かどうかを保存前に確認してください。'],
  ['写真と動画の両方を扱う', 'Vidnoz', 'https://jp.vidnoz.com/face-swap.html', '写真以外に動画での顔交換も検討している人向けです。写真と動画では処理の条件が異なるため、動画の長さや必要なクレジットを選択画面で確認してください。'],
];
export default function Apps() {
  return <article><Learn page="apps" title={title} description={description} faq={faq}>
    <header className={styles.intro}>
      <div className="eyebrow">iPhone・Android対応ガイド</div>
      <h1>顔入れ替えアプリ・サイト4選</h1>
      <p>自撮りを別の写真に合成するだけなら、ブラウザから始められます。加工後に文字を入れたり、動画の顔を変えたりするなら、仕上げまでできるツールを選ぶと手間が省けます。</p>
    </header>
    <section>
      <h2>顔交換アプリとサイトを目的別に比較</h2>
      <p>当サイトの機能と各社の公式案内をもとに、使い方の違いをまとめました。サービス名から各社のページを開けます。</p>
      <table className={styles.compare}>
        <caption>顔交換ツールの早見表</caption>
        <thead><tr><th scope="col">サービス</th><th scope="col">使い方</th><th scope="col">向いている用途</th></tr></thead>
        <tbody>
          <tr><th scope="row">SwapThisFace</th><td>ブラウザ</td><td>登録せずに写真1枚を試す</td></tr>
          <tr><th scope="row">YouCam Perfect</th><td>スマホアプリ</td><td>顔交換後も写真を加工</td></tr>
          <tr><th scope="row">Canva</th><td>デザイン編集画面</td><td>文字や装飾を追加</td></tr>
          <tr><th scope="row">Vidnoz</th><td>ブラウザ</td><td>写真と動画を編集</td></tr>
        </tbody>
      </table>
      {choices.map(([use,name,url,copy]) => <div key={url}>
        <h3>{use}なら<a href={url}>{name}</a></h3><p>{copy}</p>
      </div>)}
    </section>
    <section>
      <h2>フェイススワップを無料で試すときのチェックリスト</h2>
      <ol>
        <li><b>無料になる範囲。</b> ダウンロードまで無料か、プレビューのみかを確認します。無料体験の申し込みに支払い情報が必要な場合は更新日も確認しましょう。</li>
        <li><b>写真を選ぶ順番。</b> サービスによっては背景を残す写真を先に指定します。アップロード欄の見本を見て、どちらが入れ替え後の顔かを確かめます。</li>
        <li><b>保存した画像。</b> 同じ写真で比べるなら、肌の色、歯の形、髪と額の境目を同じ倍率で確認します。</li>
      </ol>
    </section>
    <section>
      <h2>アプリ不要の顔入れ替えを体験する</h2>
      <p>こちらはSwapThisFaceでの作例です。元の写真にカフェの風景を指定し、手元の顔写真を1枚加えて試せます。</p>
      <Example scene="city"/>
      <p className={styles.note}><Link href="/ja/how-to-swap-faces">写真の選び方からスマホへの保存まで、手順を写真で見る</Link></p>
    </section>
  </Learn></article>;
}
