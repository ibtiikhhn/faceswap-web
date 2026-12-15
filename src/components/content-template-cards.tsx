import Image from 'next/image';
import Link from 'next/link';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import styles from './content-template-cards.module.css';

export function ContentTemplateCards({ items }: { items: { id: string; heading: string; advice: string }[] }) {
  return <div className={styles.grid}>{items.map(item => {
    const template = findFaceSwapTemplate(item.id);
    if (!template) return null;
    return <article key={item.id} className={styles.card}>
      <Link href={'/face-swap?template=' + template.id} aria-label={'Use ' + template.title + ' template'}><Image src={template.src} alt={template.scene + ' Original face swap target.'} width={template.width} height={template.height} sizes="(max-width: 700px) 90vw, 30vw" className={styles.image}/></Link>
      <div className={styles.body}><span className="quality-caption">Original target photo</span><h3>{item.heading}</h3><p>{item.advice}</p><Link href={'/face-swap?template=' + template.id}>Try this photo template →</Link></div>
    </article>;
  })}</div>;
}
