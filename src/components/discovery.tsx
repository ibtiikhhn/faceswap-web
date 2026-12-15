import Link from 'next/link';
import Image from 'next/image';
import { templateCategories } from '@/content/template-categories';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { ArrowUpRight } from './icons';
import styles from './discovery.module.css';

export function TemplateGallery() {
  return <section className={styles.gallery} id="choose-scene" aria-labelledby="scene-title">
    <div className="section-heading">
      <div><div className="eyebrow">PHOTO TEMPLATES</div><h2 id="scene-title">Start with a scene you like.</h2></div>
      <Link className="text-link" href="/templates">Browse all templates <ArrowUpRight size={16}/></Link>
    </div>
    <div className={styles.cards}>{templateCategories.map(category => {
      const photo = findFaceSwapTemplate(category.templateIds[0])!;
      return <Link className={styles.card} key={category.slug} href={'/templates/' + category.slug}>
        <Image src={photo.src} alt={photo.scene} width={photo.width} height={photo.height} sizes="(max-width: 740px) 45vw, (max-width: 1200px) 23vw, 270px"/>
        <span>{category.label}<ArrowUpRight size={16} aria-hidden="true"/></span>
        <small>{category.templateIds.length} templates</small>
      </Link>;
    })}</div>
  </section>;
}

const guides = {
  iphone: ['how-to-swap-faces-on-iphone','Choose photos and save your swap on iPhone'],
  android: ['how-to-swap-faces-on-android','Swap faces and find your download on Android'],
  pair: ['how-to-swap-a-face-between-two-photos','Put your face on another picture, step by step'],
  fix: ['face-swap-not-working','Fix an upload, processing or download problem'],
  quality: ['why-does-face-swap-look-fake','Find out why a face swap looks unnatural'],
  tips: ['how-to-make-face-swap-look-realistic','Match lighting and angles for a realistic result'],
  meme: ['how-to-make-face-swap-meme','Turn a photo into a face swap meme'],
} as const;
type Guide = keyof typeof guides;
const nextReads: Record<string, Guide[]> = {
  [guides.iphone[0]]: ['android','fix','pair'],
  [guides.android[0]]: ['iphone','fix','pair'],
  [guides.pair[0]]: ['iphone','android','tips'],
  [guides.fix[0]]: ['iphone','android','quality'],
  [guides.quality[0]]: ['tips','fix','pair'],
  [guides.tips[0]]: ['quality','pair','meme'],
  [guides.meme[0]]: ['pair','iphone','android'],
};

export function GuideLinks({ slug }: { slug?: string }) {
  const links: Guide[] = slug ? nextReads[slug] ?? ['pair','tips','fix'] : ['iphone','android','fix'];
  return <nav className={styles.guides} aria-label={slug ? 'Related articles' : 'Photo editor help'}>
    <h2>{slug ? 'Related photo guides' : 'Using your phone or stuck on a step?'}</h2>
    {links.map(key => <Link key={key} href={'/blog/' + guides[key][0]}>{guides[key][1]} <ArrowUpRight aria-hidden="true" size={16}/></Link>)}
    {slug && <Link href={slug === guides.meme[0] ? '/face-swap-for-memes' : '/templates'}>{slug === guides.meme[0] ? 'Choose a meme scene' : 'Choose a ready-made target photo'} <ArrowUpRight aria-hidden="true" size={16}/></Link>}
  </nav>;
}
