# Commerce research: Vendure, Medusa.js, Magento (7 December 2026)

Status: input for the Commerce hub and three platform pages (`services-commerce`, `commerce-vendure`, `commerce-medusa`, `commerce-magento`) and the lead magnet `commerce-replatforming-checklist`. Labels follow `RESEARCH_REPORT.md`: **[V]** verified on a live primary source on 7 Dec 2026, **[S]** self-reported by the company named, **[A]** our assumption or inference, **[U]** could not verify.

Rule carried into every page: each platform page sells its own platform to its own buyer. No page compares Vendure, Medusa and Magento with each other.

## 1. Conclusions first

1. **Three different buyers, three different triggers.** Vendure buyers are TypeScript teams with complex B2B or multi-channel catalogues. Medusa buyers are product and engineering teams that want to own a composable commerce backend and custom flows. Magento buyers mostly already run Magento and face upgrade deadlines, PHP end of life, slow storefronts and extension debt. The pages must not share a structure because the buyers do not share a problem. **[A, from competitor positioning and SERPs]**
2. **Magento has hard dates now.** Adobe lists 2.4.6 standard support ending 11 Aug 2026, 2.4.7 on 31 May 2027, 2.4.8 on 31 May 2028 and 2.4.9 on 31 May 2029; PHP 8.2 is end of life 31 Dec 2026, which Adobe ties to PCI compliance for 2.4.6 sites; Adobe stops maintaining Cloud environments on unsupported versions from 1 Jun 2027 **[V]**. This is the Magento page's buying trigger, the same way Drupal 10 EOL drives the Drupal pages.
3. **Vendure's licence is a real buyer question.** Vendure v3 is dual-licensed: GPLv3 by default, with a plugin exception, or the Vendure Commercial License through a paid plan **[V]**. Few agency pages explain it. A plain-language section (not legal advice) is a trust builder we can own.
4. **Vendure buyers have a migration on their desk.** The Angular Admin UI was replaced by the React Dashboard in v3.5.0 and "will not be maintained after July 2026" **[V]**. Teams with Admin UI extensions need to move them. No competitor studied sells this as a defined service **[V, competitor scan]**.
5. **Medusa v2 is a rewrite.** Medusa 2.0 (23 Oct 2024) "is a complete rewrite" with breaking changes **[V]**; v1 receives security and critical fixes only per the team's GitHub discussion **[V, discussion; no formal EOL date found]**. "medusa v2 migration" returns docs and GitHub, no agency pages **[V, SERP scan, directional]**: an informational gap.
6. **The open lanes are the same as in Drupal:** a fixed-scope diagnostic with a written result, estimates labelled as such, code and infrastructure ownership stated plainly, and dated upgrade plans. Only Pinelab prices a workshop; nobody publishes a dated Magento support calendar; few say "you own the code" **[V, competitor scan]**.
7. **India-based multi-platform specialists are rare.** Vendure lists no India-based partner; Medusa's experts directory lists none; India-based Magento firms compete mostly on price **[V, directories on 7 Dec 2026]**. We should compete on seniority, clarity and ownership, not on hourly rate.

## 2. Platform findings

### 2.1 Vendure

| Fact | Detail | Source |
|---|---|---|
| Positioning | "The ecommerce platform for complex B2B"; "Open-source headless commerce platform built with TypeScript, NestJS, React, and GraphQL" | GitHub README **[V]** |
| Current version | v3.8.2, 12 Nov 2026 (3.8.0 on 12 Oct 2026). Major line 3.x | GitHub releases **[V]** (page omits year; current-year convention, recheck) |
| Licence | Dual: GPLv3 by default (Community, "Vendure Framework"), or Vendure Commercial License (VCL) via written agreement / paid plan. Section 7 plugin exception lets you license your own plugins differently. Modifications to the framework itself stay GPLv3. FAQ: serving a website is not distribution, so server code need not be shared | LICENSE.md, license FAQ **[V]** |
| Licence history | v3 released under GPLv3 with commercial licence launched 17 July (2024); last pre-transition release was MIT; v2 EOL 31 Dec 2024 | Vendure blog "license change announcement" (via search snippet) **[V, secondary read]** |
| Paid plans | Starter EUR 199/mo, Growth EUR 599/mo, Scale EUR 2,499/mo (annual term), Enterprise from EUR 60,000/yr; paid plans include a commercial licence and B2B capabilities (company accounts, quotes, approvals, contract pricing, PunchOut on Enterprise). Implementation not included. Vendure Cloud in closed beta, GA planned Q1 2027 | vendure.io/pricing **[V]** (vendor prices; we do not quote them on pages) |
| Requirements | Node.js v22, v24, v26 tested and supported; MySQL, MariaDB, Postgres, SQLite | docs.vendure.io installation **[V]** |
| APIs | Separate Shop and Admin GraphQL APIs | docs **[V]** |
| Admin | React Dashboard replaced the Angular Admin UI in v3.5.0; Angular Admin UI "will not be maintained after July 2026"; migration guide exists; `registerPageTab()` has no direct equivalent | docs admin-ui-plugin, dashboard migration **[V]** |
| Extensibility | Plugins can "extend or override any service, entity or strategy without forking the core"; channels give multi-channel, multi-region, multi-currency, multi-language from one instance | README **[V]** |
| Payments | Stripe, Mollie and Braintree plugins moving from `@vendure/payments-plugin` to the `@vendure-community` scope (docs state removal from core in v3.6.0) | docs.vendure.io community plugins **[V, sources partly conflict, recheck]** |
| Ecosystem | Partner directory lists firms in Germany, Netherlands, Ukraine, US, Australia; none in India. Vendure reportedly wound down its own agency services in Feb 2026, implementations via partners | vendure.io/partners **[V]**; about page **[U, snippet only]** |

**Who buys:** CTOs and engineering leads at B2B distributors, manufacturers and multi-brand retailers; product teams that already run TypeScript/Node services; teams outgrowing a SaaS platform's B2B limits **[A]**.
**Their problems:** complex pricing (customer-specific, tiered, contract), multi-channel catalogues, ERP-led data, custom checkout and approval flows, Admin UI extensions to port, licence uncertainty, thin talent pool **[A]**.
**What they search:** "vendure development company", "vendure agency", "vendure developers", "vendure plugin development", "vendure b2b", "vendure dashboard migration" **[A, SERP-checked for the first three]**.
**Objections:** small ecosystem compared with large platforms; GPL concerns; "who maintains it if you leave"; B2B features that sit in paid plans **[A]**.

### 2.2 Medusa.js

| Fact | Detail | Source |
|---|---|---|
| Current version | v2.23.2, 3 Dec 2026 (2.23.0 on 20 Nov 2026). Major line 2.x | GitHub releases **[V]** (page omits year; recheck) |
| Licence | MIT for the repository, except Enterprise Edition materials: RBAC module, OIDC SSO provider, audit module (`packages/modules/rbac`, `providers/auth-oidc`, `audit`), which need a commercial agreement with MedusaJS, Inc. | LICENSE, ENTERPRISE-LICENSE.md **[V]** |
| v2 release | 23 Oct 2024. "A complete rewrite of our architecture and feature set with breaking changes to many areas of Medusa 1.0." Cross-domain logic moved into workflows; modules isolated and usable standalone; workflows roll back with compensating actions, durable workflows support long-running processes | medusajs.com/blog/v2-release **[V]** |
| v1 status | Team stopped adding features to v1.x; security and critical patches only. No formal EOL date found | GitHub discussion #7195 **[V]**; EOL **[U]** |
| Architecture | API routes (Express) call workflows, which use modules (Commerce Modules and Infrastructure Modules: caching, events, files, locking, notifications, workflow engine). PostgreSQL is the only supported database; Redis optional for sessions, cache, events, locking, workflow engine | docs.medusajs.com architecture **[V]** |
| Commerce modules | 23 listed, including Cart, Order, Product, Pricing, Promotion, Inventory, Stock Location, Fulfillment, Payment, Tax, Region, Sales Channel, Store Credit, Loyalty, Translation, RBAC | docs commerce-modules **[V]** |
| Requirements | Node.js 22.22.0+ (LTS only), PostgreSQL, Git | docs installation **[V]** |
| Storefront / admin | Next.js Starter Storefront; Medusa Admin served at `/app` on the server | docs **[V]** |
| Payments | Stripe Module Provider installed by default; production needs Stripe webhooks | docs Stripe provider **[V]** |
| Medusa Cloud | Develop from USD 29/mo, Launch from USD 99/mo, Scale from USD 299/mo, Enterprise custom; 0% GMV fee; self-host later "with no lock-in" | medusajs.com/pricing **[V]** (vendor prices; not quoted on pages) |
| Ecosystem | Experts directory lists 26 agencies, none India-based | medusajs.com/experts **[V]** |

**Who buys:** product-led brands and marketplaces with custom flows; B2B and B2B2C operators needing custom pricing, quotes or multi-vendor logic; teams moving off a monolith or a SaaS platform that limits checkout and data ownership **[A]**.
**Their problems:** v1 projects stuck on a rewrite; custom logic written outside workflows (no rollback); integrations without idempotency; Postgres and Redis sizing; admin extensions; Enterprise features they assumed were MIT **[A, partly V for licence]**.
**What they search:** "medusa js development agency", "medusa js development company", "hire medusa js developer", "medusa v2 migration", "medusa marketplace development" **[V, SERP scan for first four]**.
**Objections:** "Is it mature enough?"; hosting and operations; total cost compared with SaaS; finding developers later **[A]**.

### 2.3 Magento (Magento Open Source and Adobe Commerce)

| Fact | Detail | Source |
|---|---|---|
| Editions | Magento Open Source (OSL 3.0) and Adobe Commerce (licensed, on-premises or Adobe Commerce on Cloud). Adobe also sells Adobe Commerce as a Cloud Service (multi-tenant SaaS) and Adobe Commerce Optimizer (announced for June 2025 GA) | GitHub LICENSE.txt **[V]**; Adobe Experience League and Adobe pages **[V, vendor]** |
| Lifecycle (Adobe Commerce) | 2.4.9 GA 12 May 2026, standard support to 31 May 2029; 2.4.8 GA 8 Apr 2025, to 31 May 2028; 2.4.7 GA 9 Apr 2024, to 31 May 2027 (extended to 31 May 2028); 2.4.6 GA 14 Mar 2023, standard ended 11 Aug 2026 (extended listed to 31 Aug 2027, but the page contradicts itself); 2.4.5 extended ended Aug 2026; 2.4.4 ended Apr 2026. Standard support = three years from GA. Extended year at no cost only for 2.4.6 and 2.4.7. Page last updated 18 Sep 2026 | Experience League lifecycle policy **[V]** |
| Cloud enforcement | "Starting June 1, 2027, Adobe will no longer maintain Cloud environments running unsupported Commerce versions"; Adobe may suspend traffic | lifecycle policy **[V]** |
| PHP 8.2 | End of life 31 Dec 2026; Adobe advises 2.4.6 sites on PHP 8.2 to plan an upgrade or migration before end of 2026 to maintain PCI compliance | lifecycle policy **[V]** |
| Open Source support | Adobe's lifecycle table covers Adobe Commerce; Open Source windows are not published separately. Third parties advise Open Source users not to count on extended or security-only windows. Adobe moved to monthly isolated security fixes in 2026 (secondary) | lifecycle page **[V]**; patch cadence **[S, secondary]** |
| Latest releases | 2.4.9 (12 May 2026); 2.4.8-p5 (12 May 2026); 2.4.10-alpha1 (13 Oct 2026) | Experience League release versions **[V]**; later patches **[U, recheck]** |
| System requirements | 2.4.9: PHP 8.5, MySQL 8.4 or MariaDB 12.3, OpenSearch 3, Valkey 9, RabbitMQ 4.3, Varnish 8, Composer 2.10. 2.4.8: PHP 8.3 or 8.4, MySQL 8.4 or MariaDB 11.4/11.8, OpenSearch 3 (Elasticsearch 8 listed), Valkey 8.1. MySQL 8.0 reached EOS 30 Apr 2026. Redis no longer listed; Valkey replaces it in the tables | Experience League system requirements **[V]** (tables show latest patch per line; recheck) |
| Hyvä | Hyvä Theme free and open source since 10 Nov 2025 (OSL 3.0 / AFL 3.0); Hyvä Checkout, Hyvä Commerce, Hyvä Enterprise and premium support remain paid | hyva.io blog **[V, vendor]** |
| PWA Studio | No deprecation notice; latest release v14.5.2 (3 Nov, year not shown); low activity | GitHub releases **[V]**; status **[U]** |
| Adobe headless direction | Commerce Storefront on Edge Delivery Services with drop-in components (`@dropins/storefront-*`), requiring Catalog Service and Live Search | Experience League storefront docs **[V]** |
| Mage-OS | Community distribution of Magento Open Source; 4.1.0 (1 Dec 2026) based on Magento 2.4.9 | mage-os.org **[V]**; licence **[U]** |

**Who buys:** ecommerce managers, heads of digital and CTOs at established merchants (B2C and B2B) already on Magento 2; agencies needing Magento capacity; merchants inheriting a site from a previous vendor **[A]**.
**Their problems:** unsupported version and PHP; failing PCI scans; security patch backlog; slow Luma front end; 60+ extensions with conflicts; upgrade fear; vendor who left; OpenSearch and Valkey moves; checkout and integration bugs **[A]**.
**What they search:** "magento development services", "magento 2 upgrade service", "magento support and maintenance", "hyva theme development", "adobe commerce development", "magento security patch" **[V, SERP scan]**.
**Objections:** "Upgrade will break extensions"; "Is Magento worth keeping?"; "Adobe licence cost"; "cheap upgrade offers exist" **[A]**.

## 3. Integrations buyers ask about (all platforms)

ERP (SAP S/4HANA and Business One, Microsoft Dynamics 365, Oracle NetSuite, Odoo), PIM (Akeneo, Pimcore), payments (Stripe, Adyen, Mollie, Braintree/PayPal, Razorpay for India), tax (Avalara), search (OpenSearch, Algolia, Typesense, Meilisearch), OMS and WMS, shipping carriers, CRM and marketing (Salesforce, HubSpot, Klaviyo), CMS for content (Drupal, Payload, Contentful, Sanity). Listed as categories buyers raise **[A]**; page copy names integration categories and only names a product where its official docs confirm it.

## 4. Competitors

From a delegated scan on 7 Dec 2026 (US-based search tool; directional). Prices are vendor-stated.

| Firm | HQ | Platforms | Positioning (quoted) | Offers / models | Pricing signal | Proof style |
|---|---|---|---|---|---|---|
| SpaceParrots | Germany | Vendure | "Vendure Agency & Development - Official Vendure Partner from Germany" **[V]** | Builds, plugins, migration, workshops | Timelines: MVP 8 to 12 weeks, migrations 3 to 6 months **[V]** | Official partner, case study with user numbers **[S]** |
| Pinelab | Netherlands | Vendure | "ECOMMERCE SOFTWARE. YOURS TO KEEP." **[V]** | Sprints, code reviews, workshop, performance diagnosis | EUR 3,000 per 2-week sprint; EUR 135/hr reviews; EUR 1,800 workshop **[V]** | Core contributor, open-source plugins **[V]** |
| PowerGate Software | Vietnam [A] | Vendure + general | "Vendure Developer at PowerGate" **[V]** | Build, plugins, migration, maintenance; dedicated team or fixed price | None | ISO, Clutch; no partner badge **[V]** |
| Elogic Commerce | Estonia | Medusa, Magento | "Medusa.js development company for B2B and B2B2C commerce" **[V]** | Discovery with written estimate, Medusa 1 to 2 upgrades, support SLA (critical 48h) | USD 50 to 99/hr **[V]** | Metrics case study **[S]**, Clutch 5.0 |
| Focus Reactive | Netherlands | Medusa | "Composable commerce for teams that need ownership" **[V]** | Builds, migration from Magento/Shopify/Woo, support | Form budget bands EUR 5k to 100k+; 8 to 16 week builds **[V]** | Official partner; "100% code and infrastructure ownership" **[S]** |
| Rigby | Poland | Medusa | "Complex ecommerce & marketplace platforms. Launched in days." **[V]** | Fixed-scope 30-day migration, PoC builds | TCO claims **[S]** | Metric-heavy case studies **[S]** |
| Netguru | Poland | Medusa + many | "Build the Future of Composable, Developer-First Commerce" **[V]** | Discovery, migration, team augmentation | 8 to 14 week builds **[V]** | General metrics, no Medusa case **[V]** |
| Webkul | India | Medusa, Magento, Hyvä | "Launch modern headless eCommerce platforms with Medusa development services" **[V]** | Builds, support; dedicated, hourly, fixed | None | Adobe Silver, CMMI 3, ISO 27001 **[V]** |
| RW Infotech | Not stated | Medusa | "Custom Medusa.js Development for Growing Online Stores" **[V]** | Build, migrate, support | None | "20+ projects" **[S]** |
| Mageplaza | Vietnam / US | Magento, Hyvä | "Get your Magento website upgraded to the latest version." **[V]** | Upgrades, support tiers, Hyvä | Upgrade from USD 699 (3 to 5 days); support from USD 299/month **[V]** | Adobe Silver, Hyvä Bronze, published response SLA **[V]** |
| MageComp | Not stated | Magento, Hyvä | "Upgrade Made Easy" **[V]** | Upgrades, Hyvä; fixed, hourly, dedicated | Dedicated developer 160 h/month USD 2,400 to 4,800 **[V]** | Adobe certifications **[V]** |
| Meetanshi | India [A] | Magento, Hyvä | "#1 Magento Upgrade Services provider" **[S]** | Upgrades, Hyvä | Hyvä "less than 7 weeks" **[V]** | Hyvä Silver, Trustpilot **[V]** |
| Codilar | India [A] | Adobe Commerce, headless | "Build Faster Experiences. Scale Without Limits." **[V]** | Free technical assessment, SLA support | Builds 8 to 16 weeks **[V]** | ISO; case section empty **[V]** |
| Aureate Labs | US/India [U] | Magento, Hyvä | **[U]** | Hyvä builds | Hyvä build USD 13,700 to 17,850 at USD 25/hr (Feb 2024 blog) **[V, dated]** | **[U]** |
| Magebit | **[U]** (403) | Magento, Hyvä | "most-certified Hyvä agency" **[S, snippet]** | Support, Hyvä | **[U]** | Adobe Gold **[S]** |

Patterns: partner badges and Clutch ratings carry most of the proof; metric claims are self-reported; Magento offers are price-led ("from USD 699"); Medusa and Vendure firms sell builds and migrations, rarely support; nobody sells a priced diagnostic with a written result; nobody publishes a dated Magento support calendar for the buyer's own version.

### Gaps we can own honestly

1. **Fixed-scope diagnostic with a written report** per platform (Vendure architecture and licence review, Medusa v2 readiness review, Magento upgrade and health audit). Estimated durations, no invented prices.
2. **Dated upgrade planning:** Magento support end dates and PHP EOL turned into a plan per version; Vendure Admin UI to Dashboard; Medusa v1 to v2.
3. **Ownership and exit:** code in the client's repository, infrastructure in their account, documented handover. Few say it; none on the Magento side.
4. **Platform-neutral replatforming checklist** (the lead magnet) that does not sell a platform.
5. **Senior, AI-assisted delivery stated plainly,** with review steps, and estimates labelled.
6. **One partner across TypeScript and PHP commerce,** plus DevOps, hosting and data, without comparing platforms on any page.

What we must not claim: partner status with Vendure, Medusa, Adobe or Hyvä; Adobe certifications; client logos or metrics.

## 5. Keyword map rows

Volumes: **no public source showed search volume for any of these keywords. All volume is unverified.** Intent is from SERP composition on 7 Dec 2026 (US search tool, directional).

| Page | Primary keyword | Secondary keywords | Intent | SERP notes |
|---|---|---|---|---|
| `/services/commerce` | headless commerce development | ecommerce development services; open source ecommerce development; commerce platform engineering; ecommerce replatforming | Commercial investigation, mixed informational | Platform-vendor guides dominate "headless commerce development" and "ecommerce replatforming"; hub supports the leaves rather than ranking alone |
| `/services/commerce/vendure` | vendure development company | vendure agency; vendure developers; vendure plugin development; vendure b2b ecommerce; vendure dashboard migration | Commercial | Few agency pages; Vendure's own pages and directories rank. Low competition **[A]** |
| `/services/commerce/medusa` | medusa js development agency | medusa js development company; hire medusa js developer; medusa v2 migration; medusa marketplace development; medusa b2b | Commercial; "medusa v2 migration" informational | Agency pages and directories; v2 migration returns docs only (gap) |
| `/services/commerce/magento` | magento development services | magento 2 upgrade service; magento support and maintenance; hyva theme development; adobe commerce development; magento security patches | Commercial, transactional for upgrade | Crowded, price-led; "adobe commerce development" returns Adobe docs |
| Lead magnet | ecommerce replatforming checklist | replatforming checklist; ecommerce migration checklist | Informational | Vendor guides, platform-biased (gap for a neutral checklist) |

Comparison terms ("medusa vs vendure", "magento vs ...") are deliberately not targeted.

## 6. Objections and answers

| Objection | Platform | Answer we can give honestly |
|---|---|---|
| "GPL means we must open-source our store." | Vendure | Vendure's FAQ says serving a website is not distribution, and the plugin exception lets your own plugins carry another licence. Changes to the framework itself stay GPLv3. If you distribute software containing Vendure, or want warranty and support, the commercial licence is the route. We explain the options; your counsel decides. |
| "The ecosystem is small." | Vendure | True compared with large platforms. Plugins can override services and strategies without forking, so most needs are met with your own plugins. We keep custom code documented so any TypeScript team can maintain it. |
| "Our Admin UI extensions will break." | Vendure | The Angular Admin UI is unmaintained after July 2026. We inventory extensions and port them to the React Dashboard, with a documented gap list (for example, page tabs). |
| "Medusa is young; is it production-ready?" | Medusa | v2 has shipped since October 2024 and releases are frequent (2.23.x in Dec 2026). Readiness depends on design choices: workflows with compensation, idempotent integrations, tested upgrades. |
| "We are on Medusa v1." | Medusa | v2 is a rewrite, so treat it as a migration with data mapping, not an upgrade. We plan it in phases. |
| "Is RBAC/SSO free?" | Medusa | RBAC, OIDC SSO and audit modules are Enterprise Edition materials requiring a commercial agreement; Medusa Cloud bundles some of them by plan. We check this before design. |
| "Upgrading will break our extensions." | Magento | Usually some will. We audit every extension, remove what you do not use, replace abandoned ones and test checkout end to end before cutover. |
| "Is Magento still worth it?" | Magento | Often yes, if the business case is sound. An audit gives the facts for an upgrade, a front-end rebuild or a wider replatform. We say which. |
| "Others upgrade for a few hundred dollars." | Magento | Small, clean stores can be quick. Most stores with custom code and many extensions are not. We scope from your codebase and label estimates. |
| "You are a small team in India." | All | Senior engineers do the work; time-zone overlap is agreed up front; code, infrastructure and documentation stay with you. [needs owner confirmation of overlap commitment] |

## 7. Date-sensitive facts to recheck before publishing (and quarterly)

- Vendure latest release (3.8.2, 12 Nov 2026), Node.js support (22, 24, 26), Vendure Cloud GA (planned Q1 2027), payments plugin package scope.
- Vendure licence terms and plan names (recheck LICENSE.md and pricing page).
- Medusa latest release (2.23.2, 3 Dec 2026), Node.js minimum (22.22.0), Enterprise Edition module list, v1 support status.
- Adobe Commerce lifecycle dates (page updated 18 Sep 2026), especially the inconsistent 2.4.6 extended-support date, 2.4.9 patch releases, 2.4.10 GA, PHP requirements for 2.4.9 (table lists PHP 8.5 only), Valkey and OpenSearch versions.
- PHP 8.2 EOL (31 Dec 2026) and Cloud enforcement (1 Jun 2027).
- Hyvä licensing (Theme free; Checkout and Commerce paid).
- PWA Studio status.

## 8. Could not verify

- Search volumes for every keyword.
- A formal Medusa v1 end-of-life date.
- Separate Magento Open Source support windows (Adobe publishes Adobe Commerce dates only).
- Mage-OS licence; PWA Studio roadmap; Vendure agency wind-down (snippet only).
- HQ for several competitors (Magebit, Aureate Labs, MageComp, RW Infotech).

## 9. Sources (accessed 7 December 2026)

Vendure
- https://github.com/vendurehq/vendure (README)
- https://github.com/vendurehq/vendure/blob/master/LICENSE.md
- https://github.com/vendurehq/vendure/blob/master/license/license-faq.md
- https://github.com/vendurehq/vendure/releases
- https://vendure.io/blog/license-change-announcement
- https://vendure.io/pricing
- https://vendure.io/partners
- https://docs.vendure.io/guides/getting-started/installation/
- https://docs.vendure.io/current/core/reference/core-plugins/admin-ui-plugin
- https://docs.vendure.io/current/core/extending-the-dashboard/migration
- https://docs.vendure.io/current/community-plugins/stripe-plugin

Medusa
- https://github.com/medusajs/medusa/blob/develop/LICENSE
- https://github.com/medusajs/medusa/blob/develop/ENTERPRISE-LICENSE.md
- https://github.com/medusajs/medusa/releases
- https://github.com/medusajs/medusa/discussions/7195
- https://medusajs.com/blog/v2-release
- https://medusajs.com/pricing/
- https://medusajs.com/experts/
- https://docs.medusajs.com/learn/introduction/architecture
- https://docs.medusajs.com/learn/installation
- https://docs.medusajs.com/resources/commerce-modules
- https://docs.medusajs.com/resources/commerce-modules/payment/payment-provider/stripe

Magento / Adobe Commerce
- https://experienceleague.adobe.com/en/docs/commerce-operations/release/planning/lifecycle-policy
- https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements
- https://experienceleague.adobe.com/en/docs/commerce-operations/release/versions
- https://experienceleague.adobe.com/developer/commerce/storefront/get-started/architecture
- https://github.com/magento/magento2/blob/2.4-develop/LICENSE.txt
- https://github.com/magento/pwa-studio/releases
- https://hyva.io/blog/news/hyva-is-free-open-source.html
- https://mage-os.org/
- https://endoflife.date/magento (secondary; inconsistent with Adobe, not used for dates)

Competitors and pricing signals
- https://spaceparrots.de/en/vendure ; https://pinelab.studio ; https://powergatesoftware.com
- https://elogic.co/services/medusa-js-development-company/ ; https://focusreactive.com/medusajs-expert-agency/ ; https://rigbyjs.com ; https://netguru.com/services/commerce-engines/medusa ; https://webkul.com/medusa-development-services/ ; https://rwit.io/technologies/medusa-js
- https://www.mageplaza.com/services/magento-2-upgrade-service ; https://mageplaza.com/services/magento-2-support-maintenance-services ; https://magecomp.com/services/magento-upgrade-services/ ; https://magecomp.com/services/hyva-theme-development/ ; https://meetanshi.com/hyva-theme-development-service ; https://codilar.com/digital-commerce/headless-ecommerce-development ; https://aureatelabs.com/blog/implement-hyva-theme-in-magento/ ; https://clutch.co/in/developers/medusa-commerce
