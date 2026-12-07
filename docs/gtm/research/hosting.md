# Hosting research (7 December 2026)

Scope: self-serve hosting plans (shared, VPS, data storage, object storage) on `/services/hosting` and managed hosting for client applications on `/services/hosting/managed`. Prepared for the owner, who sets real plans and prices in the CMS. Nothing here is a price or SLA commitment.

## 1. What exists today

- **thehigglers.com (live homepage):** lists "Web Hosting & Cloud VPS" as a service with sub-items "Shared hosting", "VPS", "Data Storage", "Object Storage". Its "Explore" link goes to `/contact-us`. The Cloud and DevOps card mentions "application hosting". The nav has "Shop" linking to `https://store.thehigglers.com`, and a homepage section "Meet The Higglers Store" describes a "shared marketplace where customers can discover independent sellers".
- **store.thehigglers.com:** shows "No products yet. Please check back soon." No hosting products, prices, product URLs or data-centre information. Navigation only: `/shops`, `/catalogue`, `/contact`, `/cart`, `/login`. The store platform is not identifiable from the public page.
- **Conclusion for the pages:** hosting is not sold through the store today, and the store is positioned as a multi-seller marketplace, not a hosting checkout. Plan CTAs therefore point to `/contact-us?service=hosting`. If the owner later sells plans through a billing system (for example a hosting billing panel or the store), swap each plan's `cta_href` for its order URL and set `new_tab` as needed. Do not guess URLs.

## 2. How reputable providers structure plans (structure only, no copying)

| Provider (type) | Plan families | What each card compares | Billing and price display | Backups / SLA wording seen |
|---|---|---|---|---|
| Hostinger India (shared) | 3 shared tiers + cloud tier | Websites allowed, SSD/NVMe GB, free domain, email mailboxes, backup frequency, CDN, support | Monthly equivalent of a long upfront term; separate renewal price; "30-day money-back guarantee"; "Unlimited" under a fair usage policy | Weekly backups on lower tiers, daily on top tier |
| Hetzner Cloud (unmanaged VPS) | Shared vCPU (cost-optimised, regular), dedicated vCPU | Positioned by CPU load; specs in the configurator; firewalls, private networks, API, Terraform | "From" monthly prices, excluding VAT | Not on the overview page |
| DigitalOcean Spaces (object storage) | One subscription | Base includes 250 GiB storage + 1 TiB outbound transfer; per-GiB overage; S3-compatible; built-in CDN | USD 5/month base, usage invoiced monthly | Not applicable |
| Cloudways (managed cloud) | Flexible (choose cloud), Autonomous (autoscaling WordPress), Velocity (Node.js), managed agents | vCPU, RAM, NVMe GB, bandwidth TB; free migration; staging; firewall; Redis; monitoring | Hourly billing on Flexible; add-ons for CDN, malware protection, advanced support, email | 99.9% uptime SLA stated only on Autonomous; email sold as an add-on |
| Kinsta (managed application/WordPress) | Business, Agency, Enterprise | Sites, visits or bandwidth, CDN GB, staging, "unlimited free migrations" | USD, excluding tax, monthly or annual | Daily backups, 14-day retention (Business); "99.9% uptime guaranteed", Enterprise "up to 99.99%" |
| Pantheon (managed Drupal/WordPress) | Workspace tiers + per-site plans | Visits, domains, app containers, dev/test/live, backups, CDN, HTTPS, support level | Monthly or annual per site | 99.9% SLO on standard plans; 99.95% SLA only on top tier |
| Liquid Web (managed servers) | Managed VPS, dedicated, cloud | Defines managed as OS patching, monitoring and remediation, basic security, hardware and network management, 24/7 support | Not reviewed | "100% network uptime guarantee", credits at 10x downtime |
| E2E Networks (Indian cloud) | Compute, GPU, storage | Regions listed as Delhi NCR and Chennai | Prices exclude 18% GST; hourly compute, monthly storage, 1/3/6/12-month terms | Not reviewed |

Patterns worth copying in structure (not wording):
1. Three tiers per family, the middle one highlighted.
2. Specs as short, scannable lines (vCPU, RAM, NVMe GB, bandwidth), then service lines (backups with retention, SSL, support).
3. Taxes and currency stated once under the grid; renewal price shown when an intro price is used.
4. SLAs are tier-specific and precise: providers distinguish an SLA (credits) from an SLO (target). Many state 99.9% only on higher tiers.
5. Email is often excluded or an add-on on cloud/managed products; shared hosting bundles it.
6. Migration help is a standard sweetener ("free migration"); terms vary and are often limited.

## 3. Recommended plan structure for the owner

Use the `pricing_plans` block, `layout: cards`, `columns: 3`, groups render as tabs. Eight plans fit within the 12-plan limit and leave room to grow.

| Group | Plans | Lines to fill (one per line in `features`) | Suits |
|---|---|---|---|
| Shared hosting | Starter, Business (featured), Pro | Websites, NVMe GB, monthly bandwidth, email accounts, backups (frequency, retention), free SSL, control panel name, PHP versions, data centre | Brochure sites, small CMS sites, landing pages |
| VPS | VPS 2, VPS 4 (featured), VPS 8 | vCPU, RAM GB, NVMe GB, bandwidth TB, IPv4/IPv6, root access, OS choices, snapshots or backups, data centre | Developers and teams that manage their own server, or apps that outgrow shared hosting |
| Storage | Data storage, Object storage | GB included, transfer included, overage rate, access method (attached volume / S3-compatible API [confirm]), redundancy, data centre | Backups, media libraries, file archives, application assets |

What to state about backups (per plan): frequency, retention in days, where copies are stored (same or different location), whether restores are self-serve, and whether restores cost extra.

What to state about uptime: only a figure the owner can measure and credit. Prefer "target" (SLO) wording for self-serve plans until monitoring history and a credit policy exist. Put SLA credits in a separate Terms document and link it.

Other decisions to make before publishing: currency (USD, INR or both), tax line (GST for Indian customers), billing periods and renewal pricing, refund policy, fair usage policy, data-centre location(s) and the upstream infrastructure provider, control panel, whether VPS is self-managed only (recommended, with managed hosting as the upgrade).

## 4. Managed hosting: included vs excluded (market pattern)

- Typically included: server provisioning and hardening, OS and web stack patching, monitoring and alert response, backups and restore, SSL, firewall, performance tuning, scaling advice, migration in, a support channel with response targets.
- Typically optional: CDN/WAF, staging environments, out-of-hours on-call, compliance evidence packs, multi-region or failover, application updates (CMS core and modules).
- Typically excluded: application code changes and feature work, third-party SaaS outages, email hosting (often an add-on), content changes, issues caused by client code deployed outside the agreed pipeline.
- Liquid Web's own page leaves the application-level boundary vague; this is a common buyer complaint. Our page makes the boundary explicit with a scope table.

## 5. India-specific considerations (sourced)

- **CERT-In Directions, 28 April 2022 (section 70B(6), IT Act):** service providers, data centres and body corporates must report listed cyber incidents to CERT-In "within 6 hours of noticing"; enable logs of ICT systems and keep them "for a rolling period of 180 days ... within the Indian jurisdiction"; data centres, VPS providers and cloud service providers must register validated subscriber information (names, period of hire, IPs allocated, email, contact details) and keep it "for a period of 5 years". Implication: self-serve VPS and storage sign-ups need KYC-style validated customer details, and logging must be designed in. Owner to confirm compliance process with counsel.
- **DPDP Act 2023 and DPDP Rules 2025:** PIB states the Rules were notified on 14 November 2025 (the Gazette notification G.S.R. 846(E) is dated 13 November 2025) with "an eighteen-month period for phased compliance". Security safeguards are a core principle. Cross-border transfer conditions may be set by the Central Government. Implication: as a host we act mainly as a data processor for client sites; offer a data processing agreement and a clear statement of where data is stored. Recheck before publishing: effective dates and any notified transfer restrictions.
- Do not claim "DPDP compliant hosting". Say data location is stated per plan and a DPA is available [owner to confirm].

## 6. Keywords (volumes not measured; validate in Search Console or Semrush)

| Keyword | Intent | Page | Notes |
|---|---|---|---|
| web hosting india | Transactional, very competitive | /services/hosting | Large hosts dominate; target long tail first |
| vps hosting india | Transactional | /services/hosting | Needs a stated Indian data centre to compete |
| shared hosting plans | Transactional | /services/hosting | |
| object storage pricing / s3 compatible object storage india | Commercial | /services/hosting | Only if S3 compatibility is confirmed |
| managed hosting for drupal | Commercial | /services/hosting/managed | SERP: Acquia, InMotion, drupal.org/hosting directory |
| managed vps hosting | Commercial | /services/hosting/managed | |
| managed cloud hosting for agencies | Commercial | /services/hosting/managed | SERP: Cloudways, 20i, listicles; white-label angle |
| managed hosting for node js apps / next.js hosting managed | Commercial | /services/hosting/managed | |
| website migration to new host | Informational/commercial | /services/hosting/managed (FAQ) | |

Consider listing on the drupal.org hosting directory once managed hosting is live (the directory notes it does not endorse providers).

## 7. Objections and how the pages answer them

| Objection | Answer on page |
|---|---|
| "Small company, will my site be up?" | Monitoring, alerting, documented incident process; SLA numbers stated only once decided |
| "Hidden renewal or overage costs" | Note under the grid states currency, tax, billing period, renewal; overage lines on storage plans |
| "Migration will break things / cause downtime" | Migration steps with a rehearsal, DNS TTL lowering and rollback |
| "Where is my data?" | Data centre line on every plan; FAQ |
| "Lock-in" | You keep backups, access and runbook; monthly terms after minimum |
| "Who handles the application?" | Explicit scope table (included / optional / excluded) |
| "Support in my time zone?" | Support hours stated with time zones [owner to set] |
| "Is email included?" | Plan lines say so per plan |

## Sources (accessed 7 December 2026)

- thehigglers.com homepage (read-only): https://thehigglers.com
- store.thehigglers.com (read-only): https://store.thehigglers.com
- Hostinger India web hosting: https://www.hostinger.com/in/web-hosting
- Hetzner Cloud: https://www.hetzner.com/cloud
- DigitalOcean Spaces pricing: https://www.digitalocean.com/pricing/spaces-object-storage
- Cloudways pricing: https://www.cloudways.com/en/pricing.php
- Kinsta plans: https://kinsta.com/plans/
- Pantheon pricing: https://pantheon.io/plans/pricing
- Liquid Web managed hosting: https://www.liquidweb.com/managed-hosting/
- E2E Networks (search result summary of pricing page; verify): https://www.e2enetworks.com/pricing
- drupal.org hosting directory: https://www.drupal.org/hosting
- CERT-In Directions under section 70B(6), 28 April 2022 (PDF, primary): https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
- PIB explainer "DPDP Rules, 2025 Notified", 17 November 2025 (PDF, primary): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf
- MeitY DPDP Rules 2025 page: https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa
- Agency hosting SERP sample: https://www.cloudways.com/en/hosting-for-agencies.php , https://www.20i.com/agency-hosting
