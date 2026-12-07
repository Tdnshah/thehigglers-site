# Site structure (v1, 7 December 2026)

Owner: strategist. Companion to `SERVICES_ARCHITECTURE.md` (paths and slugs come from there; if the two disagree, the architecture file wins and this file must be corrected). Live site read on 7 December 2026.

**Note on "nothing is published yet":** the six existing service pages are live today (HTTP 200) at their flat paths and are listed in `https://thehigglers.com/sitemap-pages.xml`. The 301s below therefore matter from day one, and the sitemap must switch to nested paths in the same deploy.

## 1. Sitemap

```
/                                   Home
/services                           Services (top hub)
  /services/cms                     CMS (category hub)
    /services/cms/drupal            Drupal (platform hub)
      /services/cms/drupal/development
      /services/cms/drupal/migration
      /services/cms/drupal/support
      /services/cms/drupal/white-label
    /services/cms/payload           Payload CMS
  /services/commerce                Commerce (category hub)
    /services/commerce/vendure
    /services/commerce/medusa
    /services/commerce/magento
  /services/ai                      AI engineering (category-level service page, no children yet)
  /services/devops                  DevOps and cloud (category-level service page, no children yet)
  /services/data-analytics          Data and analytics (category hub)
    /services/data-analytics/apache-superset
    /services/data-analytics/metabase
    /services/data-analytics/power-bi
    /services/data-analytics/looker
    /services/data-analytics/tableau
  /services/hosting                 Hosting (category hub with plans)
    /services/hosting/managed
/posts                              Insights (blog), /posts/<slug>
/about
/contact-us                         Enquiry form (accepts ?service=)
/marketplace                        The Higglers Store intro (links to store.thehigglers.com)
/privacy
/work                               Demo content today; see section 8
/category/<slug>, /tag/<slug>       Archives (tag/drupal-planet feeds Planet Drupal)
/resources/<id>.pdf                 Gated lead magnets
```

Totals: 1 top hub, 4 category hubs (CMS, Commerce, Data, Hosting), 1 platform hub (Drupal), 16 service pages including AI and DevOps. 22 pages under `/services`.

## 2. Menus (EmDash seed format)

Rules: labels short (one to three words); category labels match breadcrumb labels; use `custom` items with root-relative URLs rather than `page` refs, because `page` refs resolve through the collection `urlPattern` and would return flat paths unless the engineer's routing changes that. Three levels deep (Services > category > service). Drupal's children are listed flat under CMS so the menu never needs a fourth level. "All services" is repeated as the last child because on touch devices the "Services" parent opens the panel instead of navigating.

Proposed header: **Services** (grouped panel), **Insights**, **About**, plus the existing `header-cta` button "Get in touch". Removed from the header: Home (the logo links home), Work (demo content), Contact (duplicate of the button), Shop (moved to the footer as Marketplace; **owner decision**, the live header shows Shop).

Footer: a new `footer-services` menu (categories plus the two most-searched leaves) and an updated `footer-pages`. The engineer decides how the footer renders them; nothing here needs new code if the footer already renders menus by name.

```json
{
 "menus": [
  {
   "name": "primary",
   "label": "Primary Navigation",
   "items": [
    {
     "type": "custom",
     "label": "Services",
     "url": "/services",
     "children": [
      {
       "type": "custom",
       "label": "CMS",
       "url": "/services/cms",
       "children": [
        {
         "type": "custom",
         "label": "Drupal",
         "url": "/services/cms/drupal"
        },
        {
         "type": "custom",
         "label": "Drupal development",
         "url": "/services/cms/drupal/development"
        },
        {
         "type": "custom",
         "label": "Drupal migration",
         "url": "/services/cms/drupal/migration"
        },
        {
         "type": "custom",
         "label": "Drupal support",
         "url": "/services/cms/drupal/support"
        },
        {
         "type": "custom",
         "label": "White-label Drupal",
         "url": "/services/cms/drupal/white-label"
        },
        {
         "type": "custom",
         "label": "Payload CMS",
         "url": "/services/cms/payload"
        }
       ]
      },
      {
       "type": "custom",
       "label": "Commerce",
       "url": "/services/commerce",
       "children": [
        {
         "type": "custom",
         "label": "Vendure",
         "url": "/services/commerce/vendure"
        },
        {
         "type": "custom",
         "label": "Medusa",
         "url": "/services/commerce/medusa"
        },
        {
         "type": "custom",
         "label": "Magento",
         "url": "/services/commerce/magento"
        }
       ]
      },
      {
       "type": "custom",
       "label": "AI engineering",
       "url": "/services/ai"
      },
      {
       "type": "custom",
       "label": "DevOps and cloud",
       "url": "/services/devops"
      },
      {
       "type": "custom",
       "label": "Data and analytics",
       "url": "/services/data-analytics",
       "children": [
        {
         "type": "custom",
         "label": "Apache Superset",
         "url": "/services/data-analytics/apache-superset"
        },
        {
         "type": "custom",
         "label": "Metabase",
         "url": "/services/data-analytics/metabase"
        },
        {
         "type": "custom",
         "label": "Power BI",
         "url": "/services/data-analytics/power-bi"
        },
        {
         "type": "custom",
         "label": "Looker",
         "url": "/services/data-analytics/looker"
        },
        {
         "type": "custom",
         "label": "Tableau",
         "url": "/services/data-analytics/tableau"
        }
       ]
      },
      {
       "type": "custom",
       "label": "Hosting",
       "url": "/services/hosting",
       "children": [
        {
         "type": "custom",
         "label": "Hosting plans",
         "url": "/services/hosting"
        },
        {
         "type": "custom",
         "label": "Managed hosting",
         "url": "/services/hosting/managed"
        }
       ]
      },
      {
       "type": "custom",
       "label": "All services",
       "url": "/services"
      }
     ]
    },
    {
     "type": "custom",
     "label": "Insights",
     "url": "/posts"
    },
    {
     "type": "custom",
     "label": "About",
     "url": "/about"
    }
   ]
  },
  {
   "name": "header-cta",
   "label": "Header: buttons",
   "items": [
    {
     "type": "custom",
     "label": "Get in touch",
     "url": "/contact-us"
    }
   ]
  },
  {
   "name": "footer-services",
   "label": "Footer: Services",
   "items": [
    {
     "type": "custom",
     "label": "CMS",
     "url": "/services/cms"
    },
    {
     "type": "custom",
     "label": "Drupal",
     "url": "/services/cms/drupal"
    },
    {
     "type": "custom",
     "label": "White-label Drupal",
     "url": "/services/cms/drupal/white-label"
    },
    {
     "type": "custom",
     "label": "Payload CMS",
     "url": "/services/cms/payload"
    },
    {
     "type": "custom",
     "label": "Commerce",
     "url": "/services/commerce"
    },
    {
     "type": "custom",
     "label": "AI engineering",
     "url": "/services/ai"
    },
    {
     "type": "custom",
     "label": "DevOps and cloud",
     "url": "/services/devops"
    },
    {
     "type": "custom",
     "label": "Data and analytics",
     "url": "/services/data-analytics"
    },
    {
     "type": "custom",
     "label": "Hosting",
     "url": "/services/hosting"
    }
   ]
  },
  {
   "name": "footer-pages",
   "label": "Footer: Pages",
   "items": [
    {
     "type": "custom",
     "label": "Services",
     "url": "/services"
    },
    {
     "type": "custom",
     "label": "Insights",
     "url": "/posts"
    },
    {
     "type": "custom",
     "label": "About",
     "url": "/about"
    },
    {
     "type": "custom",
     "label": "Contact",
     "url": "/contact-us"
    },
    {
     "type": "custom",
     "label": "Marketplace",
     "url": "/marketplace"
    },
    {
     "type": "custom",
     "label": "Privacy",
     "url": "/privacy"
    }
   ]
  }
 ]
}
```

## 3. Redirect map (24 rules, all 301)

All local paths, seedable in both seed files (`redirects` array) and creatable in production under Admin > Redirects. If the engineer's routing already 301s any `/<slug>` of a nested page to its nested path generically, rules 7 to 21 are redundant but harmless; keep rules 1 to 6 and 22 to 24 regardless.

Seed shape per rule: `{ "source": "/drupal-migration", "destination": "/services/cms/drupal/migration", "type": 301, "enabled": true, "groupName": "Services hierarchy" }`.

| # | Old path | New path | Why |
|---|---|---|---|
| 1 | `/drupal-development` | `/services/cms/drupal/development` | Existing page, live at flat path today |
| 2 | `/drupal-migration` | `/services/cms/drupal/migration` | Existing page, live at flat path today |
| 3 | `/drupal-support-maintenance` | `/services/cms/drupal/support` | Existing page, live at flat path today |
| 4 | `/payload-cms-development` | `/services/cms/payload` | Existing page, live at flat path today |
| 5 | `/ai-engineering` | `/services/ai` | Existing page, live at flat path today |
| 6 | `/devops-cloud-engineering` | `/services/devops` | Existing page, live at flat path today |
| 7 | `/services-cms` | `/services/cms` | New page slug would also resolve at /<slug> |
| 8 | `/services-drupal` | `/services/cms/drupal` | New page slug would also resolve at /<slug> |
| 9 | `/drupal-white-label` | `/services/cms/drupal/white-label` | New page slug would also resolve at /<slug> |
| 10 | `/services-commerce` | `/services/commerce` | New page slug would also resolve at /<slug> |
| 11 | `/commerce-vendure` | `/services/commerce/vendure` | New page slug would also resolve at /<slug> |
| 12 | `/commerce-medusa` | `/services/commerce/medusa` | New page slug would also resolve at /<slug> |
| 13 | `/commerce-magento` | `/services/commerce/magento` | New page slug would also resolve at /<slug> |
| 14 | `/services-data-analytics` | `/services/data-analytics` | New page slug would also resolve at /<slug> |
| 15 | `/data-apache-superset` | `/services/data-analytics/apache-superset` | New page slug would also resolve at /<slug> |
| 16 | `/data-metabase` | `/services/data-analytics/metabase` | New page slug would also resolve at /<slug> |
| 17 | `/data-power-bi` | `/services/data-analytics/power-bi` | New page slug would also resolve at /<slug> |
| 18 | `/data-looker` | `/services/data-analytics/looker` | New page slug would also resolve at /<slug> |
| 19 | `/data-tableau` | `/services/data-analytics/tableau` | New page slug would also resolve at /<slug> |
| 20 | `/services-hosting` | `/services/hosting` | New page slug would also resolve at /<slug> |
| 21 | `/hosting-managed` | `/services/hosting/managed` | New page slug would also resolve at /<slug> |
| 22 | `/services/ai-software` | `/services/ai` | Old homepage link (404 today) |
| 23 | `/services/cloud-devops` | `/services/devops` | Old homepage link (404 today) |
| 24 | `/services/webhosting` | `/services/hosting` | Old homepage link (404 today) |

Related rules already recommended in `WEBSITE_AUDIT.md` (not counted above, owned by the audit fix list): `/contact` -> `/contact-us`, `/feed.xml` -> `/rss.xml`, `/testimonials` -> 410 or `/about`.

No redirects needed for `/services/cms`, `/services/cms/drupal`, `/services/cms/payload`, `/services/commerce`, `/services/data-analytics`: the old homepage linked to them (404 today) and they become real pages.

## 4. Breadcrumbs

Pattern: Home / Services / <category> / <platform> / <service>. The current page is the last item, not linked, with `aria-current="page"`. The same labels are used in `BreadcrumbList` JSON-LD `name` and in the menu. Labels are short; the H1 and SEO title carry the full name. If the template derives labels from page titles they will be too long ("Drupal Migration and Upgrade Services"), so the engineer needs a short-label source: a `nav_label` page field, or this table.

| Path | Breadcrumb label |
|---|---|
| `/` | Home |
| `/services` | Services |
| `/services/cms` | CMS |
| `/services/cms/drupal` | Drupal |
| `/services/cms/drupal/development` | Development |
| `/services/cms/drupal/migration` | Migration |
| `/services/cms/drupal/support` | Support |
| `/services/cms/drupal/white-label` | White-label |
| `/services/cms/payload` | Payload CMS |
| `/services/commerce` | Commerce |
| `/services/commerce/vendure` | Vendure |
| `/services/commerce/medusa` | Medusa |
| `/services/commerce/magento` | Magento |
| `/services/ai` | AI engineering |
| `/services/devops` | DevOps and cloud |
| `/services/data-analytics` | Data and analytics |
| `/services/data-analytics/apache-superset` | Apache Superset |
| `/services/data-analytics/metabase` | Metabase |
| `/services/data-analytics/power-bi` | Power BI |
| `/services/data-analytics/looker` | Looker |
| `/services/data-analytics/tableau` | Tableau |
| `/services/hosting` | Hosting |
| `/services/hosting/managed` | Managed hosting |

Example: Home / Services / CMS / Drupal / Migration.

### Card summaries for the two pages the strategist owns

Hub cards use each page's `summary` field (falls back to SEO description). Proposed values, to set in the CMS (not added to the JSON files, whose scope was path and parent only):
- `ai-engineering`: "RAG, AI agents and LLM features built on your data, with evaluation, guardrails and cost control from the start."
- `devops-cloud-engineering`: "CI/CD, infrastructure as code, Kubernetes and observability, so releases are repeatable and costs are clear."

## 5. Related-content matrix

"Related services" from the automatic siblings block covers same-parent links. The cross-category links below need a `service_directory` (`source=custom`) or `card_grid` (`link-row`) in each page's content, owned by that page's content agent. Posts are real slugs from `https://thehigglers.com/sitemap-posts.xml` (7 December 2026). Commerce, data and hosting have no posts yet; their first posts are planned in `CONTENT_CLUSTERS.md`. Siblings on commerce and data pages are presented as separate services, never as comparisons.

| Page | Related services (2 to 4) | Posts to link | Lead magnet |
|---|---|---|---|
| `/services` | Six categories (directory) | none (hub) | none |
| `/services/cms` | `/services/commerce`, `/services/devops`, `/services/hosting/managed` | `when-does-a-headless-cms-make-sense`, `drupal-10-end-of-life-what-to-do` | `drupal-11-upgrade-checklist` |
| `/services/cms/drupal` | `/services/cms/payload`, `/services/devops`, `/services/hosting/managed`, `/services/ai` | `drupal-10-end-of-life-what-to-do`, `drupal-10-to-11-upgrade-checklist`, `sa-contrib-2026-346-openid-connect-upgrade-guide` | `drupal-11-upgrade-checklist` |
| `/services/cms/drupal/development` | migration, support, white-label, `/services/devops` | `drupal-10-end-of-life-what-to-do`, `sa-contrib-2026-346-openid-connect-upgrade-guide` | `drupal-11-upgrade-checklist` |
| `/services/cms/drupal/migration` | support, development, `/services/devops`, `/services/hosting/managed` | `drupal-10-end-of-life-what-to-do`, `drupal-10-to-11-upgrade-checklist`, `drupal-7-to-11-migrate-or-rebuild` | `drupal-11-upgrade-checklist` |
| `/services/cms/drupal/support` | migration, development, `/services/hosting/managed`, `/services/devops` | `sa-contrib-2026-346-openid-connect-upgrade-guide`, `drupal-10-to-11-upgrade-checklist` | `drupal-maintenance-checklist` |
| `/services/cms/drupal/white-label` | development, migration, support | `drupal-10-to-11-upgrade-checklist`, `what-is-a-software-factory` | `white-label-partner-guide` |
| `/services/cms/payload` | `/services/cms/drupal`, `/services/devops`, `/services/hosting/managed`, `/services/ai` | `when-does-a-headless-cms-make-sense`, `drupal-cms-vs-payload-cms-choosing-the-right-foundation` (existing; see section 7) | `payload-implementation-guide` |
| `/services/commerce` | `/services/data-analytics`, `/services/devops`, `/services/hosting/managed` | `when-does-a-headless-cms-make-sense` | `commerce-replatforming-checklist` |
| `/services/commerce/vendure` | medusa, magento (siblings), `/services/devops`, `/services/data-analytics` | `when-does-a-headless-cms-make-sense` | `commerce-replatforming-checklist` |
| `/services/commerce/medusa` | vendure, magento, `/services/cms/payload`, `/services/devops` | `when-does-a-headless-cms-make-sense` | `commerce-replatforming-checklist` |
| `/services/commerce/magento` | vendure, medusa, `/services/hosting/managed`, `/services/devops` | none yet | `commerce-replatforming-checklist` |
| `/services/ai` | `/services/devops`, `/services/cms/drupal`, `/services/data-analytics` | `what-is-a-software-factory`, `open-source-software-factory-tools` | `ai-readiness-assessment` |
| `/services/devops` | `/services/hosting/managed`, `/services/cms/drupal/support`, `/services/ai` | `book-review-is-the-kubernetes-bible-2nd-edition-worth-your-time`, `open-source-software-factory-tools` | `devops-readiness-checklist` |
| `/services/data-analytics` | `/services/ai`, `/services/commerce`, `/services/devops` | none yet | `bi-dashboard-requirements-template` |
| `/services/data-analytics/apache-superset` | metabase (sibling), `/services/devops`, `/services/hosting/managed` | none yet | `bi-dashboard-requirements-template` |
| `/services/data-analytics/metabase` | superset (sibling), `/services/devops`, `/services/hosting/managed` | none yet | `bi-dashboard-requirements-template` |
| `/services/data-analytics/power-bi` | looker, tableau (siblings), `/services/ai` | none yet | `bi-dashboard-requirements-template` |
| `/services/data-analytics/looker` | power-bi, tableau (siblings), `/services/devops` | none yet | `bi-dashboard-requirements-template` |
| `/services/data-analytics/tableau` | power-bi, looker (siblings), `/services/ai` | none yet | `bi-dashboard-requirements-template` |
| `/services/hosting` | `/services/hosting/managed`, `/services/devops`, `/services/cms/drupal/support` | none | none (plans are the conversion) |
| `/services/hosting/managed` | `/services/devops`, `/services/cms/drupal/support`, `/services/commerce/magento` | `book-review-is-the-kubernetes-bible-2nd-edition-worth-your-time` (optional) | none |

Posts not linked from any service page: `laravel-rust-vs-loco` and `can-inkling-2-power-a-software-factory` (off-strategy per `CONTENT_CLUSTERS.md`).

## 6. Internal linking rules for future posts

1. Use nested paths only. Never link to a flat slug (`/drupal-migration`) even though it redirects.
2. Each post links to exactly one primary service page (the leaf that owns the commercial version of the topic) in the first third, and may link its category hub once. Hubs are linked from posts only when the post spans several services in that category.
3. Anchor text describes the service in plain words ("Drupal migration services", "Apache Superset consulting"), varies across posts, and never uses another page's primary keyword (see `KEYWORD_MAP.md`, cannibalisation decisions).
4. One CTA per post: the lead magnet of the linked leaf, or `/contact-us?service=<value>` using the enquiry values in `SERVICES_ARCHITECTURE.md`.
5. Service pages link to at most three posts, as further reading near the end, never above the first CTA.
6. Posts link to two or three related posts in the same cluster; cross-cluster links only when the reader would follow them (for example a Drupal upgrade post to `/services/devops` for CI/CD).
7. No "X vs Y" or tool-comparison posts for commerce, data or hosting (owner decision). Tool posts link only to that tool's page.
8. Do not link to `/work` while it holds demo content.
9. Planet Drupal (`tag/drupal-planet`) only for Drupal posts.
10. When a new service page is added: set its parent and summary, add it to the primary menu, add it to the `/services` custom directory list, add its row to this matrix and its keyword to `KEYWORD_MAP.md`.

## 7. Indexing

Index: every page under `/services`, home, `/about`, `/contact-us`, `/posts` and posts, `/marketplace`, `/privacy`.

Do not index:
- `/work` while it holds demo projects: `noindex` and remove from the sitemap and menus, or replace it with badged capability examples (`WEBSITE_AUDIT.md` #1). **Owner decision.**
- `/resources/*.pdf`: send `X-Robots-Tag: noindex` so search results do not bypass the form. Note that the files are still reachable by direct URL; gating is a soft gate.
- `/category/*` and `/tag/*` archive pages: `noindex, follow` while they hold fewer than about five posts each (thin listings). RSS feeds are unaffected.
- `/404` and any form confirmation or preview routes.
- Any test or prototype page (for example a hero prototype route) must not be deployed; if it is, `noindex`.
- The flat paths are 301s, not pages, so they never appear in the sitemap.

Sitemap: `/sitemap-pages.xml` must list nested paths only, with no `/work` while it is noindexed.

## 8. Open decisions for the owner

1. Header: remove Work and move Shop to the footer?
2. Is general "custom software" still offered? The homepage card was renamed to "AI Engineering" because the linked page sells AI work.
3. Does hosting include object storage as a plan (homepage tag)?
4. Homepage testimonial: keep (confirmed real and approved) or remove.
5. Short-label source for breadcrumbs and menus: new `nav_label` field or hard-coded table.
