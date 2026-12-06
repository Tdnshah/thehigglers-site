# Content clusters (6 December 2026)

Rules: commercial intent first, realistic ranking (long-tail, Drupal-attached), every article links to one service page and carries one CTA. Keyword volumes unmeasured (see `KEYWORD_MAP.md`). Funnel: TOFU awareness, MOFU consideration, BOFU decision. Priority: P1 next 30 days, P2 30 to 60, P3 60 to 90+.

CTAs used: **Review** = Drupal 11 readiness review; **Checklist** = gated upgrade checklist; **Brief** = newsletter; **Call** = scoping call; **Pilot** = AI-in-CMS pilot enquiry.

## Existing posts

| Post | Cluster | Status | Action |
|---|---|---|---|
| Drupal 10 End of Life: What to Do Before 9 December 2026 | Drupal | Covers D1 | Refresh 10 Dec: retitle "Drupal 10 End of Life: What to Do Now", add post-EOL section, featured image, link to `/drupal-migration` |
| Drupal 10 to 11 Upgrade Checklist | Drupal | Covers D2 | Refresh: 11.4 target, featured image, gate a PDF version (Checklist) |
| Drupal 7 to 11: Migrate or Rebuild? | Drupal | Covers D4 | Refresh: featured image, cost ranges section (labelled), link to migration page |
| SA-CONTRIB-2026-346 OpenID Connect | Drupal | Covers security format | Keep; link to support page; template for "Drupal Security Brief" series |
| Drupal CMS vs Payload CMS | Payload | Covers P2 partially | Refresh: shorten description to ≤155, add Strapi row, link to Payload page |
| When Does a Headless CMS Make Sense? | Payload | Covers P5 partially | Refresh: shorten description, link to Payload and Drupal pages |
| What Is a Software Factory? / Open-Source Software Factory Tools | AI | On-strategy (AI engineering for delivery) | Keep; add link to `/ai-engineering`; candidate for a "factory for Drupal teams" spin-off (A6) |
| Can Inkling 2 Power a Software Factory? | AI | Off-strategy (single-model news, unverified, dated) | Keep live, no promotion, no further model-news posts; add a dated note and link to A6 |
| Laravel Rust vs Loco | none | Off-strategy (not a practice we sell) | Keep live (it earns some traffic and is accurate), exclude from newsletter and Planet Drupal; no follow-ups |
| Kubernetes Bible review | DevOps | Thin (534 words), weak intent | Keep; later fold into a DevOps reading list or expand with "what we use for Drupal" |

## Cluster 1: Drupal (hub: `/drupal-migration`, `/drupal-support-maintenance`, `/drupal-development`)

**D1. Drupal 10 End of Life: What to Do Now** (exists, refresh) | Intent I/C | CTOs, site owners | KW: drupal 10 end of life | Supp: drupal end of life dates, drupal 10 eol, drupal 10 support ends | H2: What ended on 9 December; Risks of staying (factual); Your four options; Upgrade target: 11.4 or 12; Acquia and host timelines; 30-day plan | Service: migration | Links: D2, D3, D4, support | CTA: Review | TOFU/MOFU | P1

**D2. Drupal 10 to 11 Upgrade Checklist** (exists, refresh) | I | Tech leads | KW: drupal 10 to 11 upgrade checklist | Supp: upgrade status drupal 11, drupal rector, drupal 11 requirements | H2s as now plus "11.4 vs 12 target" | Service: migration | Links: D1, D3, devops | CTA: Checklist | MOFU | P1

**D3. How Much Does a Drupal 10 to 11 Upgrade Cost?** | C | CTOs, PMs, procurement | KW: drupal 11 upgrade cost | Supp: drupal upgrade price, drupal migration cost, drupal 11 migration | H2: Short answer (ranges, labelled); What drives cost; Three example scopes; What a fixed-fee review gives you; How to compare quotes | Service: migration | Links: D1, D2, D4 | CTA: Review | BOFU | P1

**D4. Drupal 7 to 11: Migrate or Rebuild?** (exists, refresh) | C | CTOs, architects | KW: drupal 7 to 11 migration | Supp: drupal 7 migration cost, drupal 7 rebuild | Add H2: "Budget ranges and timelines (estimates)" | Service: migration | Links: D3, D6 | CTA: Call | MOFU | P2

**D5. Drupal Support and Maintenance: What a Good Plan Includes** | C | Marketing/platform leads, PMs | KW: drupal maintenance plan | Supp: drupal support services, drupal security updates, drupal support sla | H2: What "maintenance" actually covers; Security advisory response; Monthly vs annual tasks; SLAs that matter; Taking over from another agency; Cost ranges | Service: support | Links: SA post, D1, D7 | CTA: Call | BOFU | P1

**D6. Drupal Migration Without Losing SEO: A Cutover Checklist** | C/I | Marketing leads | KW: drupal migration seo | Supp: preserve urls drupal migration, redirects drupal 7 to 11 | H2: What breaks rankings; URL and redirect mapping; Metadata and schema; Launch-day checks; 30-day monitoring | Service: migration | Links: D4, payload P3 | CTA: Checklist | MOFU | P2

**D7. Taking Over a Drupal Site From Another Agency: The First 30 Days** | C | CTOs, PMs | KW: take over drupal site | Supp: drupal site audit, drupal handover checklist | H2: Access and ownership; Code and contrib audit; Security baseline; Quick wins; What to ask the old vendor | Service: support | Links: D5, D2 | CTA: Review | BOFU | P2

**D8. Drupal Security Brief (monthly series)** | I | Tech leads | KW: per advisory (e.g. "SA-CONTRIB-2026-xxx") | H2: What is affected; Check; Mitigate; Upgrade; Signs of misuse | Service: support | Links: D5 | CTA: Brief | TOFU | P2 (ongoing, only for advisories with real impact)

## Cluster 2: Payload CMS (hub: `/payload-cms-development`)

**P1. Migrating From Drupal to Payload CMS: A Practical Plan** | C | CTOs, architects | KW: migrate drupal to payload cms (GSC query) | Supp: drupal to payload migration, payload cms migration | H2: When it makes sense (and when not); Mapping content types to collections; Users, media, redirects; Export options (JSON:API, Migrate source); Cutover; Effort ranges | Service: payload | Links: P2, D6 | CTA: Call | BOFU | P1

**P2. Drupal CMS vs Payload CMS** (exists, refresh) | C | Decision makers | KW: payload cms vs drupal | Service: payload, drupal-development | CTA: Call | MOFU | P1

**P3. Payload CMS vs Strapi vs Directus for Content Teams** | C | Tech leads | KW: payload cms vs strapi | Supp: payload vs directus, best headless cms for next.js | H2: Data model; Editor experience; Hosting and DB; Licensing and SSO; Which fits which team | Service: payload | Links: P2, P5 | CTA: Call | MOFU | P2

**P4. Payload CMS Hosting: Self-Hosting on Your Own Cloud** | I/C | Architects, DevOps | KW: payload cms self hosting | Supp: payload cms deployment, payload docker | H2: Options; Database choices (verify current docs); Media storage; CI/CD; Costs | Service: payload, devops | Links: V3 | CTA: Call | MOFU | P2

**P5. When Does a Headless CMS Make Sense?** (exists, refresh) | I | Product owners | KW: when to use headless cms | Service: payload | CTA: Brief | TOFU | P2

**P6. Payload CMS for Enterprise: What to Check Before You Commit** | C | CTOs, procurement | KW: payload cms enterprise | Supp: payload cms security, payload access control | H2: Access control; Audit and versioning; SSO; Support model; Long-term maintenance | Service: payload | Links: P3 | CTA: Call | BOFU | P3

**P7. WordPress to Payload CMS Migration** | C | Marketing leads | KW: wordpress to payload migration | H2: Why teams move; Content mapping; SEO; Effort | Service: payload | Links: P1, D6 | CTA: Call | BOFU | P3

## Cluster 3: DevOps and cloud (hub: `/devops-cloud-engineering`)

**V1. CI/CD for Drupal With GitHub Actions: A Working Pipeline** | I/C | Tech leads | KW: drupal github actions | Supp: drupal ci/cd pipeline, drupal deployment drush | H2: Pipeline stages; Composer and config import; Tests; Deploy and rollback; Secrets | Service: devops | Links: D2, V2 | CTA: Call | MOFU | P1

**V2. Moving Drupal Off a Managed Host: Planning the Move** | C | CTOs | KW: migrate drupal hosting | Supp: move drupal off acquia, drupal hosting migration | H2: Why teams move; What you lose and gain; Dependencies; Cutover; Cost comparison method | Service: devops | Links: D1 (Acquia EOL), V3 | CTA: Call | BOFU | P2

**V3. Running Drupal in Containers in Production** | I | Architects | KW: drupal docker production | Supp: drupal kubernetes | H2: Image build; Files and state; Cron and queues; Scaling; Monitoring | Service: devops | Links: Kubernetes Bible review, V1 | CTA: Brief | MOFU | P2

**V4. Drupal Performance: Finding and Fixing Bottlenecks** | I/C | Platform leads | KW: drupal performance optimisation | Supp: drupal core web vitals, drupal caching | H2: Measure first; Cache layers; Database; Front end; Hosting | Service: devops, support | Links: D5 | CTA: Review | MOFU | P2

**V5. Zero-Downtime Drupal Deployments** | I | Tech leads | KW: drupal zero downtime deployment | H2: Config, DB updates, maintenance mode trade-offs; Blue/green; Rollback | Service: devops | Links: V1 | CTA: Call | MOFU | P3

**V6. Infrastructure as Code for Drupal and Payload** | I | Architects | KW: terraform drupal | H2: What to codify; Environments; Secrets; Drift | Service: devops | Links: V3, P4 | CTA: Brief | MOFU | P3

## Cluster 4: AI engineering (hub: `/ai-engineering`)

**A1. Drupal AI Module: What It Does and How to Set It Up Safely** | I/C | Tech leads, transformation leads | KW: drupal ai module | Supp: drupal ai agents, drupal ai providers | H2: What the AI module provides; Providers and data boundaries; Agents framework; Security status of contrib; First workflow | Service: ai-engineering | Links: A2, D development | CTA: Pilot | MOFU | P1

**A2. Five AI Workflows Worth Building in a Drupal Site (and Three to Avoid)** | C | Marketing/platform leads | KW: ai content workflows drupal | Supp: ai tagging drupal, ai translation drupal | H2: Tagging; Summaries; Translation QA; Alt text drafts; Site search with RAG; What not to automate; How to measure | Service: ai-engineering | Links: A1, A3 | CTA: Pilot | MOFU | P1

**A3. RAG Over Your Website Content: Architecture and Costs** | C | Architects | KW: rag over website content | Supp: rag chatbot drupal, rag development | H2: When RAG beats search; Indexing CMS content; Access control; Evaluation; Running costs | Service: ai-engineering | Links: A2, V3 | CTA: Call | BOFU | P2

**A4. AI Agents in a CMS: Guardrails Before Go-Live** | C | CTOs | KW: ai agent guardrails | Supp: ai agents governance | H2: Permissions; Human review; Logging; Rollback; Who owns it | Service: ai-engineering | Links: A1 | CTA: Pilot | MOFU | P2

**A5. Measuring an AI Workflow: Before and After** (needs a real internal example) | C | Transformation leads | KW: measure ai roi content operations | H2: Baseline; What we measured; Results; Cost; What we would change | Service: ai-engineering | Links: A2 | CTA: Pilot | BOFU | P3

**A6. A Software Factory for Drupal Teams** (spin-off of existing posts) | I/C | Tech leads, agencies | KW: ai coding agents drupal | Supp: software factory drupal | H2: The loop; Checks Drupal needs (phpcs, phpstan, tests); Review gates; Where it fails | Service: ai-engineering, devops | Links: software factory posts, V1 | CTA: Call | MOFU | P2

## Publishing cadence
Assumption: 1 article a week plus 1 refresh a week for 12 weeks. P1 items (D1 to D3, D5, P1, P2, V1, A1, A2) cover weeks 1 to 6. Each article: featured image with alt text, Article schema, one service link in the first third, one CTA block, added to RSS (Drupal items only to Planet Drupal).
