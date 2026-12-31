import Image from 'next/image';
import Link from 'next/link';
import { localizedPath, japaneseLandingPages } from '@/lib/localization';
import { absoluteUrl, serializeJsonLd, siteName, socialPreview } from '@/lib/seo';
import { ArrowUpRight } from '@/components/icons';
import styles from './sections.module.css';

type Page = Exclude<typeof japaneseLandingPages[number], 'pricing'>;
type FAQ = readonly (readonly [string, string])[];
const labels = {
  home: 'AI顔入れ替えの作例',
  editor: '写真の顔を入れ替える',
  guide: 'スマホで顔を入れ替える方法',
  pricing: '顔入れ替えの料金を比較',
  apps: '顔交換アプリ・サイトを比較',
};

export function Learn({page, title, description, faq, children}: {
  page: Page; title: string; description: string; faq: FAQ; children: React.ReactNode;
}) {
  const url = absoluteUrl(localizedPath(page, 'ja'));
  const publisher = {'@type': 'Organization', name: siteName, url: absoluteUrl('/')};
  const main = page === 'home' ? {'@type': 'WebPage', name: title}
    : page === 'editor' ? {'@type': 'WebApplication', name: title, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web'}
    : {'@type': 'Article', headline: title, author: publisher, mainEntityOfPage: url};
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {...main, url, publisher, description, inLanguage: 'ja', image: socialPreview('ja', page).url},
      {'@type': 'FAQPage', inLanguage: 'ja', mainEntity: faq.map(([name,text]) => ({
        '@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text},
      }))},
    ],
  };
  return <div className={`wrap ${styles.learn}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(data)}} />
    {children}
    <section>
      <h2>{page === 'apps' ? '顔交換アプリの選び方' : page === 'guide' ? '写真の加工と保存' : 'AI顔入れ替え'}に関するよくある質問</h2>
      {faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
    <nav aria-label="関連ページ" className={styles.related}>
      {japaneseLandingPages.filter(key => key !== page).map(key =>
        <Link key={key} href={localizedPath(key, 'ja')}>{labels[key]} <ArrowUpRight size={17} /></Link>)}
    </nav>
  </div>;
}

export function Example({scene}: {scene: 'paris' | 'city' | 'coast'}) {
  const label = {paris: 'パリ', city: 'カフェ', coast: '海辺'}[scene];
  return <>
    <div className={styles.photos}>
      {['source', scene+'-target', scene+'-result'].map((id,i) =>
        <figure key={id}>
          <Image src={`/images/examples/${id}.webp`} width={330} height={440} sizes="(max-width: 600px) 45vw, 310px"
            alt={['参照用の顔写真', label+'の元の写真', label+'の写真に自撮りの顔を合成した結果'][i]} />
          <figcaption>{['① 使いたい顔', '② 元の写真', '③ 交換後'][i]}</figcaption>
        </figure>)}
    </div>
    <Link className="button button-lime" href={`/ja/face-swap?template=${scene}#editor`}>{label}の写真で試す <ArrowUpRight size={16} /></Link>
  </>;
}
