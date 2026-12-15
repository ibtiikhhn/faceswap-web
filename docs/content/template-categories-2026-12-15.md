# Template category pages — December 15, 2026

## Pages and intent
| Page | Focus | Gallery |
|---|---|---|
| `/templates/professional-headshots` | professional headshot face swap; business portrait; profile crop | 6 |
| `/templates/travel` | travel photo face swap; put yourself in a travel photo; city/coastal scenes | 9 |
| `/templates/birthday` | birthday face swap; personalized photo greeting; milestone birthdays | 6 |
| `/templates/costumes` | costume face swap; cowboy, royal, pirate and fantasy photos | 6 |

Each page has original introductory copy, scene-specific gallery advice, three workflow steps, three editorial sections, six FAQs, related reading and sibling category links. These are intent assignments, not new search-volume or keyword-difficulty measurements. Existing meme and realism pages retain their own intent.

## Implementation
- Static pages generated from an explicit four-category allowlist. Unknown category paths return 404.
- Unique titles, descriptions and self-canonicals using the site's metadata helper.
- CollectionPage/ItemList, BreadcrumbList and FAQPage structured data. FAQ text comes from the same records as the visible expandable questions; no promise of Google FAQ rich results.
- Local, optimized WebP files and descriptive alt text, native image dimensions, responsive sizes and lazy loading below the hero.
- Every template uses the existing ID allowlist to open the editor. Images are labeled original targets, with links to genuine existing output comparisons only when available.
- Main template hub links all four categories; categories link each other and relevant guides. All four routes are included in the production sitemap.
- Fifteen additional templates bring the registry to 29 images. Category counts include existing templates; the hub retains 14 featured examples plus links to the complete category collections.

## Asset provenance
Source: user-requested `/images/` collection at `https://faceswap-django.onrender.com/images/`. Selected non-premium entries and visually inspected the original photos before writing scene descriptions. Converted to WebP without changing composition. No swap outputs created for these new targets.

- `black-blazer` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/women_headshot_3.jpg — 720 × 900
- `studio-headshot` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/women_headshot_4.jpg — 720 × 900
- `navy-suit` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/men_headshot_3.jpg — 720 × 900
- `office-portrait` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/men_headshot_5.jpg — 720 × 900
- `riverside-travel` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Tourism_1422.jpg — 864 × 1080
- `turquoise-coast` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Tourism_1427.jpg — 864 × 1080
- `london-travel` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Tourism_1428.jpg — 864 × 1080
- `birthday-gift` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Birthday_1364.jpg — 864 × 1080
- `birthday-party-hat` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Birthday_1365.jpg — 864 × 1080
- `birthday-balloons` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Birthday_1366.jpg — 864 × 1080
- `birthday-confetti` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Birthday_1368.jpg — 864 × 1080
- `birthday-25` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Birthday_1372.jpg — 864 × 1080
- `pirate-portrait` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Pirates_1237.jpg — 864 × 1080
- `fantasy-portrait` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Fantasy_1138.jpg — 864 × 1080
- `western-field` — https://pub-a33a3ea608d94de88a1724cbf5a6375d.r2.dev/Cowboy_1258.jpg — 864 × 1080

## Publishing
These category pages are code-backed and go live with the next deployment; no separate CMS publishing is required. The existing troubleshooting article remains CMS draft 9 and is a separate publication step after its supporting assets deploy.

## Validation
- Production build and TypeScript passed; all four category pages prerendered.
- Existing template handoff and image-dimension tests passed across all 29 targets.
- Headless Chrome checked all four pages at 390px and 1440px: HTTP 200, one H1, category canonical path, six matching visible/schema FAQ questions, correct gallery count, functional FAQ expansion, no horizontal overflow.
- Hub links present for all four categories; unknown category returns 404.
- Hero and gallery images decoded and screenshots inspected at both widths.
- Local canonicals use the configured local APP_URL; production continues to use the existing site's configured origin.
- No live face-swap generations were submitted. No deployment or git push performed in this task.
