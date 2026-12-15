# Realistic face-swap page improvements

Implemented locally on December 14, 2026. Not deployed.

## Keyword placement

Reused `docs/seo-task-1-2026-11-20/keyword-map.json`; metrics are US estimates from that research, not new December measurements.

| Keyword | Volume / KD | Placement |
| --- | --- | --- |
| realistic face swap | 260 / 21 | Title, description, H1–H3, relevant image alt text, FAQs, WebPage/FAQ/ImageObject schema |
| realistic face swap online | 10 / 70 | Title, description, H1, introduction, FAQ |
| realistic AI face swap | 50 / 28 | H2, introduction, image alt text, FAQ |
| high quality face swap | 30 / 47 | H2, FAQ question and matching schema |
| most realistic face swap | 30 / 0 | FAQ explaining comparison criteria without an unsupported ranking claim |
| realistic face swap online free | 10 / unknown | FAQ with the actual one-successful-guest-swap limit |
| realistic face swap photo | 10 / unknown | Comparison H2 and file-format FAQ |
| hyper realistic face swap / ultra realistic face swap | 10 each / unknown | FAQ explaining the limits of those labels |
| photorealistic face swap | unknown / unknown | FAQ distinguishing realism from resolution |
| face swap lighting / skin tone / blurry | unknown / unknown | Case study, diagnostics and supporting-guide links |

Headings follow the actual H1–H4 content hierarchy. H5/H6 were not artificially added to repeat keywords. Alt text describes the visible image rather than listing keywords. Visible FAQs and FAQPage schema share one data source.

## Images and evidence

Added optimized WebP source/target/result sets from `Travel/travel3` (sunglasses), `Travel/travel10` (hand beside cheek), and `Travel/travel12` (evening lighting). Nine assets total, approximately 905 KB before responsive Next.js image optimization. Existing mirror/Paris/city slider and woodland comparison retained.

Inspected supplied images before writing captions. These are existing examples, not a new controlled generation benchmark. Retry advice is conditional; no success rate or measured improvement is claimed.

## Supporting pages

Added focused example/checklist links to the rendered pages for `why-does-face-swap-look-fake` and `how-to-make-face-swap-look-realistic`. CMS article text was not rewritten. No new near-duplicate route was created.

## Validation

- TypeScript passed; existing SEO tests passed (3/3).
- Local realistic route HTTP 200, expected title, one H1.
- Ten FAQ answers exactly match JSON-LD; all local fragment links resolve.
- No broken images; FAQ interaction and readiness checkbox work.
- Visually inspected desktop and 390px screenshots; no horizontal overflow at 390px or 320px.
- Both supporting blog routes HTTP 200 with the new related-example section and no browser page errors.
- The local CMS logged a missing pre-existing blog media file during the guide checks. The new example assets all load; the missing CMS file was not replaced or its record changed.
- Git diff whitespace check passed.

Read installed Next.js guides for metadata, page components, images and JSON-LD before editing. Checked Google Search Central image-alt guidance: https://developers.google.com/search/docs/appearance/google-images

Existing unrelated working-tree changes were preserved. No production deployment, new AI generation, ranking check or conversion measurement was performed.
