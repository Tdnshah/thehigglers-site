# Services architecture (v1, 7 December 2026)

Single source of truth for branch `feature/services-hierarchy`. It extends `BLOCK_CONTRACT.md` (still valid for every existing block). Implementation, content, art and strategy work must all use the slugs, paths and fields below. If something here is wrong or missing, say so in your report rather than silently diverging.

## Decisions already made by the owner

- Nested URLs under `/services`, with category hubs and child pages. Old flat URLs 301 to the new ones (nothing is published yet, so no ranking is lost).
- Practices delivered today: Drupal (incl. white-label for agencies), Payload CMS, AI engineering, DevOps and cloud, Commerce (Vendure, Medusa.js, Magento), Data and analytics (Apache Superset, Metabase, Looker / Looker Studio, Tableau, Power BI), Web hosting (self-serve plans AND managed hosting for clients).
- White-label Drupal: offer every model (dedicated developers inside the agency team, fixed-scope project delivery, ongoing support/maintenance on the agency's behalf), under NDA, unbranded, no client contact unless the agency wants it.
- Hosting plans: the owner adds the real plans and prices in the CMS. Content must not invent prices; use clearly bracketed placeholders.
- Each service keeps its own audience, messaging and conversion path. No technology comparisons, no "X vs Y" content.
- Entity name: "The Higglers Company". Based in India, serving clients globally.

## Sitemap

| Path | Page slug (unique, CMS) | Type | Status | Content owner |
|---|---|---|---|---|
| `/services` | `services` | Top hub | exists, rewrite | strategist |
| `/services/cms` | `services-cms` | Category hub | new | cms agent |
| `/services/cms/drupal` | `services-drupal` | Platform hub | new | cms agent |
| `/services/cms/drupal/development` | `drupal-development` | Service | exists (re-path) | cms agent (link review only) |
| `/services/cms/drupal/migration` | `drupal-migration` | Service | exists (re-path) | cms agent (link review only) |
| `/services/cms/drupal/support` | `drupal-support-maintenance` | Service | exists (re-path) | cms agent (link review only) |
| `/services/cms/drupal/white-label` | `drupal-white-label` | Service | new | cms agent |
| `/services/cms/payload` | `payload-cms-development` | Service | exists (re-path) | cms agent (link review only) |
| `/services/commerce` | `services-commerce` | Category hub | new | commerce agent |
| `/services/commerce/vendure` | `commerce-vendure` | Service | new | commerce agent |
| `/services/commerce/medusa` | `commerce-medusa` | Service | new | commerce agent |
| `/services/commerce/magento` | `commerce-magento` | Service | new | commerce agent |
| `/services/ai` | `ai-engineering` | Service | exists (re-path) | strategist (link review only) |
| `/services/devops` | `devops-cloud-engineering` | Service | exists (re-path) | strategist (link review only) |
| `/services/data-analytics` | `services-data-analytics` | Category hub | new | data agent |
| `/services/data-analytics/apache-superset` | `data-apache-superset` | Service | new | data agent |
| `/services/data-analytics/metabase` | `data-metabase` | Service | new | data agent |
| `/services/data-analytics/power-bi` | `data-power-bi` | Service | new | data agent |
| `/services/data-analytics/looker` | `data-looker` | Service | new | data agent |
| `/services/data-analytics/tableau` | `data-tableau` | Service | new | data agent |
| `/services/hosting` | `services-hosting` | Category hub + plans | new | hosting agent |
| `/services/hosting/managed` | `hosting-managed` | Service | new | hosting agent |

Hub pages are short and navigational: a `service_hero` (`minimal` or `editorial`), the child services (via `service_directory`), why us / approach, a short FAQ, a CTA. Leaf service pages are full sales pages like the existing six.

## Page content files

`docs/gtm/pages/<slug>.json` with this top-level shape (same as the existing pages, plus `path` and `parent`):

```json
{
  "title": "Vendure Development Services",
  "path": "/services/commerce/vendure",
  "parent": "services-commerce",
  "seo": { "title": "...", "description": "120 to 155 characters" },
  "layout": [ { "_type": "service_hero", "...": "..." } ]
}
```

- `parent` is the parent page slug (`services` for category hubs; omit only for `services` itself).
- SEO titles do not include the company name (the layout appends it).
- Plus `docs/gtm/pages/<slug>.md`: the page brief (target audience, problem, differentiation, search intent and primary keyword, conversion action, sources).
- All internal links use the new nested paths (e.g. `/services/cms/drupal/migration`, `/contact-us?service=commerce`).
- Images use `"art:<asset-name>"` placeholders (see "Art" below).

## Enquiry `service` values (form preselection)

Existing: `drupal-development`, `drupal-migration`, `drupal-support`, `payload-cms`, `devops-cloud`, `ai-engineering`, `other`.
New: `drupal-white-label`, `commerce`, `data-analytics`, `hosting`.
The implementation agent adds these to `scripts/create-forms.mjs`.

## New and changed blocks (implementation agent builds; content uses exactly these fields)

All section blocks get the shared Appearance fields via `SectionShell`, as in `BLOCK_CONTRACT.md`.

### `pricing_plans` (new)
For hosting plans now, reusable for any priced offer later. Editors add, remove and reorder plans and features freely.
- `eyebrow`, `heading`, `description`
- `note` (string): small print under the grid, e.g. "Prices in USD, billed monthly, excluding taxes."
- `plans` (repeater, max 12):
  - `group` (string, optional): e.g. "Shared hosting", "VPS", "Storage". When plans use more than one group, the block renders accessible tabs (or a segmented control) per group; otherwise no tabs.
  - `name` (string, required), `tagline` (string)
  - `price` (string, e.g. "USD 12"), `period` (string, e.g. "/month"), `price_note` (string, e.g. "billed yearly")
  - `features` (text, one per line): included features and specs (e.g. "2 vCPU", "4 GB RAM", "Daily backups")
  - `excluded` (text, one per line, optional): shown muted with a "not included" marker
  - `badge` (string, e.g. "Most popular"), `featured` (boolean, highlighted card)
  - `cta_label`, `cta_href`, `new_tab` (boolean)
- `layout` select `cards|compact`; `columns` select `2|3|4`.
- Empty state: if no plans, render nothing on the public site.

### `service_directory` (new)
Lists pages from the service hierarchy automatically, so hubs stay correct when editors add a child page.
- `eyebrow`, `heading`, `description`
- `source` select `children|siblings|custom` (children of the current page; siblings of the current page; or manual `items`)
- `items` (repeater, used when `source=custom`): `title`, `description`, `href`, `tags`
- `variant` select `cards|link-row|feature` ; `columns` select `2|3|4`
- `show_descriptions` boolean (default true). Card text comes from each child's `summary` (see below), falling back to its SEO description.

### `service_hero` (amended)
Add accents `commerce`, `data`, `hosting` (each an AA-compliant token in `theme.css`). White-label uses `drupal`.

### Page fields (pages collection, amended)
- `parent` (reference to a page) and whatever the implementation needs to produce the nested path (see "Routing").
- `summary` (text, optional): one or two sentences used on cards in hubs, menus and related links.

## Routing, URLs and SEO (implementation agent decides the mechanism, these are the requirements)

- Every service page renders at its nested path; the flat path 301s to it. The page route does this from the page tree (`src/utils/page-tree.ts`), keeping the query string (UTM tags, `?_preview=` links). Do not add EmDash redirects for page slugs: they run first, drop the query string and break draft previews. The seed files only carry redirects for the three dead legacy paths (`/services/ai-software`, `/services/cloud-devops`, `/services/webhosting`).
- Canonical, sitemap (`/sitemap.xml`), search result URLs, menus and JSON-LD all use the nested path. Check how EmDash builds sitemap and search URLs from the collection `urlPattern` and make them correct; don't leave two URLs live for one page.
- Editors can add a new child service page in the admin without a code change (choose parent, the URL follows).
- Breadcrumbs: visible breadcrumb trail on every service and hub page (Home / Services / CMS / Drupal / Migration) plus `BreadcrumbList` JSON-LD; `Service` JSON-LD on leaf pages.
- Header: the Services nav item opens a grouped menu (categories with their children) that is keyboard-accessible and works on mobile. Prefer EmDash menus (nested items) so editors control it.
- Hubs and leaf pages show "related services" (siblings) near the end without manual upkeep.

## Art (art agent)

Same rules as `ART_BRIEF.md`: original coded artwork, no stock people, no third-party logos or trademarks; communicate the technology through structure, diagrams and interface motifs plus plain text labels. Output to `design/art/out/<name>.webp` with `design/art/src/<name>.html` and entries in `design/art/manifest.json` (with alt text).

| name | size (1x) | used on |
|---|---|---|
| `white-label-hero` | 1200x900 | Drupal white-label hero |
| `white-label-process` | 1600x900 | White-label delivery model diagram |
| `commerce-hero` | 1600x900 | Commerce hub |
| `vendure-hero` | 1200x900 | Vendure page |
| `medusa-hero` | 1200x900 | Medusa page |
| `magento-hero` | 1200x900 | Magento page |
| `commerce-architecture` | 1600x900 | Headless commerce reference architecture (generic, used on leaf pages) |
| `data-hero` | 1600x900 | Data and analytics hub |
| `superset-hero`, `metabase-hero`, `power-bi-hero`, `looker-hero`, `tableau-hero` | 1200x900 | Data tool pages (each visually distinct, no product UI copies or logos) |
| `data-architecture` | 1600x900 | Data pipeline to BI reference architecture |
| `hosting-hero` | 1600x900 | Hosting hub |
| `managed-hosting-hero` | 1200x900 | Managed hosting page |
| `services-hero` | 1600x900 | Services top hub (optional use) |
| `og-commerce`, `og-data`, `og-hosting`, `og-white-label`, `og-services` | 1200x630 | Social previews |
| `resource-commerce`, `resource-data`, `resource-white-label` | 800x1000 | Lead magnet covers |

Accents: commerce = new token (implementation chooses; suggest a warm amber), data = new token (suggest cyan/blue-green distinct from devops teal), hosting = new token (suggest slate/steel blue), white-label = drupal blue.

## Lead magnets (one per new practice)

Markdown in `docs/gtm/resources/<id>.md`, rendered later to `public/resources/<id>.pdf` with `scripts/render-resources.mjs` (the integrator adds the new ids). Ids: `commerce-replatforming-checklist`, `bi-dashboard-requirements-template`, `white-label-partner-guide`. Hosting has no lead magnet (plans are the conversion).

## Non-negotiables for all content

- Never invent clients, case studies, metrics, testimonials, certifications, partnerships or prices. Use `capability_example` for illustrative scenarios; label estimates "(estimate)".
- Verify every factual claim (versions, end-of-life dates, licences, product features) against a primary source and list sources in the page brief. Date-sensitive facts get a "recheck before publishing" note.
- No em dashes. Plain, direct, confident; no superlatives or hype. British or American spelling consistently per the existing pages (they use "optimise"/"organisation" style where present; follow POSITIONING.md).
- The Higglers Company is based in India and works with clients globally; do not claim offices elsewhere.
