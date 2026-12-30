import Link from 'next/link';
import { SwapStudio } from '@/components/swap-studio';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { pageMetadata } from '@/lib/seo';
import { Example, Learn } from '../sections';

const title = '写真の顔をAIで入れ替える｜初回無料・登録不要の顔交換ツール';
const description = '写真の顔をオンラインで入れ替えるAI編集ツール。使いたい顔と元の写真を選び、交換前後を比較して保存。JPG・PNG・WebP対応。初回のフェイススワップは登録なしで無料です。';
export const metadata = pageMetadata(title, description, '/ja/face-swap');
const names: Record<string,string> = {paris:'パリ',city:'カフェ',coast:'海辺','studio-headshot':'スタジオ写真',mirror:'鏡越しの写真'};
const faq = [
  ['フェイススワップは何回まで無料ですか？', '初回の1回が無料です。処理に失敗した場合は無料枠を消費しません。無料体験後は顔交換が成功するごとに1クレジットを使います。'],
  ['顔の入れ替えで背景まで変わってしまいました。なぜですか？', '背景と服は2枚目の写真から引き継ぎます。自撮りの背景が残った場合は写真の順番を確認し、1枚目に使いたい顔、2枚目に残したい背景の写真を選んでください。'],
  ['AIが顔を検出できないときは？', 'マスクや濃いサングラスを外した写真を選びます。人物が小さいときは、元の写真を複製してから余分な背景を切り取り、顔を大きくしてみてください。'],
  ['iPhoneのHEIC写真が選べません。', '写真を「ファイル」に保存し、画像を長押しして「クイックアクション」に「画像を変換」があればJPEGを選びます。拡張子だけ変えても形式は変わりません。変換後は1枚10MB以下にしてください。'],
] as const;
export default async function Editor({searchParams}: {searchParams: Promise<{template?: string}>}) {
  const id = (await searchParams).template;
  const target = typeof id === 'string' ? findFaceSwapTemplate(id) : undefined;
  return <>
    <div className="wrap studio-page">
      <header className="page-header">
        <div className="eyebrow"><span className="status-dot" />初回1回無料・登録不要</div>
        <h1>写真の顔をAIで入れ替える</h1>
        <p>① 使いたい顔の写真、② 服や背景を残したい写真の順に選びます。顔が1人分だけ写っている写真をお使いください。</p>
      </header>
      <div id="editor"><SwapStudio key={target?.id ?? 'custom'} locale="ja" initialTarget={target && {src:target.src,title:names[target.id] ?? 'サンプル写真'}} /></div>
    </div>
    <Learn page="editor" title={title} description={description} faq={faq}>
      <section>
        <h2>AI顔交換のビフォーアフター</h2>
        <p>海辺の作例では、顔の大きさと光の向きを見比べてください。屋外の明るい写真に合わせるなら、暗い部屋で撮った自撮りよりも、窓の近くで撮った顔写真のほうが自然になじみます。</p>
        <Example scene="coast" />
      </section>
      <section>
        <h2>自然な仕上がりにする3つのコツ</h2>
        <ol>
          <li><b>顔の向きを合わせる。</b> 鼻先が右を向いた写真には、同じ方向を向いた顔写真を合わせます。鏡越しの自撮りは左右の反転に注意してください。</li>
          <li><b>口元を合わせる。</b> 歯を見せて笑った写真には、同じように笑った自撮りを選ぶと唇の境目が目立ちにくくなります。</li>
          <li><b>輪郭を拡大して確認する。</b> 前髪の下やあごと首の境目に違和感があれば、顔に影の少ない写真で試してください。</li>
        </ol>
        <p className="text-link"><Link href="/ja/pricing">無料体験後の料金を確認する</Link></p>
      </section>
    </Learn>
  </>;
}
