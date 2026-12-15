import Image from 'next/image';
import { realisticExamples } from '@/content/realistic-face-swap';
import styles from './realistic-examples.module.css';

export function RealisticExamples() {
  return <section className="quality-section" id="photo-comparisons" aria-labelledby="comparison-title">
    <h2 id="comparison-title">Realistic face swap photo comparisons: glasses, edges and light</h2>
    <p>Open each image to compare the source, original target and supplied result. These are individual examples from our image collection, not a controlled test or a success-rate study. The suggested retries below explain what to try with your own photos; they are not measured improvements to these examples.</p>
    {realisticExamples.map(example => <article className={styles.case} key={example.id} id={example.id}>
      <h3>{example.title}</h3><p>{example.observation}</p>
      <div className={styles.images}>{(['source', 'target', 'result'] as const).map(kind => {
        const src = `/images/realistic-face-swap/${example.id}-${kind}.webp`;
        return <figure key={kind}><a href={src} aria-label={`Open full-size ${kind}: ${example.title}`}><Image src={src} alt={example[`${kind}Alt`]} width={kind === 'source' ? 360 : example.width} height={kind === 'source' ? 466 : example.height} sizes={kind === 'source' ? '(max-width: 760px) 150px, 240px' : '(max-width: 760px) 46vw, 370px'}/></a><figcaption>{kind === 'source' ? 'Source portrait' : kind === 'target' ? 'Original target' : 'Supplied result'} · Open image for a closer look</figcaption></figure>;
      })}</div>
      <div className={styles.review}><div><h4>What to inspect in this face swap</h4><p>{example.inspect}</p></div><div><h4>What to change if your result looks wrong</h4><p>{example.retry}</p><a className="text-link" href={`#${example.issue}`}>Find the matching troubleshooting step</a></div></div>
    </article>)}
  </section>;
}
