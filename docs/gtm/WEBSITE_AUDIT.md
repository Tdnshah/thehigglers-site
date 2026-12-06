# Website audit: thehigglers.com (crawled 6 December 2026)

Method: `curl` crawl of every URL in `sitemap.xml` plus `/contact`, `/posts`, `robots.txt`, RSS and `store.thehigglers.com`; every internal and external link checked; HTML parsed for titles, descriptions, canonicals, OG, headings, alt text and JSON-LD. Code read where a page is hardcoded. What was live is reported as live; fixes staged on `feature/service-pages-gtm` but not deployed are marked **(staged)**.

**Not measured:** Core Web Vitals. The public PageSpeed Insights API returned HTTP 429 (shared keyless quota exhausted) and a local Lighthouse run was not permitted in this session. Run PSI manually for `/` and `/posts/drupal-10-end-of-life-what-to-do` (mobile and desktop) and add a free API key for the weekly report. Mobile rendering was not tested visually; viewport meta is present.

## 1. Summary

The writing is the strongest asset: four practical Drupal posts (EOL, 10 to 11 checklist, 7 to 11, SA-CONTRIB) with sources and commands. The commercial layer is the weakest: `/services` is empty, 8 homepage links 404, the Work page and testimonials are demo content, nobody is named, and the site promotes practices (commerce, data, hosting) we have not confirmed delivering. Technical SEO has a handful of sitewide template faults that are cheap to fix.

## 2. What we communicate well
- Open-source, architecture-first stance; "maintainability from day one"; support after launch.
- Practical, sourced Drupal content with commands, decision trees and dated facts.
- Honest editorial tone ("We have not run Inkling 2", "untested example stacks").
- Clear contact path with a form; consent banner with analytics off by default.

## 3. Missing, inaccurate, generic, weak or misleading

| # | Issue | Where | Type | Severity |
|---|---|---|---|---|
| 1 | **Work page is hardcoded demo content** presented as "Case studies from platforms we've built": 5 unnamed projects (incl. Vendure, Horilla) with one reused stock image. Code comment says "Demo content" | `src/pages/work.astro` | Misleading | Critical |
| 2 | **Testimonials are placeholders in code** ("Replace this with a real client quote", "Client name"); live home shows one quote: "The Higglers Company is a professional company" | `src/pages/index.astro` L103-117; home | Misleading / weak | Critical |
| 3 | `/services` renders only an H1 "Services" (empty grid) and is in the sitemap | CMS | Broken | Critical |
| 4 | 8 homepage "Explore" / "Learn more" links 404: `/services/cms`, `/services/cms/drupal`, `/services/cms/payload`, `/services/commerce`, `/services/ai-software`, `/services/cloud-devops`, `/services/data-analytics`, `/services/webhosting`; "Read more feedback" → `/testimonials` (404) | Home (CMS blocks) | Broken | Critical |
| 5 | Home lists **Commerce (Vendure, Medusa, Odoo, Magento), Data & Analytics (Superset), Web hosting/VPS** as practices. Confirmed delivery is Drupal, Payload, DevOps, AI. Typo "Vedure, Medusajs" | Home | Inaccurate risk | High |
| 6 | "Global technology consultancy... for enterprise, government, and education clients" with no named people, location, team size or examples | Home, About | Unsupported claim | High |
| 7 | Nobody is named anywhere. The founder's drupal.org record (11+ years, 7 maintained projects, event organiser) is the best proof we have and is unused | About | Missing proof | High |
| 8 | Two contact pages: `/contact` (code, no canonical) and `/contact-us` (CMS form). Posts link `/contact/`, footer and hero `/contact` | Site | Duplicate | High |
| 9 | Contact form asks for required **phone** and has no service, budget or timeline field; no reassurance (who replies, when) | `/contact-us` | Conversion | High |
| 10 | Entity name inconsistent: site uses "The Higglers Company", `BRAND.md` says "The Higglers". Store says "The Higglers Store" | Settings | Brand / entity | Medium |
| 11 | Homepage marketplace block sits mid-page in a B2B consulting story | Home | Dilution | Medium (keep, move lower) |
| 12 | Home H1 text reads "Serious engineering.Business outcomes." to crawlers and screen readers (no space between the two line spans; visually fine) | `Hero.astro` | Code | Low |
| 13 | No offer below "Start a conversation": no audit, checklist, newsletter | Site | Missing lead path | High |
| 14 | Posts have no author byline, no Article schema, `og:type` is `website` | Post template | E-E-A-T | Medium |
| 15 | About has two H1s ("About" plus block H1) | `/about` | Headings | Low |

## 4. Service inventory (as published vs what we can stand behind)

| Published on home | Destination | Keep? |
|---|---|---|
| CMS & Digital Experience (Drupal, Payload, Headless) | 404 | Yes → `/drupal-development`, `/payload-cms-development` |
| Commerce & Business Platforms (Vendure, Medusa, Odoo) | 404 | Remove from primary nav until delivery is confirmed; keep as a line under custom software if true |
| AI & Custom Software (agents, APIs, RAG) | 404 | Yes → `/ai-engineering` |
| Cloud & DevOps | 404 | Yes → `/devops-cloud-engineering` |
| Data & Analytics (Superset) | 404 | Remove until confirmed |
| Web Hosting & Cloud VPS | 404 | Remove as a service; mention managed hosting only inside support if offered |
| Drupal CMS Development, Open-source Commerce, Payload CMS Development (expertise cards) | 404 | Map to service pages; drop commerce card |
| Missing entirely | | Drupal migration/upgrade, Drupal support and maintenance (the two highest-intent services) |

## 5. Page actions

| URL | Action | Owner |
|---|---|---|
| `/` | Rewrite: hero on Drupal lifecycle plus "right CMS for the job"; fix links; remove unconfirmed practices; real or no testimonials; move marketplace block lower | CMS content + code (testimonials) |
| `/services` | Rebuild as hub (draft waiting in production) linking the 6 service pages | CMS |
| 6 service pages | Expand (new) per `BLOCK_CONTRACT.md` | CMS + code |
| `/work` | Replace with CMS-driven "capability examples" clearly badged, or hide from nav and `noindex` until 2 real cases exist | Code |
| `/about` | Expand: named founder, drupal.org link, how we work, where we are, single H1 | CMS |
| `/contact` vs `/contact-us` | Consolidate: keep `/contact-us` (form, in sitemap), 301 `/contact` → `/contact-us`, update links | Code + CMS |
| `/marketplace` | Keep; it supports the store. Add a link back to the consulting site and keep it out of main consulting nav | CMS |
| `/posts/laravel-rust-vs-loco`, `/posts/can-inkling-2-power-a-software-factory` | Keep live, do not promote; see `CONTENT_CLUSTERS.md` | CMS |
| `/posts/book-review-...` | Keep; thin (534 words) and off-cluster; refresh or fold into a DevOps reading list later | CMS |

## 6. Titles and descriptions (live)

Every page outputs **two identical `meta description` tags and two identical canonical tags** (Base.astro and `EmDashHead` both emit them). Root cause: `src/layouts/Base.astro` lines 73-74 duplicate what `EmDashHead` renders. Fix once in the layout (code).

| URL | Title (chars) | Description (chars) | Canonical | og:image |
|---|---|---|---|---|
| `/` | "The Higglers Company" (20) | 2 different: "Technological Solution Delivered" (32) + 181 | none | none |
| `/about` | "About Us \| The Higglers Company \| The Higglers Company" (54) | 166 | yes | none |
| `/services` | "Enterprise Software & Cloud Infrastructure Services \| ... \| The Higglers Company" (97) | 165 | yes | none |
| `/work` | "Work [em dash] The Higglers Company" (27) | "Case studies and project work." (30) | none | none |
| `/contact-us` | "Contact Us \| ... \| The Higglers Company" (56) | 144 | yes | none |
| `/contact` | "Contact [em dash] The Higglers Company" (30) | 36 | none | none |
| `/posts` | "Posts [em dash] The Higglers Company" (28) | 46 | none | none |
| `/marketplace` | 74 | 161 | yes | yes |
| D10 EOL post | 79 | 127 | yes | **none** |
| D10 to 11 checklist | 76 | 150 | yes | **none** |
| D7 to 11 post | 76 | 153 | yes | **none** |
| SA-CONTRIB-2026-346 | 82 | 142 | yes | yes |
| Drupal CMS vs Payload | 79 | **238** (intro paragraph) | yes | yes |
| When headless makes sense | 59 | **299** (intro paragraph) | yes | yes |
| Laravel Rust vs Loco | 67 | 146 | yes | yes |
| Software factory (3 posts) | 62 to 79 | 140 to 151 | yes | yes |
| Kubernetes Bible review | 80 | 165 | yes | yes |

Findings: doubled site name and missing home canonical **(staged fix)**; titles over ~60 chars truncate in Google (most posts, fine if the front half carries the keyword); 2 descriptions are the article intro and too long; the three highest-value Drupal posts have no featured image, so they share as `summary` cards with no image; `/work`, `/contact`, `/posts` and tag pages have no canonical.

## 7. Headings
One H1 per page except `/about` (2). Post H2 structures are clean and question-led. Every page ends with an H2 "Let's build something worth remembering." (footer CTA): fine, but it should be a `<p>` or visually styled heading to keep outlines clean (low).

## 8. Images
- Content images render with empty `alt` across the site: 6 on home, all 5 Work images, post featured images, footer thumbnails. Decorative thumbnails can stay empty; content and featured images need alt text in the media library (CMS).
- Home serves three full-size PNGs: 3.5 MB, 1.7 MB, 0.96 MB, with no `srcset`. Images are lazy-loaded with width/height (good for CLS) but weight is a likely LCP/data cost on mobile. Convert to WebP/AVIF at display size or enable responsive variants (code + CMS).

## 9. Links, redirects, duplicates
- Internal: 9 broken (section 3, #4). Unknown URLs, tags and categories return **302 → `/404`** instead of a 404 status (soft 404 risk; code).
- External: 110 checked, 109 return 200; 1 returns 403 to bots (cryptobriefing.com, fine for users).
- Redirect chain: `http://www.thehigglers.com/` → 302 → `https://www.thehigglers.com/` (200 today). After the staged middleware: 302 then 301, two hops. Fix in Apache: one 301 from any `http`/`www` variant straight to `https://thehigglers.com` (server).
- Duplicates: `www` host served 200 **(staged 301)**; trailing-slash variants (`/about/`) return 200 with the correct canonical (acceptable; prefer a 301 to no-slash in Apache).
- `/feed.xml` → `/404`: add a 301 to `/rss.xml` (low).

## 10. Sitemap, robots, RSS, schema
- `robots.txt` fine (allows all, blocks `/_emdash/`, declares sitemap).
- Sitemap index with posts and pages; includes `/services` (empty) and `/work` (demo): remove or fix those before resubmitting. No tag/category pages (good).
- RSS valid, 11 items, images added in last release; tag feed exists for Planet Drupal.
- JSON-LD live: `WebSite` only. Organization, Service, FAQ, Breadcrumb **(staged)**. Add `Article` with author and dates on posts (code).

## 11. store.thehigglers.com
Facts: Apache, separate Astro app; `/` 200 titled "Home | The Higglers Store" with "No products yet"; `/shops`, `/catalogue`, `/contact` 200; **no `robots.txt` (404), no sitemap (404), no canonical, no OG tags**; `http://` serves 200 (no HTTPS redirect); `www.store.thehigglers.com` also serves 200 (duplicate host).
Recommendation (do not disrupt the marketplace): keep it live and indexable, but add `robots.txt`, a sitemap, self-referencing canonicals and OG tags; 301 `http` and `www.store` to `https://store.`; verify it as its own GSC property so its queries do not muddy the consulting site's reports. Until there are products, empty catalogue pages add little; the owner may choose `noindex` on empty listing pages only. Keep cross-links between `/marketplace` and the store.

## 12. Prioritised fix list

| P | Fix | Owner | Effort |
|---|---|---|---|
| 1 | Deploy staged fixes (www 301, home canonical/description, titles, JSON-LD) | code | done, needs PR |
| 2 | Publish `/services` hub and the 6 service pages; repoint all 8 homepage links | CMS + code | 2 to 4 days (estimate) |
| 3 | Remove demo testimonials; replace Work page with labelled capability examples or hide + `noindex` | code | 0.5 day |
| 4 | Remove duplicate description/canonical tags in `Base.astro` | code | 1 hour |
| 5 | Apache: single 301 for `http`/`www` to `https://thehigglers.com`; same for store | server | 1 hour |
| 6 | Real 404 status for unknown URLs, tags, categories | code | 1 to 2 hours |
| 7 | Consolidate `/contact` → `/contact-us` (301), update links; add service/budget/timeline fields, make phone optional | code + CMS | 0.5 day |
| 8 | Featured images (and OG) for the 3 Drupal posts; shorten 2 long descriptions | CMS | 1 hour |
| 9 | Home copy: remove unconfirmed practices, move marketplace lower; add a space between hero line spans | CMS + code | 2 hours |
| 10 | About: named founder, drupal.org link, single H1 | CMS | 2 hours |
| 11 | Article schema, author byline, `og:type=article` on posts | code | 0.5 day |
| 12 | Alt text in media library; compress the 3 large home PNGs | CMS | 1 hour |
| 13 | GSC: submit sitemap after fixes; add Bing; separate property for store; check `ads_conversion_Contact_Us_1` firing 14 times per form start | GSC / analytics | 1 hour |
| 14 | Run PSI for `/` and one post; record baseline CWV | GSC / code | 15 min |
| 15 | Store: robots, sitemap, canonicals, HTTPS and host redirects | code (store) + server | 0.5 day |
