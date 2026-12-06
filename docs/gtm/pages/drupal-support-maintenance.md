# Drupal support and maintenance: content brief

Slug: `/drupal-support-maintenance`. Content: `drupal-support-maintenance.json`. Hero: `product`, accent `support`, image `art:drupal-support-hero`. Lead magnet: `drupal-maintenance-checklist` (cover `art:resource-drupal-maintenance`, source text `docs/gtm/resources/drupal-maintenance-checklist.md`). Written 6 December 2026.

## Target audience
- Primary: product owners and digital managers, IT and security managers, engineering leads with small Drupal teams, organisations whose previous agency or developer has left.
- Secondary: procurement and compliance stakeholders who need evidence that advisories are handled and backups work.

## Customer problems addressed
- Security advisories with no named owner; fixes waiting behind feature work.
- Postponed minor updates turning into projects as minors lose security support.
- Backups never restore-tested.
- Silent performance regressions.
- Platform knowledge held by one person; poor handover from a previous provider.
- Uncertainty about scope, cost, response times, lock-in, 24/7 cover and hosting compatibility (FAQ).

## What makes the content different
- Built around how Drupal actually releases security fixes (Wednesday contrib windows 16:00 to 22:00 UTC, monthly core window, PSAs, five risk levels), all sourced.
- A written five-step advisory workflow plus the "unsupported code" rule (advisories only cover stable releases of opted-in projects).
- Restore tests, not only backups; a runbook the client keeps; explicit time zones.
- Honest FAQ answers: no implied 24/7, no fixed SLA numbers before a health check, majors scoped separately (single link to `/drupal-migration`).
- Capability examples only (`capability_example`), no outcome numbers; one links to our real advisory post.
- Structure differs from the development page: product hero, problem_solution second, proof_points on security rhythm, scope grid, numbered workflow, timeline onboarding, audience later, plans, gated lead magnet.

## Search intent
- Primary keyword: **drupal maintenance and support services** (transactional / commercial).
- Secondary: drupal support retainer; drupal security updates service; drupal website maintenance plan; drupal 24/7 support; drupal care plan.
- Supporting long tail: drupal security advisory process, drupal site take-over, drupal maintenance checklist.
- Intent type: transactional with commercial comparison (plans, SLAs). Volumes not measured; validate in Search Console or Semrush.

## Conversion action
- Primary: project-enquiry form at `#enquiry` (`service: drupal-support`), CTA "Get a Drupal support proposal".
- Secondary: "Book a Drupal health check" (fixed-scope entry offer); gated checklist download (`resource-request` form, `resource_id: drupal-maintenance-checklist`).

## Items needing owner confirmation before publishing
- Plan names, minimum terms (3 and 6 months) and health check duration (about 2 weeks) are estimates: confirm.
- No response-time numbers are published; they are agreed per SLA. Add numbers only once the team commits to them.
- "Replies within two working days" (cta_band) is a commitment: confirm or edit.
- Hero secondary CTA links to `#checklist`: the `lead_magnet` block needs that anchor id, or change the link.
- `file_url` `/resources/drupal-maintenance-checklist.pdf` must be produced from the checklist markdown.
- The rich_text block contains one Portable Text link with a `markDefs` `_key` (`link0`); Portable Text needs it to reference the link.

## Sources (every fact used)
- Contrib security windows every Wednesday; core usually third Wednesday; 16:00 to 22:00 UTC; highly critical may be outside the window: https://www.drupal.org/drupal-security-team/security-release-numbers-and-release-timing
- Core security window third Wednesday; bugfix window first Wednesday; minor support end dates: https://www.drupal.org/about/core/policies/core-release-cycles/schedule
- PSA on the Monday before for critical or highly critical issues; coverage limited to stable releases of opted-in projects; dev, alpha, beta, RC not covered: https://www.drupal.org/drupal-security-team/security-advisory-process-and-permissions-policy
- Five risk levels based on NIST NISTIR 7864: https://www.drupal.org/drupal-security-team/security-risk-levels-defined
- Core targets WCAG 2.2 AA: https://www.drupal.org/about/features/accessibility
- Upgrade Status and drupal-rector: https://www.drupal.org/project/upgrade_status
- Dynamic Page Cache and BigPipe: https://www.drupal.org/docs/8/core/modules/dynamic-page-cache , https://www.drupal.org/docs/8/core/modules/bigpipe/overview
- Drush 13 with Drupal 11: https://www.drupal.org/docs/upgrading-drupal/upgrading-drupal/how-to-upgrade-from-drupal-10-to-drupal-11
- Upsun formerly Platform.sh: https://upsun.com/blog/platform-sh-is-now-upsun-note-from-our-ceo/
- Buyer expectations (security response within days, monthly reporting, named lead, backlog, minimum terms, support hours across time zones, handover access): https://www.lullabot.com/articles/getting-most-out-drupal-support-partnership , https://medium.com/ixis/finding-the-right-website-support-agency-the-questions-you-should-be-asking-53fc1cc1a915 , https://medium.com/sitback/evaluating-website-maintenance-packages-12-questions-it-must-ask-baee20f4517d
- Market retainer patterns (tiers and SLAs are what buyers compare): `docs/gtm/market-research.md`, `docs/gtm/competitor-research.md`
- Internal example: https://thehigglers.com/posts/sa-contrib-2026-346-openid-connect-upgrade-guide
