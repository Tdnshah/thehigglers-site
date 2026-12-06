# The Drupal maintenance checklist

A practical routine for keeping a Drupal 10, 11 or 12 site secure, current and recoverable. Use it to run maintenance in-house, or to check what your current provider covers.

Resource ID: `drupal-maintenance-checklist`. Prepared by The Higglers Company, 6 December 2026. Commands assume a Composer-managed site with Drush 13. Adapt them to your hosting platform's tools. Test every change on a non-production environment first.

## Key takeaways

- Contributed module security releases can arrive any Wednesday between 16:00 and 22:00 UTC. Core security releases usually land on the third Wednesday of the month.
- Security advisories only cover stable releases of projects that have opted in. Anything else needs your own risk decision.
- Minor versions of Drupal core lose security support on a fixed schedule. Small monthly updates are cheaper than catch-up projects.
- A backup you have never restored is an assumption, not a backup.
- Write everything down: owners, access, deployment steps and decisions.

## Before you start: set up the basics

- [ ] **Name an owner** for security advisories and a backup person for holidays. Write both names in your runbook.
- [ ] **Subscribe to advisories.** Use the security newsletter (drupal.org user profile, "Edit > My newsletters") or the RSS feeds:
  - All advisories: https://www.drupal.org/security/all/rss.xml
  - Core: https://www.drupal.org/security/rss.xml
  - Contrib: https://www.drupal.org/security/contrib/rss.xml
  - Public service announcements: https://www.drupal.org/security/psa/rss.xml
- [ ] **Keep a module inventory**: every module and theme with its version and status. Note whether each shows the security coverage shield on drupal.org.
- [ ] **Confirm your environments** (local, development or staging, production) are built from the same Composer lock file and configuration export.
- [ ] **Know your support dates.** Check the core release schedule for when your current minor version loses security support, and put that date in your calendar.
- [ ] **Write a runbook**: how to deploy, roll back and restore, and who to call. Note where credentials live: a password manager, never the repository.

## Weekly

### Security

- [ ] **Check the advisory feeds every Wednesday evening or Thursday morning in your time zone.** Contrib security windows run every Wednesday, 16:00 to 22:00 UTC.
- [ ] **Watch for Monday public service announcements.** The security team may announce a critical or highly critical release on the Monday before a Wednesday release. Book engineering time for that Wednesday.
- [ ] **Triage each advisory against your site**, not only your module list:
  - Is the affected module installed, and is the affected version in use?
  - Is the vulnerable feature enabled or configured?
  - Which roles can reach it? Anonymous exposure raises urgency.
  - Record the decision and reason, even when you are not affected.
- [ ] **Run `composer audit`** to list known vulnerabilities in installed packages, including non-Drupal PHP libraries. It exits non-zero when it finds advisories, so it can run in CI. Treat it as one signal: it may not catch every module or theme issue.
- [ ] **Review the Drupal status report** (`/admin/reports/status`) for new errors or warnings.

### Operations

- [ ] **Check uptime and error alerts** from the last week. Confirm alerts reached the right person.
- [ ] **Scan recent log entries** (`drush watchdog:show --severity=Error`, or your log platform) for new or repeating errors.
- [ ] **Confirm cron ran** and queues are not growing (`drush queue:list`).
- [ ] **Confirm last night's backup completed** and its size looks normal.

## Monthly

### Updates

- [ ] **List available updates**: `composer outdated "drupal/*"`. Note any core minor releases and their support dates.
- [ ] **Update on a branch**, not on production:
  - `composer update "drupal/core-*" --with-all-dependencies` for core patch or minor updates.
  - `composer update drupal/<module> --with-all-dependencies` for contrib.
  - Read release notes for each module before updating. Look for "Security update", breaking changes and new requirements.
- [ ] **Apply database updates and configuration** on staging with `drush deploy`. It runs database updates, configuration import and cache rebuild in the recommended order. Alternatively, run `drush updatedb`, `drush config:import` and `drush cache:rebuild` separately.
- [ ] **Check configuration drift** before and after: `drush config:status` should show no unexpected differences between the database and the exported configuration.
- [ ] **Smoke-test key journeys** on staging: login, forms, search, checkout or donations, editorial workflow, and any integration (CRM, SSO, payments).
- [ ] **Deploy to production** in an agreed window, with someone watching monitoring for at least an hour afterwards.
- [ ] **Review patches** in `composer.json`. Remove patches that have been committed upstream; re-test the rest.
- [ ] **Check PHP and database versions** against Drupal's system requirements. For example, Drupal 11 needs PHP 8.3 or later, and Drupal 12 requires PHP 8.5.

### Performance

- [ ] **Review Core Web Vitals** for key templates (field data if available, plus a lab run).
- [ ] **Check cache effectiveness**: CDN and Varnish hit rates, and whether Dynamic Page Cache and BigPipe are enabled where appropriate.
- [ ] **Look for slow pages and queries** in your monitoring or APM. Heavy Views without caching are a common cause.
- [ ] **Check page weight** after content changes: oversized images and unused scripts creep in over time.

### Accessibility

- [ ] **Run automated accessibility checks** (for example axe) on your main templates after releases. Drupal core targets WCAG 2.2 AA, but contrib modules and custom themes are where most issues appear.
- [ ] **Do a quick keyboard pass** on any changed component: visible focus, logical tab order, no keyboard traps.

### Reporting

- [ ] **Write a one-page monthly report**: updates applied, advisories triaged (affected or not, and why), incidents, performance trends, accessibility findings and recommendations.

## Quarterly

### Backups and recovery

- [ ] **Run a restore test** to a separate environment: database, public and private files, and configuration. Record how long it took and any missing pieces.
- [ ] **Confirm backup retention and location** match your policy, and that at least one copy sits outside the hosting account.
- [ ] **Check you can rebuild the codebase** from the repository alone (`composer install` from the lock file) without relying on files that exist only on the server.

### Security and access

- [ ] **Review user accounts and roles.** Remove leavers, block unused accounts and check who holds administrator or other powerful permissions.
- [ ] **Review third-party access**: hosting, Git, DNS, CDN, monitoring, analytics. Remove former suppliers and staff.
- [ ] **Rotate shared secrets** where your policy requires it, and confirm none are committed to the repository.
- [ ] **Review modules without security coverage**, or running dev, alpha, beta or release-candidate versions. Security advisories do not cover these. Decide to replace, accept with mitigation, or contribute fixes upstream.
- [ ] **Remove unused modules and themes.** Uninstall them in Drupal first, then remove them with Composer.

### Upgrade readiness

- [ ] **Run Upgrade Status** to find deprecated API use in contrib and custom code. It runs locally and does not send your code anywhere. Use drupal-rector for fixes it marks as automatable.
- [ ] **Check contrib readiness** for the next major version, and note modules with no compatible release.
- [ ] **Confirm the next support deadline.** For example, Drupal 11.4.x security support ends on 21 April 2027 and Drupal 11 reaches end of life in early December 2028.

### Performance and capacity

- [ ] **Review trends over the quarter**: response times, error rates, database size, file storage growth and traffic peaks.
- [ ] **Load test** before known traffic peaks (enrolment, campaigns, events).

## Annually

- [ ] **Plan the year's version work**: minor updates, any major upgrade, PHP and database upgrades, and hosting platform changes. Put the dates in the roadmap with budget.
- [ ] **Run a full accessibility review** of key journeys against WCAG 2.2 AA, including screen reader testing, and update your accessibility statement.
- [ ] **Run a security review**: permissions, input handling in custom code, file upload settings, HTTPS and security headers. Add an external penetration test if your risk profile needs one.
- [ ] **Run a disaster recovery exercise**: restore production to a clean environment from backups only, following the runbook. Fix the runbook where it was wrong.
- [ ] **Review custom code**: is each custom module still needed, or does core or maintained contrib now do the job?
- [ ] **Review hosting** against requirements, costs and support dates for PHP, database and operating system versions.
- [ ] **Review your support arrangement**: scope, response targets, hours used and whether the monthly reports were useful.

## Security advisory workflow

Use the same steps for every advisory, so anyone on the team can see where it stands.

| Step | What to do | Record |
|---|---|---|
| 1. Watch | Follow feeds and PSAs. Plan cover for Wednesday windows. | Who is on duty this week |
| 2. Triage | Check version, enabled features, configuration and role exposure. Note the risk level (Not Critical to Highly Critical). | Affected or not, and why |
| 3. Patch | Update with Composer on a branch. Run automated checks. | Branch or merge request link |
| 4. Test | Smoke-test affected features on staging. | Test notes |
| 5. Deploy | Release on the timeline agreed for that risk level. Watch monitoring afterwards. | Deployment time with time zone (for example 14:30 UTC) |
| 6. Report | Add a short note to the monthly report. | Advisory ID, action, dates |

Drupal's risk levels (Not Critical, Less Critical, Moderately Critical, Critical, Highly Critical) are based on the NIST Common Misuse Scoring System. Agree in advance how quickly each level is handled, so nobody debates it on a Wednesday night. Highly critical issues can be released outside the normal window, so your on-call plan should allow for that.

## Monitoring essentials

- [ ] Uptime checks on the home page and at least one dynamic page (search, login or a form).
- [ ] Alerts for PHP fatal errors and repeated application errors.
- [ ] Cron and queue health.
- [ ] TLS certificate expiry, domain renewal and DNS changes.
- [ ] Disk space, database size and file storage growth.
- [ ] Core Web Vitals trends for key templates.
- [ ] Backup job success or failure.
- [ ] Alerts routed to named people, with an escalation path outside working hours if your service needs it.

## Governance

- [ ] **One owner per area**: security, updates, hosting, content, accessibility.
- [ ] **One decision maker for priorities**, so maintenance and feature work are not competing in private.
- [ ] **A change process**: every change goes through version control, review and staging. No direct edits on production, including configuration.
- [ ] **Documentation that stays current**: runbook, module inventory, integration list, credentials location and supplier contacts.
- [ ] **An exit plan**: if your developer or provider left tomorrow, could someone else take over from the documentation and access you hold?
- [ ] **A record of decisions**: accepted risks, deferred updates and why.

## When to get help

Bring in outside help when advisories regularly wait more than a few days, or updates are months behind. The same applies if nobody has tested a restore, or your version is close to its end of security support. If that is your situation, we can run a fixed-scope Drupal health check and give you a written list of priorities.

Get in touch: https://thehigglers.com/drupal-support-maintenance#enquiry

## Sources

- Drupal core release schedule (minor support dates, Drupal 11 end of life, security and bugfix windows): https://www.drupal.org/about/core/policies/core-release-cycles/schedule
- Security release timing (contrib every Wednesday, core usually the third Wednesday, 16:00 to 22:00 UTC): https://www.drupal.org/drupal-security-team/security-release-numbers-and-release-timing
- Security advisory policy (coverage of stable releases of opted-in projects, PSAs on the Monday before): https://www.drupal.org/drupal-security-team/security-advisory-process-and-permissions-policy
- Security risk levels (NIST NISTIR 7864): https://www.drupal.org/drupal-security-team/security-risk-levels-defined
- Advisory newsletter, RSS feeds and social accounts: https://www.drupal.org/security
- Updating modules with Composer, `composer audit`: https://www.drupal.org/docs/updating-drupal/updating-modules-and-themes-using-composer , https://blog.packagist.com/discover-security-advisories-with-composers-audit-command/
- PHP requirements: https://www.drupal.org/docs/getting-started/system-requirements/php-requirements
- Upgrade Status and drupal-rector: https://www.drupal.org/project/upgrade_status
- Dynamic Page Cache and BigPipe: https://www.drupal.org/docs/8/core/modules/dynamic-page-cache , https://www.drupal.org/docs/8/core/modules/bigpipe/overview
- Drupal accessibility (WCAG 2.2 AA target for core): https://www.drupal.org/about/features/accessibility
- Support partnership practice (security response expectations, single decision maker, reporting): https://www.lullabot.com/articles/getting-most-out-drupal-support-partnership
