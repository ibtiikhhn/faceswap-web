import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from '@/components/icons';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { localizedPath } from '@/lib/localization';
import { portraits } from '@/lib/pt-br-portraits';
import { StructuredData } from './structured-data';
import styles from './feature.module.css';

export const editor = localizedPath('editor', 'pt-BR');

type Props = React.ComponentProps<typeof StructuredData> & {
  label: string;
  intro: React.ReactNode;
  questions: string;
  children: React.ReactNode;
};

export function Feature({ label, intro, questions, children, ...schema }: Props) {
  return <article className={`wrap ${styles.feature}`}>
    <StructuredData {...schema} />
    <header className={styles.intro}>
      <div className="eyebrow"><span className="status-dot" />{label}</div>
      <h1>{schema.headline}</h1>
      <p>{intro}</p>
    </header>
    {children}
    <section className={styles.story}>
      <h2>{questions}</h2>
      {schema.faq.map(({question, answer}) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
      <Link className="button button-lime" href={editor}>Abrir o editor de fotos <ArrowUpRight size={18}/></Link>
    </section>
  </article>;
}

export function Gallery({ category, title }: { category: keyof typeof portraits; title: string }) {
  return <section>
    <h2>{title}</h2>
    <div className={styles.grid}>
      {portraits[category].map(([id, name, tip]) => {
        const t = findFaceSwapTemplate(id)!;
        return <Link key={id} className={styles.card} href={`${editor}?template=${id}`}>
          <Image width={t.width} height={t.height} src={t.src} alt={`${category === 'birthday' ? 'Foto de aniversário' : 'Foto profissional'} — ${name}`}
            sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 340px" />
          <h3>{name}</h3><p>{tip}</p>
          <span>Usar este modelo <ArrowUpRight size={17} aria-hidden="true" /></span>
        </Link>;
      })}
    </div>
  </section>;
}
