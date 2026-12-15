import { ContentTemplateCards } from '@/components/content-template-cards';
import Link from 'next/link';
import { FaceSwapShowcase } from '@/components/face-swap-showcase';
import { PhotoReadinessChecklist } from '@/components/photo-readiness-checklist';
import { absoluteUrl, pageMetadata, serializeJsonLd } from '@/lib/seo';
import { RealisticExamples } from '@/components/realistic-examples';
import { realisticDescription, realisticExamples, realisticFaqs, realisticTitle } from '@/content/realistic-face-swap';

const baseMetadata = pageMetadata(realisticTitle, realisticDescription, '/realistic-face-swap');
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ url: absoluteUrl('/images/realistic-face-swap/cafe-hand-result.webp'), width: 900, height: 1125, alt: 'Realistic face swap example: a seated café portrait with a hand beside the cheek' }] },
  twitter: { ...baseMetadata.twitter, images: [absoluteUrl('/images/realistic-face-swap/cafe-hand-result.webp')] },
};

export default function RealisticFaceSwap() {
  const url = absoluteUrl('/realistic-face-swap');
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: realisticTitle, description: realisticDescription,
        about: { '@type': 'Thing', name: 'Realistic face swap' },
        breadcrumb: { '@id': `${url}#breadcrumbs` },
        mainEntity: { '@id': `${url}#faqs` },
        image: realisticExamples.map(example => ({ '@type': 'ImageObject', contentUrl: absoluteUrl(`/images/realistic-face-swap/${example.id}-result.webp`), name: example.title, caption: example.resultAlt, width: example.width, height: example.height })),
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Realistic face swap', item: url },
      ] },
      { '@type': 'FAQPage', '@id': `${url}#faqs`, mainEntity: realisticFaqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    ],
  };
  return <div className="wrap quality-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}/>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Realistic face swap</span></nav>
    <header className="page-header"><div className="eyebrow">PHOTO FACE SWAP · RESULTS AND INPUTS</div><h1>Realistic Face Swap Online</h1><p>Put your face into a new scene and check how naturally it fits. Compare real photo examples, choose a source and target with compatible angles and lighting, then create your own realistic AI face swap online.</p><Link href="/face-swap" className="button button-dark">Try a photo face swap</Link><p className="quality-caption">One successful guest swap to try. Results depend on your photos; free use is not unlimited.</p></header>
    <nav className="example-nav" aria-label="Realistic face swap guide sections"><a href="#photo-comparisons">Photo comparisons</a><a href="#photo-checklist">Photo checklist</a><a href="#fix-your-result">Fix your result</a><a href="#faqs">FAQs</a></nav>
    <section className="quality-demo" aria-labelledby="demo-title"><h2 id="demo-title">Realistic AI face swap examples</h2><p>Drag the centered slider to compare the original and result. Switch between the mirror, Paris and city portraits; the source selfie is shown beside each comparison. Check the face at full size as well as in the preview. These examples show individual results, not an average success rate.</p><FaceSwapShowcase/><Link href="/examples" className="text-link">Inspect all source, target and result images</Link></section>
    <RealisticExamples/>
<section className="quality-section" id="realistic-photo-templates"><h2>Choose a photo template for a more realistic face swap</h2>
<p>Start with a target that lets you judge your face clearly. A close portrait is useful for checking resemblance; a scene with colored light or a hat adds another boundary to inspect. These are original targets from our template collection, not results from a controlled comparison.</p>
<ContentTemplateCards items={[
{id:'yearbook',heading:'Start with a close, clear face',advice:'The simple blue background and larger face make the casual yearbook portrait a useful starting point. Choose a source with relaxed lips and visible eyes. Compare facial proportions before moving to a busier scene; matching a hairstyle is not the purpose of the swap.'},
{id:'window-portrait',heading:'Match soft directional light',advice:'The window portrait has brighter light on one side. Choose a selfie with soft, even detail rather than a bright flash reflection. After generating, compare both cheeks and the neck. A convincing face still needs to belong in the original lighting.'},
{id:'cowboy',heading:'Check shadows and accessories',advice:'The cowboy hat creates a darker forehead boundary. Keep the source eyes clear and inspect the output beneath the brim. If the transition looks unnatural, change the source once; a simpler portrait target is a better next test than repeatedly submitting the same pair.'},
]}/><p>For more settings, browse <Link href="/templates">all photo face swap templates</Link>. Keep one source photo while comparing target difficulty, or keep one target while trying a better source. Changing both at once makes it harder to learn what helped.</p></section>
    <section id="turned-face" className="quality-section guide-figures"><h2>A closer look at a turned-face example</h2><p>This woodland portrait adds a different review problem: the person is looking back over a shoulder, with a scarf beside the cheek. Compare the source’s more forward-facing pose with the target, then inspect the eye, cheek edge and scarf boundary in the output.</p><div className="guide-example-grid">
      <figure><a href="/images/examples/source.webp"><img src="/images/examples/source.webp" width="320" height="414" loading="lazy" alt="Forward-facing source portrait for the woodland face swap comparison"/></a><figcaption>Source: compare the eyes, nose and mouth with the output.</figcaption></figure>
      <figure><a href="/images/examples/woodland-target.webp"><img src="/images/examples/woodland-target.webp" width="737" height="1319" loading="lazy" alt="Original woodland portrait with a turned head and scarf beside the cheek"/></a><figcaption>Target: the head turn and scarf create boundaries to inspect.</figcaption></figure>
      <figure><a href="/images/examples/woodland-result.webp"><img src="/images/examples/woodland-result.webp" width="737" height="1319" loading="lazy" alt="Woodland face swap result showing the eye and cheek beside the scarf"/></a><figcaption>Result: open the full image to judge facial detail.</figcaption></figure>
    </div><p>If a similar pair gives you an awkward eye or cheek, a useful next attempt is to keep the target and choose a source with a closer head angle.</p></section>
    <div className="quality-columns" id="photo-checklist"><div><h2>What makes a face swap look realistic?</h2><p>A believable result needs more than a recognizable face. The face should fit the target’s head angle, expression, light and surrounding detail. An output can look convincing at thumbnail size while showing awkward eyes, mouth edges or skin transitions when enlarged.</p><p>SwapThisFace uses a source photo for the identity and a target photo for the scene. Choose the target for the pose, outfit and composition you want. The editor supports still photos, including automatic multiple-face swaps. There are no manual skin-tone, masking or lighting sliders.</p><p>Changing a photo is your practical way to change the starting conditions. Use the checklist to decide what to try before spending another attempt.</p></div><PhotoReadinessChecklist/></div>
    <section className="quality-section"><h2>How to check a high quality face swap</h2><ol className="quality-steps"><li><h3>Identity</h3><p>Compare the output with your source portrait. Check the relationship between the eyes, nose and mouth rather than looking only for a general resemblance. A recognizable face still needs to fit the target scene.</p></li><li><h3>Head angle and expression</h3><p>Look at the direction of the nose, eye line and chin. A front-facing source and a strongly turned target can be a difficult pair. If the mouth looks stretched, try a source with an expression closer to the target.</p></li><li><h3>Face swap lighting and skin tone</h3><p>Compare the face with the neck and ears. Look for a sudden color boundary or a bright face sitting in a dark scene. Try a less filtered source or a target with more compatible light.</p></li><li><h3>Eyes, mouth and face edges</h3><p>Inspect eyelids, teeth, cheek edges and the hairline at full size. Glasses, hair and hands near the face can make those boundaries harder to reconstruct. Do not judge solely from the editor’s small preview.</p></li><li><h3>The rest of the photo</h3><p>Compare the background, clothing and accessories against the original target. Review for unintended changes rather than assuming everything outside the face stayed identical.</p></li></ol></section>
    <section className="quality-section" id="fix-your-result"><h2>Realistic face swap troubleshooting: choose your next change</h2>
      <p>Find the symptom you can see, keep one input fixed, and compare the same detail after a retry. Save the original pair and output first so you can tell what changed.</p>
      <dl className="intent-diagnostics">
        <div id="blurry-face"><dt>The face swap is blurry</dt><dd>Open both originals. If the source face is soft, try a sharper source. If the target face is tiny within a wide scene, choose a closer target. Enlarging the file does not recover missing facial detail. <Link href="/blog/why-does-face-swap-look-fake">Work through the blurry or fake face swap guide</Link>.</dd></div>
        <div id="lighting-match"><dt>The face looks pasted on or brighter than the neck</dt><dd>Compare face swap lighting and skin tone at the cheek, jaw and neck. Keep the scene and try a source with more compatible lighting and fewer filters. <a href="#evening-light">Inspect the evening-light comparison</a> before choosing a replacement source.</dd></div>
        <div id="covered-features"><dt>Glasses, hair or a hand blend into the face</dt><dd>Inspect the boundary against the target. Try a target where the eyes, nose and mouth are uncovered. Compare the <a href="#sunglasses">sunglasses example</a> and <a href="#cafe-hand">hand beside the cheek</a> to see which edges need checking.</dd></div>
        <div><dt>The mouth or cheek looks stretched</dt><dd>Keep the target and choose a source with a closer expression and head turn. Compare the <a href="#turned-face">turned-face example</a>. A frontal selfie and a strong profile provide different starting shapes.</dd></div>
      </dl>
      <p>If several clear sources struggle with the same target, try a less obstructed or more front-facing target. More attempts with the same pair do not guarantee a better result.</p>
      <Link href="/face-swap" className="button button-dark">Try your revised photo pair</Link>
    </section>
    <p>For more specific checks, read <Link href="/blog/how-to-make-face-swap-look-realistic">how to make a face swap look realistic</Link> or diagnose <Link href="/blog/why-does-face-swap-look-fake">why a face swap looks fake</Link>.</p><section className="quality-section" id="faqs"><h2>Realistic face swap FAQs</h2><div className="faq">
      {realisticFaqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
    </div><p>For group pictures, read <Link href="/multiple-face-swap">how automatic multiple-face swapping works</Link>. For the upload steps, follow the <Link href="/blog/how-to-swap-a-face-between-two-photos">two-photo face swap tutorial</Link>.</p></section>
    <section className="panel"><h2>Choose your two photos</h2><p>Use a clear source portrait and a target you have permission to edit. Check the result against both originals, and make clear that the image is edited when its context could mislead someone.</p><Link href="/face-swap" className="button button-dark">Create your photo face swap</Link></section>
  </div>;
}
