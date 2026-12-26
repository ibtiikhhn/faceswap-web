# Localized public pages

English keeps its existing URLs. The Brazilian Portuguese pilot has three search landing pages. The URL determines the language even if the visitor’s browser uses another locale.

| Goal | English | Brazilian Portuguese | Brazilian search intent |
| --- | --- | --- | --- |
| Discover the tool | `/` | `/pt-br` | “face swap”, “troca de rosto”, “face swap online”, with a live comparison and photo templates |
| Edit a photo | `/face-swap` | `/pt-br/trocar-rosto-em-foto` | “trocar rosto em foto”, “troca de rosto”, “trocar rosto online grátis” |
| Learn the steps | `/blog/how-to-swap-a-face-between-two-photos` | `/pt-br/como-colocar-meu-rosto-em-outra-foto` | “como colocar meu rosto em outra foto”, with phone and desktop instructions |

## Brazilian keyword decisions

The Brazil rows of the project’s `search-evidence.xlsx` workbook informed the copy. These are estimated monthly searches, and similar variants can overlap.

- The homepage introduces “face swap” (49,500) with the Portuguese expression “troca de rosto” (9,900). The headline uses “Face swap online com IA”, the description explains the process, and the FAQs cover the meaning, trial and supported media. Its examples open the editor with a model selected.
- The editor keeps “trocar rosto em foto” (5,400) in the title and H1. The description uses “troca de rosto com IA”. The before-and-after section answers how to change the face while keeping the background. The FAQs address “trocar rosto online grátis” (2,900) and “app para trocar o rosto” (1,000). The trial is limited to one completed guest swap.
- The guide answers “como colocar meu rosto em outra foto” (1,900) in the first paragraph. Its headings and FAQs cover replacing a face on a phone, keeping the hair and clothing, HEIC conversion and saving the photo. The Paris example opens `?template=paris`. All template URLs share the clean editor canonical.

[Search content tests](../tests/pt-br-search.test.ts) check the actual metadata, rendered H1, subheadings and FAQ schema. Review these assertions when changing the intended queries.

## Account and checkout

The following Brazilian Portuguese pages use `noindex`. Their language links help visitors switch between equivalent tasks without adding account pages to the public sitemap.

| Page | Path |
| --- | --- |
| Google sign-in | `/pt-br/entrar` |
| Plans | `/pt-br/planos` |
| Overview | `/pt-br/painel` |
| Creations | `/pt-br/painel/criacoes` |
| Plan and credits | `/pt-br/painel/creditos` |
| Settings | `/pt-br/painel/configuracoes` |
| Paddle checkout | `/pt-br/pagamento` |

New Whop and Paddle purchases initiated in Portuguese return to the Portuguese billing page. A reused Whop checkout keeps the return destination set when it was created. Confirmation still depends on the server’s transaction status. Prices use Brazilian formatting with the provider’s original currency and renewal periods. Legal policies are in English. Hosted payment and account portal screens can use the provider’s language settings.

## Adding a language

1. Research local queries and choose a distinct task for each page. Check that the photos, steps, file limits, offer and consent copy match the current product.
2. Register the language and its paths in [localization.ts](../src/lib/localization.ts). Add the matching route folders under `src/app` with a root layout that calls `publicMetadata` and `PublicLayout`. This sets the server-rendered HTML language while leaving existing English and CMS routes intact.
3. Add interface copy for navigation, the editor, account states, errors, login and plans. Check the entire interaction through a downloaded result. Keep untranslated destinations clearly marked.
4. Supply original page titles, descriptions, image text, examples and structured data. Use `pageMetadata` for canonicals and reciprocal language links, including the English `x-default`. Only put equivalent, indexable pages in `translatedPages`. The public sitemap reads this list. Check the English guide is published in Payload and uses its own canonical.
5. Run `npm run typecheck`, `npm test` and `npm run build`. Keep `APP_ENV` and `APP_URL` consistent at build time and runtime. Preview environments should retain `noindex` and an empty sitemap.

## Release checks

- Inspect the rendered editor and guide in each language. Confirm HTTP 200, the correct HTML language, self-canonical, reciprocal alternate URLs and working visible language links. Check the sitemap includes each public URL once and omits the Portuguese utility and template URLs.
- In Search Console, inspect all three public Portuguese URLs after deployment. Confirm the selected canonicals and indexing status, then track Brazil impressions, clicks, CTR and position separately by page and query. Check which landing page wins each query before creating additional content for related phrases.
