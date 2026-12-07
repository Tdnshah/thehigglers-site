# Services hub: page brief

Slug: `services`. Path: `/services` (top hub, no parent). Content: `docs/gtm/pages/services.json`. Replaces the live `/services` page ("Six ways we work with teams", flat links).

## Role

Navigational hub, not a sales page. It routes each visitor to the right practice, explains how every engagement runs, and gives a neutral "not sure" path. Each practice keeps its own audience, messaging and conversion path on its own page.

## Audience

- CTOs and technical directors comparing partners across more than one platform need.
- Product owners and digital leads who know the problem but not the service name.
- Agencies looking for white-label capacity (routed to `/services/cms/drupal/white-label`).
- Returning visitors and referrals using the hub as a directory.

## Problem it solves

The live hub lists six flat pages and omits commerce, data and hosting. The homepage promises six categories that 404 or point to `/contact-us`. Visitors cannot see the full offer or how to start.

## Structure

1. `service_hero` (`editorial`, `brand`, optional `art:services-hero`).
2. `service_directory` `source=children`, `variant=feature`: the six category pages (CMS, Commerce, AI, DevOps, Data and analytics, Hosting). Card text comes from each child's `summary`. Self-maintaining.
3. `service_directory` `source=custom`, `variant=link-row`: all 18 service and platform pages, tagged by category. Manual list, because `children` does not reach grandchildren. If the engineer adds a "descendants" source later, switch to it and delete the items.
4. `process_steps` (columns): four steps common to every practice.
5. `engagement_models`: review, project, dedicated engineers (links to white-label), support and hosting (links to hosting).
6. `proof_points`: founder's drupal.org record and this site as a capability example. Nothing else is verified; no client claims.
7. `faq_section`: 8 cross-practice questions.
8. `cta_band` (`call`) to `/contact-us?service=other`.

## Differentiation (verified facts only)

- Platform-neutral recommendations; fixed-scope first steps; client owns code and accounts (stated on existing service pages, owner-approved).
- Founder: 11+ years on drupal.org, 7 maintained projects, organised Drupal 10 Global Porting Day (Nov 2022). Source: `POSITIONING.md`, from https://www.drupal.org/u/tdnshah. drupal.org blocked an automated recheck on 7 December 2026: **recheck by hand before publishing**.
- Based in India, working with clients globally. No other offices claimed.

## Search intent and keywords

- Hub, brand-supporting; not a primary ranking target (see `KEYWORD_MAP.md`, "Hubs").
- Primary: open-source engineering services. Secondary: open source development company, drupal and payload cms services. Category terms belong to category hubs; leaf terms belong to leaf pages.
- SEO title (60): "Open-Source Engineering Services: CMS, Commerce, AI and Data". Description (149 characters).
- Schema: `BreadcrumbList` (Home / Services), `FAQPage`. No `Service` schema on hubs.

## Conversion

- Primary: `/contact-us?service=other` (hero, FAQ, CTA band).
- Secondary: deeper navigation into practice pages (measured with `cta_click` on directory links).

## Dependencies

- `service_directory` block (new, implementation agent). Until it exists, the page cannot render sections 2 and 3.
- Child pages need `parent` and `summary` set, or cards fall back to SEO descriptions.
- Hosting prices are set by the owner in the CMS; the FAQ only says they are listed there.
