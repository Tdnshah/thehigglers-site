# Web hosting hub: content brief

Slug: `services-hosting`. Path: `/services/hosting`. Parent: `services`. Content: `services-hosting.json`. Hero: `editorial`, accent `hosting`, image `art:hosting-hero`. Social preview: `art:og-hosting`. No lead magnet (plans are the conversion). Written 7 December 2026. Research: `docs/gtm/research/hosting.md`.

## Target audience
- Primary: small and mid-sized site owners, developers and freelancers choosing shared hosting or a VPS; teams needing backup or object storage.
- Secondary: agencies and IT managers who arrive here and are better served by managed hosting (routed via `service_directory`).

## Problems addressed
- Unclear which hosting type fits (plan-type explainer before the grid).
- Hidden costs: currency, tax, renewal and overage stated in the grid note and on storage plans.
- "Where is my data?": data centre line on every plan and in the FAQ.
- Support scope confusion: FAQ separates platform support from application support.

## What makes it different
- Specs written down per plan, including backup retention and data centre, not only headline resources.
- Engineers on support; a clear route up to managed hosting for business applications.
- No invented prices, uptime figures or locations: every number is a bracketed owner decision.

## Structure
`service_hero` (editorial) > `card_grid` plan-type explainer (4 cards, last links to managed) > `pricing_plans` (3 groups, 8 plans) > `card_grid` included on every plan > `service_directory` (children: managed hosting) > `faq_section` > `cta_band`.

## Suggested plan structure (owner fills values)
| Group | Plans | Featured |
|---|---|---|
| Shared hosting | Starter, Business, Pro | Business |
| VPS | VPS 2, VPS 4, VPS 8 | VPS 4 |
| Storage | Data storage, Object storage | none |
Rename freely. Remove lines that do not apply; add excluded lines so buyers see limits up front.

## Search intent
- Primary keyword: **web hosting plans** with **vps hosting india** and **shared hosting india** as secondaries (transactional; very competitive, dominated by large hosts).
- Supporting: object storage pricing, s3 compatible object storage india [only if S3 compatibility is confirmed], backup storage.
- Volumes not measured; validate in Search Console or Semrush.

## Conversion action
- Each plan CTA: `/contact-us?service=hosting` (no checkout exists yet).
- Secondary: managed hosting page; FAQ and CTA band "Ask about hosting".

## Owner decisions before publishing (every bracketed value)
- Currency (USD, INR or both), billing periods, renewal prices, tax wording (GST for Indian customers), refund and downgrade policy, fair usage policy link.
- Every plan price, `price_note` and spec line: vCPU, RAM GB, NVMe GB, bandwidth, websites, email accounts, IPv4/IPv6, OS list, snapshot/backup terms, backup frequency and retention days.
- Control panel name; whether staging and CDN are on shared plans.
- Data centre location(s) and infrastructure provider (hero `proof_note`, every plan, FAQ).
- Storage: access method (volume, SFTP, rsync), redundancy, S3 compatibility, included GB/transfer, overage rates, bucket limits.
- Badges "[Most popular]" and "[Recommended]": keep only if true (or replace with neutral wording such as "Good starting point").
- Uptime: state a measured target or SLA with credit terms, or delete that FAQ.
- Migration: free for one site or quoted; whether email is migrated.
- Support channels, hours and time zone; reply time in the CTA band.
- Hero highlight "Daily backups [confirm]": confirm it is true on every plan, or replace.
- Sign-up KYC process to meet the CERT-In directions (confirm with counsel).

## Implementation notes
- Store decision: store.thehigglers.com has no products and is positioned as a multi-seller marketplace, so plan CTAs go to the enquiry form. If a hosting checkout is added later, replace each `cta_href` with its order URL. Do not guess URLs.
- `#plans` anchor: hero CTA and plan-type cards link to `#plans`. The `pricing_plans` block must render `id="plans"` (first instance), or change these links.
- Suggest passing the plan name to the form (for example `/contact-us?service=hosting&plan=vps-4`) if the form can store it in `context`; not used yet because the form does not read a `plan` parameter.
- Top-level `summary` is the new page field used by `service_directory` cards on `/services`.
- `service_directory` with `source: children` shows managed hosting automatically; `variant: feature` suits a single child.

## Sources
See `docs/gtm/research/hosting.md` (accessed 7 December 2026). Key facts used: CERT-In Directions of 28 April 2022 on validated subscriber details for VPS and cloud providers (https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf); market plan structures from Hostinger India, Hetzner, DigitalOcean Spaces, Cloudways, Kinsta and Pantheon pricing pages.
