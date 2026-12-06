# Drupal development (pillar page): content brief

Slug: `/drupal-development`. Content: `drupal-development.json`. Hero: `split`, accent `drupal`, image `art:drupal-hero`. Architecture image: `art:drupal-architecture`. Written 6 December 2026.

## Target audience
- Primary: CTOs and technical directors, product owners and digital leads, engineering and Drupal leads, project and programme managers at organisations already running Drupal (enterprise, public sector, education, nonprofit, media).
- Secondary: organisations choosing Drupal for a new build; in-house Drupal teams that need senior capacity or a second opinion.

## Customer problems addressed
- Custom code nobody wants to touch; editors working around the system; slow feature delivery.
- Integrations (CRM, SSO, DAM, search) that slow the site or fail silently.
- Performance and cache problems; security and accessibility gaps in custom and contrib code.
- Big decisions without a clear owner: Canvas or Layout Builder, headless or not, multisite or separate sites, hosting.
- Not enough senior Drupal capacity; previous agency gone.
- Six buying scenarios mapped to entry points: upgrade (linked once to `/drupal-migration`), partner, performance/security, capacity, ongoing support (linked to `/drupal-support-maintenance`), architecture consulting.

## What makes the content different
- Verifiable, dated facts instead of claims (proof_points cite drupal.org schedule and dri.es). No logos, metrics, certifications or testimonials.
- Architecture section explains the decisions that make Drupal easy or painful to run (content model, config in code, contrib before custom, cache metadata, isolated integrations, CI).
- Honest positions: we recommend against headless when it is not needed, we do not push rebuilds, Canvas is assessed per site.
- Written estimates with assumptions; durations labelled as estimates.
- Capability examples are labelled `capability_example` and contain no outcome numbers.
- AI tooling mentioned once (FAQ), framed as senior-reviewed, no speed claim.
- Page structure differs from the support page: split hero, proof_points second, audience before scenarios, 14-item capability grid, full-width architecture, columns process, deliverables grid, newsletter rather than a gated asset.

## Search intent
- Primary keyword: **drupal development services** (commercial investigation / transactional).
- Secondary: drupal development company; hire drupal developers; custom drupal module development; drupal 11 development; enterprise drupal development.
- Supporting long tail used naturally: drupal canvas, drupal cms 2.0, headless drupal, drupal commerce development, drupal architecture review.
- Intent type: commercial investigation leading to enquiry. Keyword volumes not measured (no tool available); validate in Search Console or Semrush.

## Conversion action
- Primary: project-enquiry form at `#enquiry` (`service: drupal-development`), CTA "Request a Drupal architecture review".
- Secondary: newsletter signup (The Higglers Engineering Brief), related guides.
- Note: the dev page uses `newsletter_signup` rather than a `lead_magnet`, to avoid duplicating the maintenance checklist (support page) or the upgrade checklist (migration page). Swap for a `lead_magnet` if a development-specific resource is produced.

## Items needing owner confirmation before publishing
- "A senior engineer reads every enquiry" (hero proof_note) and "replies within two working days" (cta_band) are service commitments: confirm or edit.
- Engagement model minimums and durations are estimates (architecture review 2 to 3 weeks; projects 2 to 6 months; dedicated team minimum 3 months).
- Tech stack lists tools we work with; remove any the team has not used.
- Hero secondary CTA links to `#approach`: the `process_steps` block needs that anchor id, or change the link.

## Sources (every fact used)
- Drupal 11 end of life early December 2028; Drupal 12 scheduled week of 7 December 2026 (table says 9 December 2026); 11.4.x security support to 21 April 2027; 11.3.x and 10.6.x security support end week of 7 December 2026; Drupal 10 EOL 9 December 2026: https://www.drupal.org/about/core/policies/core-release-cycles/schedule
- Drupal CMS 2.0 released 28 January 2026, Canvas default page builder, site templates, AI features: https://dri.es/node/6076
- Canvas 1.0 released 4 December 2025; React components without learning Drupal first: https://dri.es/node/5966
- Canvas is the renamed Experience Builder; Drupal CMS 2.0 built on core 11.3; Layout Builder and Paragraphs migration paths not ready at CMS 2.0: https://www.drupal.org/project/drupal_cms_helper/releases/2.0.0 , https://heise.de/-11158394 , https://imagexmedia.com/blog/drupal-canvas-released
- PHP 8.3 and 8.4 supported on Drupal 11.1 to 11.4; PHP 8.5 on 11.3 and 11.4; Drupal 12 requires PHP 8.5: https://www.drupal.org/docs/getting-started/system-requirements/php-requirements
- Drupal 11 database minimums (MariaDB 10.6, MySQL 8.0, PostgreSQL 16, SQLite 3.45): https://www.drupal.org/docs/getting-started/system-requirements/database-server-requirements
- Drupal Commerce 3.x supports Drupal 10.3+ and 11; 3.4.0 released 3 December 2026; deprecations ahead of 4.0: https://www.drupal.org/project/commerce
- JSON:API in core, implements JSON:API spec for entities: https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module
- GraphQL module: 5.x current, 3.x maintenance mode: https://www.drupal.org/project/graphql
- Search API Solr 4.4.0 works with Drupal ^11.3: https://www.drupal.org/project/search_api_solr
- Drupal AI module: provider abstraction, AI Automators, AI Search moved to standalone project, Key module dependency, stable releases covered by security advisories: https://www.drupal.org/project/ai
- Upgrade Status runs locally and does not fix; drupal-rector applies fixes; one major at a time: https://www.drupal.org/project/upgrade_status
- Recipes added to core as experimental in 10.3; applied with Drush 13+ or a core script: https://www.drupal.org/docs/extending-drupal/drupal-recipes , https://www.drupal.org/node/3527502
- Drush 13 for Drupal 11, requires PHP 8.3: https://www.drupal.org/docs/upgrading-drupal/upgrading-drupal/how-to-upgrade-from-drupal-10-to-drupal-11 (and linked issues; confirm against drush.org)
- BigPipe, Dynamic Page Cache, Internal Page Cache behaviour: https://www.drupal.org/docs/8/core/modules/bigpipe/overview , https://www.drupal.org/docs/8/core/modules/dynamic-page-cache , https://www.drupal.org/docs/administering-a-drupal-site/internal-page-cache
- Core targets WCAG 2.2 AA and ATAG 2.0; contrib not covered by the core accessibility gate: https://www.drupal.org/about/features/accessibility , https://www.drupal.org/about/core/policies/core-change-policies/core-gates/accessibility
- Security advisory coverage applies to stable releases of opted-in projects: https://www.drupal.org/drupal-security-team/security-advisory-process-and-permissions-policy
- Platform.sh renamed Upsun (announced 23 September 2025): https://upsun.com/blog/platform-sh-is-now-upsun-note-from-our-ceo/
- Buyer questions (lead developer, who does the work, handover access, contract terms): https://swsblog.stanford.edu/blog/tips-selecting-drupal-vendor.html , https://www.lullabot.com/articles/getting-most-out-drupal-support-partnership
- Competitor patterns and whitespace: `docs/gtm/competitor-research.md`; keyword plan: `docs/gtm/market-research.md`.
- Company facts: owner brief (India-based, global clients, delivered Drupal experience); https://thehigglers.com/about
