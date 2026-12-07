# Magento development: page brief

Page: `/services/commerce/magento` (slug `commerce-magento`, parent `services-commerce`, content: `commerce-magento.json`). Facts checked 7 December 2026.

## Audience and trigger

- Primary: ecommerce managers, heads of digital and CTOs at merchants already running Magento 2 (Open Source or Adobe Commerce), B2C and B2B. Secondary: merchants who inherited a store from a previous vendor; agencies needing Magento capacity.
- Buying trigger: the dated support calendar. 2.4.6 is past standard support, PHP 8.2 ends on 31 December 2026, 2.4.7 ends on 31 May 2027 and Adobe stops maintaining Cloud environments on unsupported versions from 1 June 2027. Built like `drupal-migration.json`: dates first, "find your version", objections, staged process, audit as the entry offer.
- Not a platform comparison. The page never compares Magento with Vendure or Medusa; the "upgrade, rebuild the front end, or move" section is a decision the audit informs, and moving is pointed at the neutral checklist.

## Search intent

- Primary keyword: **magento development services** (commercial).
- Secondary: magento 2 upgrade service; magento support and maintenance; hyva theme development; adobe commerce development; magento security patches; magento 2.4.6 end of life; php 8.2 end of life magento.
- Volumes unverified (no public source). SERP is crowded and price-led ("upgrade from USD 699"); we compete on dated planning, written audit and ownership, not price.

## Conversion

- Primary: project enquiry for an upgrade and health audit (`form_section`, `service: commerce`, CTAs to `#enquiry`). Siblings use `commerce`; there is no Magento-specific service value.
- Secondary: `commerce-replatforming-checklist` lead magnet (`resource-request`).

## Sources (retrieved 7 December 2026)

- Adobe Commerce lifecycle policy (page last updated 18 Sep 2026): 2.4.9 GA 12 May 2026, standard to 31 May 2029; 2.4.8 GA 8 Apr 2025, to 31 May 2028; 2.4.7 to 31 May 2027, extended to 31 May 2028; 2.4.6 standard ended 11 Aug 2026, extended to 31 Aug 2027; PHP 8.2 EOL 31 Dec 2026 tied to PCI for 2.4.6; "Starting June 1, 2027, Adobe will no longer maintain Cloud environments running unsupported Commerce versions"; "PCI compliance is the merchant's responsibility to assess". No Open Source window. https://experienceleague.adobe.com/en/docs/commerce-operations/release/planning/lifecycle-policy
- Adobe system requirements (last updated 13 Oct 2026): 2.4.9 PHP 8.5, OpenSearch 3, Valkey 9; 2.4.8-p5 PHP 8.3/8.4; 2.4.7-p10 PHP 8.2/8.3; 2.4.6-p15 PHP 8.1/8.2; Redis not supported on 2.4.6/2.4.7 tables (Valkey 8.1); "MySQL 8.0 reached End of Support (EOS) on April 30, 2026." https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements
- Adobe release versions (last updated 14 Oct 2026): latest 2.4.9, 2.4.8-p5, 2.4.7-p10, 2.4.6-p15 (all 12 May 2026), 2.4.10-alpha1 (13 Oct 2026). https://experienceleague.adobe.com/en/docs/commerce-operations/release/versions
- php.net supported versions: PHP 8.2 security to 31 Dec 2026; 8.3 to 31 Dec 2027; 8.4 to 31 Dec 2028; 8.5 to 31 Dec 2029. https://www.php.net/supported-versions.php
- Hyvä Theme free and open source since 10 Nov 2025 (from `docs/gtm/research/commerce.md`, not re-fetched): https://hyva.io/blog/news/hyva-is-free-open-source.html
- Buyer problems, objections and competitors: `docs/gtm/research/commerce.md` sections 2.3, 4, 6.

## Recheck before publishing

- All lifecycle dates, especially 2.4.6 extended support (research noted the page contradicted itself; on 7 Dec 2026 the table read 31 Aug 2027).
- Whether 2.4.9 patches or 2.4.10 GA have shipped (would add a proof point and change the "find your version" advice).
- PHP support for 2.4.9 (table lists 8.5 only) and 2.4.8 (8.3, 8.4).
- PHP 8.2 EOL (31 Dec 2026). After that date, reword the 2.4.6 card and FAQ from future to past tense.
- The "Each release gets three years of standard support" FAQ line.

## Open questions for the owner

1. Is the upgrade and health audit a real offer at 1 to 2 weeks (estimate)? Durations for upgrades (3 to 8 weeks) and Hyvä builds (6 to 12 weeks) are estimates to confirm.
2. Do we take on Adobe Commerce on Cloud projects (needs client-side Adobe access), or Open Source and self-hosted only?
3. Should Magento get its own enquiry `service` value (e.g. `commerce-magento`) for lead routing? Currently `commerce`, as on the siblings.
4. Is the managed hosting page ready to accept Magento stacks (PHP, OpenSearch, Valkey, RabbitMQ, Varnish)? The related link implies it.
5. Hyvä Checkout and other paid Hyvä products are not mentioned; confirm whether we deliver them.
6. No partner or certification claims are made (none verified). Confirm this stays so.
