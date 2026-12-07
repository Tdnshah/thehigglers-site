# Ecommerce replatforming checklist

A working checklist for teams planning a move to a new commerce platform, a move between platforms, a new front end on an existing backend, or a major version upgrade that is close to a rebuild. It is platform-neutral: it applies whether you are moving to or from Vendure, Medusa, Magento, a hosted SaaS platform or a custom system. Prepared 7 December 2026.

Published by The Higglers Company. Work through it with the people who own the business case, the catalogue, operations and engineering. Tick an item only when the answer is written down and someone owns it.

## Before you start

- **Decide what problem you are solving.** "The platform is old" is not a requirement. Slow pages, a support deadline, B2B rules the current system cannot express, or running cost are.
- **Check whether a smaller change solves it.** An upgrade, a new front end or an extension clean-up is sometimes enough. Rule those out in writing before you commit to a full move.
- **Expect the integrations and data, not the storefront, to set the timeline.**

## 1. Business case and success measures

Goal: everyone agrees why you are moving and how you will know it worked.

- [ ] The reasons for the move are written down, ranked and agreed by the budget owner.
- [ ] Options considered are listed: stay and upgrade, new front end, move platform. Each has a short reason for or against.
- [ ] Success measures have a baseline measured on the current site: conversion rate, average order value, page speed on key templates, organic traffic, order error rate, time to make common changes.
- [ ] Total cost of ownership covers three to five years: licences or subscriptions, hosting, payment and app fees, build, support and the next major upgrade.
- [ ] Hard dates are known: contract renewals, support end dates for your current version and its runtime (for example PHP or Node.js), peak trading periods to avoid.
- [ ] A single decision owner is named, with a deputy.

## 2. Requirements

Goal: the new platform is chosen and designed for how you actually sell.

### Catalogue

- [ ] Product types, variants and options are listed with real examples, including the awkward ones (bundles, configurable products, made to order, digital goods, subscriptions).
- [ ] Catalogue size is measured: products, variants, categories, attributes, images and languages, with expected growth.
- [ ] Where product data is mastered is decided: the commerce platform, a PIM or an ERP.
- [ ] Multi-store, multi-currency, multi-language and multi-region needs are listed per market.

### Pricing and promotions

- [ ] Price rules are documented: list prices, customer-specific and contract prices, tiered and volume prices, price lists per group or market.
- [ ] Every active promotion type is listed, with an example: coupons, automatic discounts, free shipping, gifts, stacking rules.
- [ ] Tax rules and the tax service are confirmed for every market you sell in.

### Checkout and orders

- [ ] The current checkout steps are captured with screenshots, including guest checkout, saved addresses and payment methods per market.
- [ ] Order states, returns, refunds, exchanges, split shipments and partial fulfilment are mapped.
- [ ] Who changes order status, and from which system, is agreed.

### B2B (if relevant)

- [ ] Company accounts, buyer roles, approval rules, quotes, quick order, credit limits and invoice payment terms are listed.
- [ ] Features that sit in a paid or enterprise edition of the target platform are identified before design starts.

### Content and editors

- [ ] Content that lives outside the catalogue (landing pages, guides, campaigns) has a home: the commerce platform or a separate CMS.
- [ ] Editor and merchandiser tasks are listed, with how often they happen, so the admin experience can be checked against real work.

## 3. Integration inventory

Goal: no system is discovered during cutover week.

- [ ] Every connected system is listed with its owner, direction of data flow, frequency and method (API, file, webhook, middleware): ERP, PIM, OMS, WMS, CRM, email and marketing, search, reviews, tax, payments, fraud, shipping carriers, analytics, consent.
- [ ] For each integration: is there a maintained connector for the target platform, or does it need to be built?
- [ ] Error handling is designed: retries, idempotency (the same message processed twice does no harm) and alerting when a sync fails.
- [ ] Test or sandbox accounts are requested early for every third party. These often take weeks.
- [ ] Contracts with payment, tax and search providers are checked for notice periods and migration support.

## 4. Data migration

Goal: the right data arrives, complete and correct, and you can prove it.

- [ ] Data in scope is decided: products, categories, customers, addresses, orders, invoices, credit memos, reviews, gift cards, store credit, loyalty points, wishlists, subscriptions.
- [ ] How much order history moves is decided, and where older history stays readable.
- [ ] Customer passwords: confirm whether existing hashes can be carried over. If not, plan a reset or first-login flow and the emails that go with it.
- [ ] Saved payment methods: plan with your payment provider. Card data is never exported in the clear; tokens may be portable between accounts with the same provider.
- [ ] Field-level mapping from source to target is written and reviewed by the people who own the data.
- [ ] Migration scripts are repeatable, so they can run many times on test copies, and a final delta import covers changes since the last full run.
- [ ] Validation is defined: record counts, totals, spot checks of named records, and order totals that reconcile.
- [ ] Test runs use a copy with personal data anonymised wherever full data is not required.
- [ ] Order numbering and invoice numbering continue without collisions.

## 5. SEO and redirects

Goal: search traffic and inbound links survive the move.

- [ ] Every live URL is exported from the current site, sitemap and analytics, including products, categories, CMS pages, filtered URLs that receive traffic, and images that rank.
- [ ] URL patterns are kept where the new platform allows. Where they change, each old URL maps to its closest new page with a 301 redirect.
- [ ] Redirects for discontinued products point to the most relevant category, not the home page.
- [ ] Titles, meta descriptions, headings, canonical tags, hreflang and structured data (Product, Offer, BreadcrumbList) are carried across and checked on staging.
- [ ] Staging is blocked from indexing, and the block is removed at launch.
- [ ] After launch: the redirect list is crawled, the new sitemap is submitted in Google Search Console and Bing Webmaster Tools, and 404s are monitored daily for the first weeks.

## 6. Performance, security and PCI scope

Goal: the new store is faster and safer than the old one, and you can show it.

- [ ] Performance budgets are set for key templates (home, category, product, cart, checkout) and measured on mobile, against the baseline from section 1.
- [ ] Load testing covers your peak traffic plus a margin, including search and checkout, not only cached pages.
- [ ] Caching, CDN and image delivery are designed, with rules for when caches clear.
- [ ] PCI scope is agreed with your assessor or acquirer. Hosted payment pages or fields usually reduce your scope; custom payment forms usually increase it. Confirm which self-assessment questionnaire applies.
- [ ] Admin access uses named accounts, strong authentication and least privilege. Shared logins are removed.
- [ ] Secrets live in a secrets manager or the host's environment settings, never in the repository.
- [ ] Dependency and vulnerability scanning runs in the pipeline, and there is a written process for applying platform security patches.
- [ ] Backups are automated, copied off the primary environment and restored at least once before launch.
- [ ] Privacy obligations are reviewed for every market: consent, data retention, data location and customer data requests.

## 7. Delivery plan and team

- [ ] Scope is split into phases, with a minimum launchable store defined. Nice-to-have features are listed for after launch.
- [ ] Environments exist for development, staging and production, built the same way, with deployments through a pipeline.
- [ ] Ownership is clear: code in your repository, infrastructure in your account, documentation your team can follow.
- [ ] Estimates are labelled as estimates, with their assumptions written next to them.
- [ ] Business users have time booked for acceptance testing. Testing is usually the step that slips.
- [ ] Training for merchandisers, customer service and finance is scheduled before launch, on the staging system with realistic data.

## 8. Testing

- [ ] End-to-end tests cover browse, search, add to cart, checkout with each payment method, order confirmation emails, refunds and returns.
- [ ] Every integration is tested with realistic volumes, including failure and retry.
- [ ] Tax, shipping and price calculations are compared with the current site for a sample of real orders.
- [ ] Accessibility is checked on key templates and checkout with a keyboard and a screen reader.
- [ ] Migrated data passes the validation rules from section 4.
- [ ] A full cutover rehearsal has run on staging, timed, with the final data import included.

## 9. Cutover and rollback

- [ ] A written runbook lists every step, its owner, its expected duration and its check.
- [ ] Go or no-go criteria are agreed in advance, with who makes the call.
- [ ] Launch is timed for a low-traffic period, away from campaigns and peak trading.
- [ ] An order freeze or delta plan covers orders placed during cutover.
- [ ] DNS TTLs are lowered days ahead so the switch takes effect quickly.
- [ ] Rollback is written and rehearsed: how to return to the old platform, how long it takes, and what happens to orders taken in between.
- [ ] Customers, support staff and third parties know the timetable and who to contact.

## 10. Hypercare and after launch

- [ ] A hypercare period of two to four weeks has named people, daily check-ins and a fast path for fixes.
- [ ] Monitoring covers errors, uptime, checkout completion, order flow into downstream systems and payment failures.
- [ ] Success measures from section 1 are compared with the baseline at 30, 60 and 90 days.
- [ ] The old platform is kept read-only for an agreed period, then decommissioned, with data retained as your policy requires.
- [ ] An upgrade and patching routine for the new platform is agreed before the project team steps back.

## Need a second opinion?

We review replatforming and upgrade plans for Vendure, Medusa.js and Magento stores, and help teams decide whether to upgrade, rebuild the front end or move. A review is fixed in scope, typically one to two weeks (estimate), and ends with a written report.

Start a conversation at thehigglers.com/services/commerce.

## Sources (checked 7 December 2026)

- Google Search Central, site moves with URL changes: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google Search Central, redirects and Google Search: https://developers.google.com/search/docs/crawling-indexing/301-redirects
- PCI Security Standards Council, document library (PCI DSS and self-assessment questionnaires): https://www.pcisecuritystandards.org/document_library/
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/
