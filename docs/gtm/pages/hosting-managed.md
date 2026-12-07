# Managed hosting: content brief

Slug: `hosting-managed`. Path: `/services/hosting/managed`. Parent: `services-hosting`. Content: `hosting-managed.json`. Hero: `split`, accent `hosting`, image `art:managed-hosting-hero`. Social preview: `art:og-hosting`. Enquiry `service: hosting`. Written 7 December 2026. Research: `docs/gtm/research/hosting.md`.

## Target audience
- Product owners whose developers are pulled into server work.
- Agencies that build client sites (Drupal, Next.js, PHP) and do not want to run servers or carry on-call.
- IT managers who need evidence: patch logs, restore tests, access reviews, incident reports.
- Engineering leads with application skills and thin operations cover.

## Problems addressed
Patches deferred; outages found by users; untested backups; outgrown shared hosting; server knowledge held by one person. Plus buyer worries answered in the FAQ: cost, downtime during migration, 24/7 cover, application vs hosting scope, data location, lock-in, white-label.

## What makes it different
- An explicit scope (included / optional / excluded) in a `rich_text` block, because the hosting-vs-application boundary is where disputes start and competitors are often vague about it.
- Restore-tested backups, a written incident process and a runbook the client keeps.
- Works on our infrastructure or in the client's own cloud account.
- Pairs with Drupal support for one team across servers and application.
- India-specific facts used carefully: 180-day log retention per CERT-In directions (marked [confirm]); data location stated per proposal; no "DPDP compliant" claim.

## Structure
`service_hero` (split) > `problem_solution` > `audience_section` > `card_grid` what we manage > `rich_text` scope > `process_steps` onboarding and migration (timeline, estimates) > `card_grid` monitoring, security, backups > `card_grid` numbered incident response > `card_grid` service levels (bracketed) > `engagement_models` > `tech_stack` > `case_studies` (capability examples only) > `faq_section` > `card_grid` related (link-row) > `cta_band` > `form_section` (`service: hosting`).

## Search intent
- Primary keyword: **managed hosting for drupal** (commercial). SERP sample: Acquia, InMotion, drupal.org hosting directory.
- Secondary: managed vps hosting; managed cloud hosting for agencies; managed hosting for node.js / next.js applications; website migration to a new host.
- Volumes not measured; validate in Search Console or Semrush.

## Conversion action
- Primary: `project-enquiry` at `#enquiry` with `service: hosting`, CTA "Get a managed hosting proposal".
- Secondary: "Plan a migration" (fixed-scope entry offer); link back to self-serve plans.

## Owner decisions before publishing (every bracketed value)
- Service levels card: response targets per severity (minutes/hours), whether Severity 1 is 24/7, availability target and whether it is an SLO or an SLA with credits, plus a link to SLA terms. If not decided, remove the figures and keep "agreed per plan".
- Monitoring: check locations and interval; support hours and time zone.
- Backups: frequency, retention days, storage location, restore test cadence.
- Hosting location: our infrastructure location and provider, or client cloud only.
- Hero highlights "24/7 monitoring [confirm]" and "Migration included [confirm]".
- Migration: included or quoted. Email hosting: excluded or add-on.
- Minimum terms on engagement models; whether out-of-hours on-call is offered.
- Agency/white-label terms (unbranded reports, client contact model).
- Data processing agreement availability; separate backup location.
- 180-day log retention statement: confirm with counsel and operations.
- Optional: a starting monthly price in the cost FAQ.
- Durations in `process_steps` and "1 to 2 weeks" for migration are estimates; confirm.

## Implementation notes
- Related links use nested paths: `/services/devops`, `/services/cms/drupal/support`, `/services/hosting`. If the layout already renders sibling "related services" automatically, drop the manual related `card_grid` to avoid duplication.
- The scope list is a `rich_text` block with h3 headings; a three-column table component would read better if one is added later.
- Tech stack lists only technology the DevOps and CMS pages already claim; "[Our servers in (location)]" must be filled or removed.

## Sources (accessed 7 December 2026)
- Managed hosting definitions and inclusions: https://www.liquidweb.com/managed-hosting/
- Plan and SLA patterns (SLA vs SLO, tier-specific uptime, migrations, backups retention): https://www.cloudways.com/en/pricing.php , https://kinsta.com/plans/ , https://pantheon.io/plans/pricing
- Agency hosting market: https://www.cloudways.com/en/hosting-for-agencies.php , https://www.20i.com/agency-hosting
- Drupal hosting SERP and directory: https://www.drupal.org/hosting
- CERT-In Directions, 28 April 2022 (6-hour incident reporting, 180-day logs within India, 5-year subscriber records for VPS and cloud providers): https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
- DPDP Rules 2025 notified, 18-month phased compliance (PIB, 17 November 2025): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf (recheck effective dates before publishing)
