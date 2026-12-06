# Drupal 11 upgrade checklist

A working checklist for teams upgrading a Drupal 10 site to Drupal 11. Facts checked against drupal.org on 6 December 2026. Commands assume a Composer-managed site with the web root in `web/`; adjust paths for your project.

Published by The Higglers Company. Test every step on a copy of your site before production. Commands are starting points, not a guarantee that your site will upgrade cleanly.

## Key dates and targets

- **Drupal 10 end of life:** 9 December 2026. 10.6.x is the last Drupal 10 minor. Its security support ends in the week of 7 December 2026 (UTC).
- **Target Drupal 11.4 or later.** Drupal 11.3.x security support also ends in the week of 7 December 2026 (UTC). Drupal 11.4.x is supported until 21 April 2027 (UTC).
- **Drupal 11.5 and 12.0** are scheduled for the week of 7 December 2026 (UTC), each supported until August 2027 according to PSA-2026-11-02.
- **Shorter minor windows from 2027:** each minor gets 8 months of overlapping security coverage, down from 12. Plan a minor update roughly every six months.
- **No skipping majors.** You cannot go from Drupal 10 to 12 directly. Upgrade to 11 first.
- **Drupal 11 end of life:** early December 2028.

## 1. Pre-flight: environment and baseline

Goal: know exactly what you have before changing anything.

- [ ] **Drupal 10.3.0 or later.** Drupal 11 removed all update hooks earlier than 10.3.0. If you are below that, update to the latest 10.6.x release first and run database updates.
- [ ] **PHP 8.3 or later** on every environment, including local, CI and production. Drupal 11.3 and 11.4 support PHP 8.3, 8.4 and 8.5. Drupal 12.0 requires PHP 8.5, so plan for it now if hosting allows.
- [ ] **Database minimums for Drupal 11:** MySQL 8.0, MariaDB 10.6, PostgreSQL 16, or SQLite 3.45. Check your host, not just your local stack.
- [ ] **Composer 2.7.0 or later.** Run `composer self-update` if needed.
- [ ] **Drush 13 or later** for Drupal 11. Check the Drush install table for version pairing.
- [ ] **Hosting policy.** If you host on a managed platform, read its Drupal 10 policy. Acquia, for example, ends Drupal 10 support on 9 December 2026 and limits compatibility testing to Drupal 11 and above.
- [ ] **Record the baseline** and commit it to your ticket or repository:

```bash
php -v
composer --version
drush status
drush core:requirements
composer show drupal/core
composer show "drupal/*" > baseline-drupal-packages.txt
drush pm:list --type=module --status=enabled --no-core > baseline-contrib-enabled.txt
drush pm:list --type=module --status=enabled --core > baseline-core-enabled.txt
drush pm:list --type=theme --status=enabled
```

- [ ] **Export config and confirm it is clean.** Any drift between the database and the `config/sync` directory must be resolved before the upgrade:

```bash
drush config:status
drush config:export
git status
```

- [ ] **Check for known vulnerabilities** in your current dependencies:

```bash
composer audit
```

- [ ] **Note customised scaffold files** (`.htaccess`, `robots.txt`, `services.yml`). Composer scaffolding may overwrite them during the core update.
- [ ] **Create an upgrade branch** and a fresh copy of the production database for local and staging work. Never point upgrade tooling at production.

## 2. Find blockers with Upgrade Status

Upgrade Status scans custom and contrib code for Drupal 11 compatibility and groups findings by action.

- [ ] Install and enable it on the Drupal 10 site. Version 4.x supports Drupal 9, 10 and 11; version 5.x supports Drupal 10.4 and later:

```bash
composer require drupal/upgrade_status
drush en upgrade_status -y
```

- [ ] To include test classes in the scan, install the core developer dependencies matching your core version:

```bash
composer require --dev drupal/core-dev:^10 --with-all-dependencies
```

- [ ] Run the analysis and save the report:

```bash
drush upgrade-status:analyze --all > upgrade-status-report.txt
# Alias: drush us-a --all
```

The command exits with code 3 when a project has issues for the next major version, which makes it usable as a CI gate.

- [ ] Review the report in the UI too, at `/admin/reports/upgrade-status`. It separates "Fix now with Rector", "Update requirements" and items needing manual work.
- [ ] Remove Upgrade Status after the upgrade. It is a planning tool, not a runtime dependency.

## 3. Core modules removed in Drupal 11

These were deprecated in Drupal 10 and removed from core in 11.0. If you use one, require the contrib project while still on Drupal 10.3 or later.

| Removed from core | Contrib project |
|---|---|
| Actions UI | `drupal/action` |
| Activity Tracker | `drupal/tracker` |
| Book | `drupal/book` |
| Forum | `drupal/forum` |
| Statistics | `drupal/statistics` |
| Tour | `drupal/tour` |

- [ ] Check which are enabled:

```bash
drush pm:list --status=enabled --core | grep -Ei "action|tracker|book|forum|statistics|tour"
```

- [ ] For each one you still need, require the contrib project before the core update:

```bash
composer require drupal/book
```

- [ ] For each one you no longer need, uninstall it, after confirming you do not need its data. **Uninstalling deletes its configuration and stored data.** Export a database backup first.
- [ ] Look ahead to Drupal 12. These are deprecated in Drupal 11 and removed from core in 12.0: Ban, Contact, Search, Shortcut, Telephone, Settings Tray, Field Layout, History, Text with Summary, Claro and Olivero. Migrate Drupal and Migrate Drupal UI are also removed in 12.0 and are not moving to contrib.

## 4. Custom code

- [ ] **Run Drupal Rector** to fix mechanical deprecations. Install it as a dev dependency and copy the site configuration:

```bash
composer require --dev palantirnet/drupal-rector
cp vendor/palantirnet/drupal-rector/rector.php .
```

- [ ] **Dry run first**, one module at a time:

```bash
vendor/bin/rector process web/modules/custom/my_module --dry-run
```

- [ ] **Apply, then review the diff line by line.** Rector does not cover every deprecation, and it can change doc comments:

```bash
vendor/bin/rector process web/modules/custom/my_module
git diff web/modules/custom/my_module
```

- [ ] **Update `.info.yml` files** to declare compatibility:

```yaml
core_version_requirement: ^10.3 || ^11
```

- [ ] **Re-run Upgrade Status** until custom projects show no Drupal 11 issues.
- [ ] **Static analysis (optional).** Drupal Check runs PHPStan with deprecation rules against a path:

```bash
composer require --dev mglaman/drupal-check
vendor/bin/drupal-check web/modules/custom
```

If a dev tool conflicts with your other dependencies, run it in a separate Git worktree rather than forcing versions in the main project.

- [ ] **Check for removed Symfony and PHP APIs** that Rector did not touch. Look at event subscribers, service definitions with changed arguments, and deprecated dynamic properties.
- [ ] **Run PHP CodeSniffer** with Drupal standards to catch obvious problems:

```bash
vendor/bin/phpcs --standard=Drupal,DrupalPractice web/modules/custom
```

## 5. Contrib modules and themes

Give every contrib project a decided action. Undecided modules are where upgrades stall.

- [ ] **List what is outdated and what blocks Drupal 11:**

```bash
composer outdated "drupal/*"
composer why-not drupal/core ^11
```

- [ ] **Sort each project into one action:**
  - Update: a Drupal 11 compatible release exists. Update to it on Drupal 10 first.
  - Patch: an issue in the project's queue has a Drupal 11 fix, often created by the Project Update Bot. Apply it with `cweagans/composer-patches` and link the issue.
  - Replace: the project is abandoned or core now covers the feature. Choose a maintained alternative.
  - Remove: the feature is no longer used. Uninstall it on Drupal 10, then remove it from Composer.
- [ ] **Avoid pinning to dev branches** in production unless you have reviewed the commit and have a plan to move to a release.
- [ ] **Lenient installs are for testing only.** The `mglaman/composer-drupal-lenient` plugin can let you test a module whose `core_version_requirement` has not been updated. Treat any module installed this way as untested until you have reviewed and patched it.
- [ ] **Keep a decision log** (module, current version, target version, action, issue link, owner). It doubles as your handover document.

## 6. Theme and editor experience

- [ ] **Custom theme base themes.** Check your theme's `base theme` in `*.info.yml`. Classy and Stable were removed from core in Drupal 10; if your theme still depends on them, require the contrib projects or move to Starterkit-generated markup.
- [ ] **Twig and template overrides.** Run Upgrade Status on the theme and test every overridden template. Look for removed Twig filters or functions and changed render arrays.
- [ ] **Libraries.** Check `*.libraries.yml` for dependencies on removed core libraries, for example jQuery UI components.
- [ ] **CKEditor 5.** CKEditor 4 was removed from core in Drupal 10.0.0. Confirm every text format uses CKEditor 5, and that custom CKEditor 4 plugins were rewritten, not just disabled.
- [ ] **Admin and front-end themes.** If you use Claro or Olivero, note they are deprecated in Drupal 11 and will move to contrib for Drupal 12. No action is required for 11, but record it for the next major.

## 7. Configuration

- [ ] **Configuration export is clean** on the upgrade branch before and after the core update (`drush config:status` shows no differences).
- [ ] **Update hooks generate config changes.** After `drush updatedb`, export configuration and commit it with the code:

```bash
drush updatedb
drush config:export
git add config/sync && git status
```

- [ ] **Review the config diff** for unexpected removals, especially from uninstalled modules.
- [ ] **Environment-specific config** (Config Split or settings overrides) is updated for every environment, not just local.

## 8. The core update

Follow the drupal.org guide. Make settings files writable, then update Composer requirements without installing:

```bash
chmod u+w web/sites/default
chmod u+w web/sites/default/*settings.php
chmod u+w web/sites/default/*services.yml

composer require 'drupal/core-recommended:^11' \
  'drupal/core-composer-scaffold:^11' \
  'drupal/core-project-message:^11' --no-update

# Drupal 11.4 and later:
composer config allow-plugins.symfony/runtime true

# Only if drupal/core is listed explicitly in composer.json:
composer remove drupal/core --no-update

composer require drush/drush --no-update
composer require 'drupal/core-dev:^11' --dev --no-update
```

- [ ] **Dry run, read the output, then update:**

```bash
composer update --dry-run
composer update
```

If Composer reports conflicts, `composer why-not drupal/core 11.4` names the package holding you back. Fix the dependency rather than forcing the update.

- [ ] **Re-apply customised scaffold files** you noted in pre-flight.
- [ ] **Run database updates and rebuild caches:**

```bash
composer install
drush updatedb:status
drush updatedb -y
drush cache:rebuild
drush config:export
```

- [ ] **Restore file permissions:**

```bash
chmod 755 web/sites/default
chmod 644 web/sites/default/*settings.php
chmod 644 web/sites/default/*services.yml
```

## 9. Testing

- [ ] `drush status` shows the expected Drupal 11 version and PHP version.
- [ ] `drush core:requirements` shows no errors.
- [ ] Automated tests pass: PHPUnit for custom modules, plus any functional or end-to-end suite you run.
- [ ] `drush watchdog:show --severity=Error` is empty after exercising the site.
- [ ] Cron runs cleanly: `drush cron`.
- [ ] Smoke test key journeys: login, content creation and editing in each text format, media upload, search, forms, menus, translations, and any integration such as SSO or a CRM.
- [ ] Permissions: test as each editorial role, not only as an administrator.
- [ ] URLs: crawl staging and compare against a pre-upgrade crawl. Status codes and canonical URLs should match.
- [ ] Performance: compare page load times and cache hit rates against the Drupal 10 baseline.
- [ ] Accessibility: spot-check key templates with an automated checker and keyboard navigation.
- [ ] Editors sign off on staging in writing.

## 10. Deployment

- [ ] **Agree a window and a go or no-go owner.** The go or no-go call happens before anything changes on production.
- [ ] **Confirm hosting runs PHP 8.3 or later** and the required database version before deployment.
- [ ] **Tag the release** and take a database backup:

```bash
git tag pre-d11-upgrade
drush sql:dump --gzip --result-file=../backups/pre-d11-$(date +%Y%m%d-%H%M).sql
```

- [ ] **Enable maintenance mode** if the update hooks need it:

```bash
drush state:set system.maintenance_mode 1 --input-format=integer
drush cache:rebuild
```

- [ ] **Deploy code**, then run the standard deploy sequence (database updates, config import, cache rebuild, deploy hooks):

```bash
composer install --no-dev --optimize-autoloader
drush deploy
```

- [ ] **Leave maintenance mode** and run smoke tests:

```bash
drush state:set system.maintenance_mode 0 --input-format=integer
drush cache:rebuild
```

## 11. Rollback

Write and rehearse this before launch day. A rollback you have never run is a hope, not a plan.

- [ ] Rollback trigger defined: which failures mean roll back, and who decides.
- [ ] Restore the previous code release (tag `pre-d11-upgrade`) and its `vendor` directory.
- [ ] Restore the database dump taken before deployment. Database updates are one-way, so code rollback alone is not enough:

```bash
drush sql:drop -y
gunzip -c ../backups/pre-d11-YYYYMMDD-HHMM.sql.gz | drush sql:cli
drush cache:rebuild
```

- [ ] Confirm the PHP version on the server still supports the Drupal 10 codebase if you roll back.
- [ ] Rehearse the full restore on staging and time it.
- [ ] Decide how content created after the backup will be handled if you roll back, for example by freezing publishing during the window.

## 12. Post-upgrade

- [ ] Watch logs, 404 reports and search console coverage daily for the first two weeks.
- [ ] Remove upgrade-only tools: Upgrade Status, and dev dependencies from production builds.
- [ ] Update documentation: PHP and database versions, Drush version, patched modules and the reasons for each patch.
- [ ] Subscribe to Drupal security advisories and run `composer audit` in CI.
- [ ] Schedule the next minor update. With 8-month security windows from 2027, plan to move from 11.4 to 11.5 or later before 21 April 2027.
- [ ] Start a Drupal 12 readiness log: PHP 8.5, PostgreSQL 18 or MariaDB 10.11 if you use them, and modules deprecated in Drupal 11.

## Coming from Drupal 7, 8 or 9?

- **Drupal 8 or 9:** upgrade to Drupal 10 first and reach 10.3 or later, then follow this checklist.
- **Drupal 7:** there is no in-place upgrade. Build a Drupal 11 site and migrate content with the Migrate API (`migrate`, `migrate_drupal`, `migrate_upgrade`, `migrate_plus`). Themes are rebuilt in Twig. Do it on Drupal 11: Migrate Drupal and Migrate Drupal UI are removed in Drupal 12.0. Our article [Drupal 7 to 11: migrate or rebuild?](https://thehigglers.com/posts/drupal-7-to-11-migrate-or-rebuild) covers the decision.

## Need a second opinion?

We run a fixed-scope readiness audit that turns your `composer.json`, `composer.lock` and Upgrade Status output into a costed plan. Request one at [thehigglers.com/drupal-migration](https://thehigglers.com/drupal-migration#enquiry).

## Sources (checked 6 December 2026)

- Drupal core release schedule: https://www.drupal.org/about/core/policies/core-release-cycles/schedule
- PSA-2026-11-02, changes to minor version security coverage: https://www.drupal.org/psa-2026-11-02
- How to upgrade from Drupal 10 to Drupal 11: https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-8-or-later/how-to-upgrade-from-drupal-10-to-drupal-11
- PHP requirements: https://www.drupal.org/docs/getting-started/system-requirements/php-requirements
- Database server requirements: https://www.drupal.org/docs/getting-started/system-requirements/database-server-requirements
- Composer requirements: https://www.drupal.org/docs/getting-started/system-requirements/composer-requirements
- Deprecated and obsolete extensions: https://www.drupal.org/docs/core-modules-and-themes/deprecated-and-obsolete
- Upgrade Status: https://www.drupal.org/project/upgrade_status
- Drupal Rector: https://github.com/palantirnet/drupal-rector
- CKEditor 4 removed from core in 10.0.0: https://www.drupal.org/node/3308802
- Upgrade using Drush (Drupal 7 sources): https://www.drupal.org/docs/upgrading-drupal/upgrade-using-drush
- Acquia Drupal 10 end of life FAQ: https://docs.acquia.com/service-offerings/drupal-10x-end-life-faqs
- Our related posts: https://thehigglers.com/posts/drupal-10-end-of-life-what-to-do and https://thehigglers.com/posts/drupal-10-to-11-upgrade-checklist
