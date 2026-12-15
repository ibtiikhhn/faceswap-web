import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { templateCategories, findTemplateCategory } from '@/content/template-categories';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { absoluteUrl, pageMetadata, serializeJsonLd } from '@/lib/seo';
import styles from './page.module.css';

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return templateCategories.map(item => ({ category: item.slug }));
}
export async function generateMetadata({ params }: Props) {
  const category = findTemplateCategory((await params).category);
  if (!category) notFound();
  return pageMetadata(category.title, category.description, '/templates/' + category.slug);
}
export default async function TemplateCategoryPage({ params }: Props) {
  const category = findTemplateCategory((await params).category);
  if (!category) notFound();
  const templates = category.templateIds.map(id => {
    const template = findFaceSwapTemplate(id);
    if (!template) throw new Error(`Missing category template: ${id}`);
    return template;
  });
  const url = absoluteUrl('/templates/' + category.slug);
  const schemas = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, url, name: category.heading, description: category.description,
        mainEntity: { '@type': 'ItemList', numberOfItems: templates.length, itemListElement: templates.map((item, i) => ({
          '@type': 'ListItem', position: i + 1, name: item.title, url: `${url}#${item.id}`, image: absoluteUrl(item.src)
        })) }
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Face swap templates', item: absoluteUrl('/templates') },
        { '@type': 'ListItem', position: 3, name: category.label, item: url }
      ] },
      { '@type': 'FAQPage', '@id': `${url}#faqs`, mainEntity: category.faqs.map(faq => ({
        '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer }
      })) }
    ]
  };
  return <div className={`wrap quality-page ${styles.page}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemas) }}/>
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/templates">Templates</Link><span aria-hidden="true">/</span><span aria-current="page">{category.label}</span></nav>
    <header className={styles.hero}>
      <div><span className={styles.eyebrow}>{templates.length} photo templates · Add your selfie</span><h1>{category.heading}</h1>{category.intro.map(text => <p key={text}>{text}</p>)}<a href="#gallery" className="button button-dark">Explore the templates</a></div>
      <figure className={styles.heroFigure}><Image src={templates[0].src} alt={templates[0].scene + ' Original target photo.'} width={templates[0].width} height={templates[0].height} sizes="(max-width: 760px) 90vw, 35vw" preload/><figcaption>Start with a scene. Add your face.<br/><span>Original target shown</span></figcaption></figure>
    </header>
    <nav className="example-nav" aria-label="On this page"><a href="#gallery">Choose a template</a><a href="#how-it-works">How to use it</a><a href="#photo-tips">Photo tips</a><a href="#faqs">Questions & answers</a></nav>
    <section className="quality-section" id="gallery"><h2>{category.galleryTitle}</h2><p>{category.galleryIntro}</p>
      <div className={styles.gallery}>{templates.map(item => <article key={item.id} id={item.id} className={styles.card}>
        <Link href={'/face-swap?template=' + item.id} className={styles.photoLink} aria-label={'Use ' + item.title + ' template'}><Image src={item.src} alt={item.scene + ' Face swap target photo.'} width={item.width} height={item.height} sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw" className={styles.photo}/></Link>
        <div className={styles.cardBody}><span className={styles.eyebrow}>Original target</span><h3>{item.title}</h3><p>{item.use}</p><h4>Match your selfie</h4><p>{item.check}</p><Link href={'/face-swap?template=' + item.id} className="button button-dark">Use this photo</Link><a href={item.src} className={styles.fullSize}>View full-size target</a>{item.result && <Link href={'/examples#' + item.id} className={styles.fullSize}>Compare an existing result</Link>}</div>
      </article>)}</div>
    </section>
    <section className="quality-section" id="how-it-works"><h2>How to use these {category.label.toLowerCase()} templates</h2><ol className="quality-steps">{category.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol><p>Your selected target loads in the <Link href="/face-swap">photo face swap editor</Link>. You can replace it with your own photo at any time. Check <Link href="/pricing">plans and credit packs</Link> before creating a series of variations.</p></section>
    <div id="photo-tips">{category.sections.map(section => <section className="quality-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}</section>)}</div>
    <section className="quality-section" id="faqs"><h2>{category.label} face swap FAQs</h2><div className={styles.faqs}>{category.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>
    <section className="quality-section"><h2>Make your next photo edit</h2><div className={styles.related}>{category.related.map(item => <div key={item.href}><h3><Link href={item.href}>{item.label}</Link></h3><p>{item.description}</p></div>)}</div><h3>Explore more template categories</h3><nav className="example-nav" aria-label="Other template categories">{templateCategories.filter(item => item.slug !== category.slug).map(item => <Link key={item.slug} href={'/templates/' + item.slug}>{item.label}</Link>)}<Link href="/templates">All photo templates</Link></nav></section>
  </div>;
}
