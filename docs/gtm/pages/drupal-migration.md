# Drupal migration and upgrades: page brief

Page: `/drupal-migration` (content: `drupal-migration.json`). Facts checked 6 December 2026.

## Audience

- Primary: CTOs, technical directors, digital leads and product owners responsible for a Drupal 7, 8, 9 or 10 site, or for a legacy CMS or custom platform that should move into Drupal.
- Secondary: in-house Drupal developers and site administrators who need a partner for the upgrade, and procurement teams who need a supported-software plan.
- Situations: Drupal 10 end of life (9 December 2026), hosting support cut-offs (Acquia ends Drupal 10 support on 9 December 2026), security or compliance audits, Drupal 7 sites still running after 5 January 2025, and fragmented legacy platforms.

## Problems the page addresses

- Not knowing which path applies: upgrade (10 to 11), staged upgrade (8 or 9 to 10 to 11), rebuild (7 to 11) or migration from a legacy platform.
- Fear of SEO loss and broken inbound links.
- Downtime and long content freezes.
- Undocumented custom modules and contrib modules with no Drupal 11 release.
- Unpredictable cost and timeline.
- Editor disruption (CKEditor 4 to 5, admin theme changes).
- Version-target confusion: 11.3 vs 11.4 vs 11.5 vs Drupal 12.

## Differentiation

- Evidence first: a fixed-scope readiness audit before any project estimate, with Upgrade Status, Rector and dependency analysis explained.
- Honest path selection ("find your path"), including when a rebuild is needed and when it is not.
- Precise, dated version guidance most service pages skip: target 11.4 or later, not 11.3; Drupal 7 migrates into Drupal 11 because Migrate Drupal is removed in 12.0; no skipping majors.
- Named artefacts the client keeps: contrib decision log, content and URL maps, migration code, QA evidence, runbook.
- Labelled estimates, no invented proof. Capability examples are marked as such.
- Calm tone on the EOL date: stated as a fact, no fear framing.

Scope boundaries: new builds belong to `/drupal-development` (one link in related resources); ongoing maintenance belongs to `/drupal-support-maintenance` (one link from the post-launch support model).

## Search intent

- Primary keyword: **drupal migration services** (commercial).
- Secondary keywords:
  1. drupal 10 to 11 upgrade services
  2. drupal 10 end of life
  3. drupal 7 to drupal 11 migration
  4. drupal 11 upgrade checklist
  5. drupal upgrade readiness audit
- Intent mix: commercial investigation with a strong informational layer (dates, path, FAQ). Informational depth lives in the linked posts; the page converts.
- Schema: Service, FAQPage, BreadcrumbList (already handled by `src/utils/json-ld.ts`).

## Conversion action

- Primary: project enquiry for a readiness audit (`form_section`, `form: project-enquiry`, `service: drupal-migration`, all primary CTAs to `#enquiry`).
- Secondary: gated download of the Drupal 11 upgrade checklist (`lead_magnet`, `resource_id: drupal-11-upgrade-checklist`, `resource-request` form).
- Track: `cta_click` labels, `generate_lead` on enquiry, `file_download` plus `generate_lead` on checklist.

## Items to confirm before publishing

- The readiness audit offer is real (fixed scope, about 5 working days) and the two-working-day reply promise holds.
- Duration estimates (upgrade 1 to 6 weeks, rebuild 2 to 5 months) match how the team will quote.
- Drupal 12 release: drupal.org said "week of 7 December 2026" (table: 9 December 2026) on 6 December 2026. Re-check after release and update the proof point and FAQ.
- Drupal 10 extended support: none found on drupal.org as of 6 December 2026. Re-check before publishing.
- The PDF at `/resources/drupal-11-upgrade-checklist.pdf` must exist (source: `docs/gtm/resources/drupal-11-upgrade-checklist.md`).

## Sources (checked 6 December 2026)

- Drupal core release schedule (D10 EOL 9 December 2026, 10.6.x last minor, 11.3.x and 10.6.x security end week of 7 December 2026 UTC, 11.4.x to 21 April 2027, D11 EOL early December 2028, D12 "week of December 7, 2026", D12 EOL early December 2030): https://www.drupal.org/about/core/policies/core-release-cycles/schedule
- PSA-2026-11-02 (8-month minor coverage from 2027; 11.5 and 12.0 supported to August 2027): https://www.drupal.org/psa-2026-11-02
- How to upgrade from Drupal 10 to Drupal 11 (10.3.0 minimum, PHP 8.3, composer commands, removed modules): https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-8-or-later/how-to-upgrade-from-drupal-10-to-drupal-11
- PHP requirements (11.x: PHP 8.3 to 8.5; 12.0: PHP 8.5): https://www.drupal.org/docs/getting-started/system-requirements/php-requirements
- Database requirements (D11: MySQL 8.0, MariaDB 10.6, PostgreSQL 16, SQLite 3.45): https://www.drupal.org/docs/getting-started/system-requirements/database-server-requirements
- Composer requirements (D11: Composer 2.7.0+): https://www.drupal.org/docs/getting-started/system-requirements/composer-requirements
- Deprecated and obsolete extensions (removed in 11.0: Actions UI, Activity Tracker, Book, Forum, Statistics, Tour; Migrate Drupal and Migrate Drupal UI removed in 12.0, not moving to contrib; Claro and Olivero deprecated in 11 for removal in 12): https://www.drupal.org/docs/core-modules-and-themes/deprecated-and-obsolete
- Drupal 7 end of life, 5 January 2025: https://www.drupal.org/about/drupal-7/d7eol
- D7 extended security support (Tag1 Consulting, HeroDevs listed): https://www.drupal.org/about/drupal-7/d7eol/migration-resource-center/d7-extended-security-support
- Acquia Drupal 10 end of life FAQ (support ends 9 December 2026, no compatibility guarantee after, testing limited to 11.x+): https://docs.acquia.com/service-offerings/drupal-10x-end-life-faqs
- Upgrade Status (no skipping majors; Drush commands): https://www.drupal.org/project/upgrade_status
- Drupal Rector: https://www.drupal.org/project/rector and https://github.com/palantirnet/drupal-rector
- Upgrade using Drush (migrate_upgrade, migrate_plus, `--configure-only`): https://www.drupal.org/docs/upgrading-drupal/upgrade-using-drush
- Upgrading from Drupal 6 or 7 (themes not migrated): https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-6-or-7-to-drupal-8-and-newer
- CKEditor 4 removed from core in 10.0.0: https://www.drupal.org/node/3308802
- Our posts (linked, not copied): https://thehigglers.com/posts/drupal-10-end-of-life-what-to-do, https://thehigglers.com/posts/drupal-10-to-11-upgrade-checklist, https://thehigglers.com/posts/drupal-7-to-11-migrate-or-rebuild
- Buyer objections and competitor framing: `docs/gtm/market-research.md`, `docs/gtm/competitor-research.md`.
