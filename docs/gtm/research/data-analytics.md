# Research: Data and analytics practice (7 December 2026)

Scope: category hub `/services/data-analytics` and five tool pages (Apache Superset, Metabase, Power BI, Looker and Data Studio, Tableau). Inputs for `docs/gtm/pages/services-data-analytics.json` and the five `data-*.json` pages. Labels: **[V]** verified on a primary source on 7 Dec 2026, **[V2]** verified via secondary reporting or search snippets of the primary page (primary fetch blocked), **[S]** self-reported by the company named, **[A]** our inference, **[U]** could not verify.

## 1. Conclusions first

1. **Sell outcomes the buyer already feels, per tool.** Each tool has a distinct buyer and trigger: Superset and Metabase buyers are product and engineering teams (embedding, open source, cost per viewer); Power BI buyers are Microsoft-centric enterprises facing the Premium P SKU retirement and capacity cost; Looker buyers are Google Cloud teams who chose a governed semantic layer; Tableau buyers are analyst-led organisations with workbook sprawl and slow dashboards. One page per buyer, no comparisons.
2. **The common thread is metric definitions.** Every tool now ships a natural-language or agent feature (Superset 7 work aside, Metabase AI features, Power BI Copilot, Looker Conversational Analytics, Tableau Agent and Tableau Next). Those features answer from the model underneath. Untidy definitions give confident wrong answers. "Get your metrics right first, then add AI" is an honest, AI-forward angle no competitor page studied leads with **[A]**.
3. **Licensing changed in 2025 and 2026 for three of five tools.** Power BI P SKUs are retiring at term end (Fabric F SKUs replace them) and Pro/PPU prices rose on 1 April 2025; Looker Studio was renamed Data Studio on 11 April 2026; Tableau moved to Standard / Enterprise / Tableau+ packaging with Tableau Next bundled in Tableau+. These are real buying triggers and must carry "recheck before publishing" notes.
4. **Embedding is the open-source pages' strongest commercial hook.** Superset (Apache 2.0, embedded SDK with guest tokens and RLS) and Metabase (AGPL; guest embeds with badge in OSS, modular/full-app embedding and row/column permissions in Pro and Enterprise) both solve "analytics inside our product" without per-viewer licences in the open-source case. Licence obligations (AGPL, "Powered by Metabase" badge) are an objection we can answer plainly.
5. **Competitors are mostly generalist BI shops or partner-badged firms.** Indian providers compete on hourly rates (Clutch shows bands from under USD 25/hour) and partner status. Our angle: senior engineers who also build the pipelines, models, hosting and embedding, with a fixed-scope first step and written result. We must not claim partner status or certifications.

## 2. Per-tool findings

### Apache Superset

- **What it is**: open-source BI and data exploration web application (dashboards, no-code chart builder, SQL Lab, semantic layer of datasets and metrics), connects to SQL databases through SQLAlchemy drivers **[V]**.
- **Licence and governance**: Apache License 2.0; Apache Software Foundation top-level project, announced 21 January 2021 **[V]** (news.apache.org).
- **Current version**: 6.1.0 tagged 13 May 2026, marked Latest on GitHub; 7.0.0 in release candidates (rc1 13 Oct, rc2 16 Oct, rc3 19 Nov 2026), RC changelog emphasises security and access-control fixes (public-role RLS applies to anonymous users, embedded guest checks fail closed) **[V]**. 6.0 was described by Preset as the largest visual and architectural overhaul in Superset's history **[S]**. **Recheck before publishing**: 7.0.0 may be final by then.
- **Commercial edition**: Preset (founded by Superset's creator) sells managed Superset: Starter (free, up to 5 users per aggregators), Professional (reported USD 20 to 25 per user per month, changed 4 Nov 2026 per an aggregator), Enterprise (custom; SSO, SCIM, dbt integration, managed private cloud) **[U, aggregator data; preset.io/pricing not fetched]**. Do not quote Preset prices on the page.
- **Embedding**: `@superset-ui/embedded-sdk`; `EMBEDDED_SUPERSET` feature flag; allowed domains set per dashboard; backend fetches a guest token from `/api/v1/security/guest_token/` with a service account that has `can_grant_guest_token`; RLS clauses can be passed in the token request; `GUEST_TOKEN_JWT_SECRET` must be set **[V2]** (superset.apache.org embedding docs, SDK README). Community reports of guest-token RLS regressions across upgrades (4.1.3 to 5.0.0) show upgrade testing matters **[V2, community]**.
- **Typical buyers**: SaaS product teams embedding customer-facing analytics; data teams wanting open-source BI on Postgres, ClickHouse, Druid, Trino, BigQuery, Snowflake; public sector and NGOs avoiding per-seat licences **[A]**.
- **Problems we hear about**: slow dashboards on large tables (needs caching, pre-aggregation, async queries with Celery and Redis), fragile self-hosted installs, upgrades across major versions, multi-tenant RLS, SSO (OAuth, LDAP, OIDC via Flask-AppBuilder), theming **[A, consistent with GitHub discussions]**.

### Metabase

- **What it is**: BI tool with a query builder for non-SQL users, SQL editor, dashboards, models and metrics, and embedding **[V]**.
- **Licence**: Open Source Edition under AGPL; Enterprise Edition binaries under the Metabase Commercial Software License (source available, features need a licence). Embedding iframes from OSS requires AGPL compliance, or compliance with the Embedding License (keep the "Powered by Metabase" badge), or a commercial licence **[V]** (metabase.com/license).
- **Plans (pricing page, 7 Dec 2026)** **[V]**: Open Source free, self-hosted; Starter USD 100/month incl. 5 users then USD 6/user, cloud only; Pro USD 575/month incl. 10 users then USD 12/user, cloud or self-hosted; Enterprise custom, minimum USD 20,000/year. Guest embeds in all plans (badge on OSS and Starter); modular and full-app embedding, white-labelling, SAML/JWT/OIDC/SCIM, row- and column-level permissions only in Pro and Enterprise. **Recheck before publishing.**
- **Versions**: v0.58 (13 Jan 2026, embedded analytics upgrades), v0.59 (5 Mar 2026, "Data Studio" analyst workbench, AI SQL generation in open source), v0.64 (security hardening), v0.65 (October 2026: data apps beta, per-group MCP tool access, AI research across metrics), v0.66 in beta **[V2]**. Security announcement 12 Aug 2026 lists minimum safe patch releases per line **[V2]**. Note "Data Studio" is also Metabase's name for its analyst workbench: avoid confusion with Google's Data Studio in copy.
- **Typical buyers**: startups and scale-ups, product teams adding customer-facing dashboards, operations teams wanting self-serve without a BI team **[A]**.
- **Problems**: self-serve drifting into hundreds of inconsistent questions, slow queries on production databases, choosing the right edition and licence for embedding, SSO and permissions, self-hosting reliability and upgrades **[A]**.

### Power BI

- **What it is**: Microsoft's BI service (Power BI Desktop, service, semantic models, DAX, Power Query), now part of Microsoft Fabric **[V]**.
- **Licences (Microsoft pricing page, 7 Dec 2026)** **[V]**: Free (Desktop only, no sharing), Pro USD 14/user/month (annual), Premium Per User USD 24/user/month, Power BI Embedded and Fabric capacity variable. Pro rose from USD 10 and PPU from USD 20 on 1 April 2025, announced 12 Nov 2024 **[V2]** (Power BI blog via The Register, Neowin).
- **Premium P SKU retirement** **[V]** (Microsoft Learn migration FAQ, updated 23 Nov 2026): Microsoft no longer sells new P SKUs; each P SKU subscription retires at the end of its current agreement term; 30-day grace, throttling from day 31, operations rejected from day 91. Mapping P1→F64 through P5→F1024. On F64 and larger, free-licence viewers can view content; F2 to F32 need Pro or PPU per viewer. Power BI Embedded included with every F SKU. PPU is not retiring. F SKUs support pause/resume, no autoscale. Sovereign clouds keep P SKUs for now. **Recheck before publishing.**
- **Copilot**: needs paid Fabric capacity F2 or higher (or P1+); Pro or PPU alone is not enough; trial capacities not supported **[V2]** (Microsoft Learn Copilot introduction).
- **Embedding**: "embed for your customers" (app owns data) uses a service principal and embed tokens with effective identity for RLS; "embed for your organisation" for licensed users **[V2]** (Microsoft Learn).
- **Typical buyers**: Microsoft 365 and Azure organisations, finance and operations reporting, enterprises with a BI centre of excellence **[A]**.
- **Problems**: slow reports from poor star schemas and DAX, refresh failures and gateway issues, sprawling workspaces and duplicated semantic models, capacity throttling, licence cost after the price rise, P to F migration, RLS errors, deployment pipelines and Git integration **[A]**.

### Looker and Data Studio (formerly Looker Studio)

- **Looker**: Google Cloud's enterprise BI platform built on LookML, a modelling language that defines dimensions, measures, joins and access rules once in Git-versioned projects **[V]**. Google positions Looker as the governed platform "powered by a central semantic model", with agentic and conversational features **[V]** (Google Cloud blog, 11 Apr 2026).
- **Editions**: Looker (Google Cloud core) Standard (smaller teams, under 50 users per docs snippet), Enterprise, Embed; annual commitment, prices via sales; signed embedding only in the Embed edition per docs snippet **[V2]**. Do not quote prices.
- **Embedding**: signed embedding (embed secret, signed URLs via API or Embed SDK), cookieless embed; Conversational Analytics can be embedded **[V2]**.
- **Data Studio**: Google renamed Looker Studio back to Data Studio on 11 April 2026 (blog date shown as 11 Apr in page; search snippet shows 10 Apr). Free edition continues for individual analysis; Data Studio Pro for teams needing AI features and Google Cloud integration; existing reports transferred with no action **[V]**. **Implication**: page title and keywords keep "Looker" as primary; mention "Data Studio (formerly Looker Studio)" once in scope and FAQ for search continuity. Recheck the naming before publishing.
- **Typical buyers**: Google Cloud and BigQuery teams, data teams who want metrics defined as code, SaaS companies embedding governed analytics **[A]**.
- **Problems**: LookML projects grown without structure (duplicated explores, slow PDTs, fan-out joins), Explores users cannot navigate, BigQuery cost from unoptimised queries, embedding and access-filter design, ad-hoc reporting sprawl in Data Studio alongside governed Looker content **[A]**.

### Tableau

- **What it is**: Salesforce-owned visual analytics platform: Tableau Desktop, Prep, Tableau Cloud (SaaS) and Tableau Server (self-managed) **[V]**.
- **Packaging (tableau.com pricing pages via search, 7 Dec 2026)** **[V2]**: Standard (Creator USD 75, Explorer USD 42, Viewer USD 15 per user per month, billed annually; one Tableau page shows Explorer 70 / Viewer 35, conflicting), Enterprise (Creator 115, Explorer 70, Viewer 35; adds Data Management, Advanced Management), Tableau+ by quote and includes Tableau Next. Capacity-based Viewer access on Tableau Cloud announced in a 30 Sep 2026 blog **[V2]**. Do not quote prices on the page.
- **Tableau Next**: agentic analytics platform on Salesforce Data Cloud with Tableau Semantics as its semantic layer (requires Data Cloud); sold standalone or in the Tableau+ bundle; Concierge (natural-language Q&A) GA in 2026.1 **[V2, vendor marketing]**.
- **Current release**: 2026.3 (Tableau Agent proactive alerts, Agent in Dashboards beta, Data Apps beta on Cloud October 2026, Server GA November 2026) **[V2]**. Tableau help now redirects to docs.salesforce.com **[V]**.
- **Typical buyers**: analyst-led organisations with a community of Creators, a Tableau Server or Cloud site with hundreds of workbooks, a centre of excellence **[A]**.
- **Problems**: slow workbooks (too many marks, live connections to slow sources, heavy LOD and table calcs, oversized extracts), duplicated data sources, site sprawl and stale content, Server upgrades and infrastructure, Server to Cloud moves, licence right-sizing, governance (certified data sources, permissions, row-level security via user filters or virtual connections data policies) **[A]**.

## 3. Integration patterns (all tools)

- **Warehouses and engines**: PostgreSQL, MySQL, BigQuery, Snowflake, Databricks, Amazon Redshift, ClickHouse, Trino, Apache Druid, Microsoft SQL Server and Fabric; each tool supports most of these via native connectors or drivers **[V for tool docs in general; check per connector at build]**.
- **Pipelines**: ELT with Airbyte, Fivetran, dlt or cloud-native services; orchestration with Airflow, Dagster or dbt Cloud jobs **[A]**.
- **Modelling**: dbt for tested, documented models; semantic layer in the BI tool (LookML, Power BI semantic models, Superset datasets and metrics, Metabase models and metrics, Tableau published data sources or Tableau Semantics) or a standalone layer (dbt Semantic Layer / MetricFlow, Cube) **[A]**.
- **Governance**: row-level security tied to identity, SSO, version control for definitions, certified datasets, usage monitoring to retire stale content **[A]**.

## 4. Competitors and consultancies

| Firm | Tools | Offer and model | Signals | Gap we can use |
|---|---|---|---|---|
| Preset (US) | Superset | Managed Superset SaaS, embedded add-on; partners for services | Vendor; Bytecode listed as partner [S] | Product, not a services team for your pipelines and self-hosting |
| Ksolves (India) | Superset and others | Consulting, support packages, "24/7 support", 99.99% SLA claim [S] | Hourly and packaged support | Generic; claims not evidenced |
| Andolasoft (India) | Superset | Fixed-scope embedding package (white-label theming, per-tenant RLS, guest tokens) [S] | Product-ised offer; placeholder metrics on page [V] | Shows demand for fixed-scope embed offers; quality signal weak |
| SolDevelo (Poland) | Superset | Implementation, deployment, audits; says it employs contributors [S] | Health-sector focus | Narrow sector |
| Metabase partner directory (173tech UK, Valiotti, Mentat, Kaleidoscope Data, kemb, Blueprintdata, ReSend BI) | Metabase | Analytics agencies, mostly startup data stacks [S] | Listed by vendor | Few lead with engineering-grade embedding and self-hosting |
| MetaDesign Solutions (India) | Metabase | SSO/SAML, row-level permissions, multi-tenant setup [S] | Service page | Broad catalogue |
| Clutch-listed Power BI firms in India (~150; e.g. ValueCoders, Sarjen Systems, Inogic) | Power BI | Project and resource-based; rate bands under USD 25/hour to USD 150 to 199/hour [V2] | Directory, partly sponsored | Price competition; little on capacity planning or P to F migration |
| Freelancers (Upwork, Contra) | Power BI, Tableau | Fixed-price dashboards from about USD 200 [V2] | Low price | No modelling, governance or support |
| Analytics8 (US) | Looker and others | LookML, embedding into Salesforce [S] | Established consultancy | US-priced; we offer senior engineers from India |
| Persistent Systems (India) | Looker | Looker-credentialed delivery partner, data readiness assessment [S] | Large SI | Enterprise scale and process; small teams under-served |
| Grazitti (India) | Looker | LookML, embedded, migrations to Looker [S] | Broad | Leads with migrations (we do not compare tools) |
| TechMatrix Consulting (India) | Tableau | Managed services, server tuning, governance; claims Tableau Gold Partner [S] | Partner-badged | We cannot claim partner tier; compete on engineering depth |
| CRG Solutions (India) | Tableau | Tableau partner, vendor-published customer story [S] | Vendor case | Partner-led sales |
| Aegis Softtech, Radixweb, Folio3 | Tableau | Performance tuning, governance [S] | Generic pages, unsupported % claims [V] | Our pages avoid unsupported numbers |

**Engagement models seen**: hourly or dedicated resources (most Indian firms), support retainers, fixed-scope packages (rare: Andolasoft embedding), assessments (Persistent). **Pricing signals**: Indian BI consultancies quoted at roughly INR 3,000 to 8,000+ per hour for complex work in one guide **[U]**. **Gap**: almost nobody offers a fixed-scope, written performance or governance review per tool, or treats embedding, pipelines, hosting and AI readiness as one engineering job.

## 5. Keywords

Volumes are **not measured** (no keyword tool connected). Validate in Semrush or Search Console before final targeting. Intent: C = commercial investigation, T = transactional, I = informational.

| Page | Primary | Secondary | Intent |
|---|---|---|---|
| `/services/data-analytics` | data analytics consulting services | business intelligence consulting; BI dashboard development; data visualisation services; analytics engineering services | C |
| `/services/data-analytics/apache-superset` | apache superset consulting | embedded analytics development; superset embedded dashboard; apache superset implementation; superset row level security; superset support | C/T |
| `/services/data-analytics/metabase` | metabase consultant | metabase embedding; metabase implementation; self-hosted metabase setup; metabase row-level permissions; metabase support | C/T |
| `/services/data-analytics/power-bi` | power bi consulting services | power bi dashboard development; power bi performance optimisation; power bi premium to fabric migration; power bi embedded development; power bi governance | C |
| `/services/data-analytics/looker` | looker development services | lookml development; looker consulting; looker embedded analytics; data studio report development (formerly looker studio consultant) | C |
| `/services/data-analytics/tableau` | tableau consulting | tableau dashboard development; tableau performance optimization; tableau server upgrade; tableau cloud migration; tableau governance | C |

Cannibalisation rule: "embedded analytics development" is owned by the Superset page; Metabase uses "metabase embedding". The hub does not target tool names.

## 6. Objections and answers

| Objection | Answer used on pages |
|---|---|
| "You're not a Microsoft / Google / Tableau partner." | True, we don't claim partner status. We work in your tenant and accounts, follow vendor documentation, and you keep the licences, code and models. The work is judged on a written review and acceptance criteria. |
| "We just need a few dashboards, fast." | We can build them. We start with a short requirements pass (the template), because dashboards built on undefined metrics are rebuilt within months. |
| "Open source means no support." | Superset is an Apache project with an active community; Metabase OSS has community support and paid plans. We provide the engineering support: upgrades, monitoring, backups, security patches. |
| "AGPL scares our legal team." (Metabase) | We explain the options Metabase itself documents: comply with AGPL, keep the badge under the Embedding Licence, or buy a commercial licence. Your counsel decides; we design to the choice. |
| "Licence costs keep rising." (Power BI, Tableau) | We review who actually uses what, right-size licences and capacity, and retire stale content. We don't promise savings until we have the usage data. |
| "Indian vendor, time zones and quality." | Senior engineers, written scope and acceptance criteria, overlap hours agreed upfront, work in your repositories and tenant. |
| "Will AI features make this obsolete?" | AI assistants answer from your semantic model. Clean, documented metrics are what make them useful. |
| "Will you lock us in?" | Everything lives in your accounts and Git. Documentation and handover are part of every engagement. |

## 7. Date-sensitive facts (recheck before publishing)

| Fact | Value on 7 Dec 2026 | Source |
|---|---|---|
| Superset latest stable | 6.1.0 (13 May 2026); 7.0.0 rc3 19 Nov 2026 | GitHub releases |
| Metabase plan prices and feature split | Starter USD 100/mo, Pro USD 575/mo, Enterprise from USD 20k/yr | metabase.com/pricing |
| Metabase current line | v0.65 (v0.66 beta) | metabase.com/releases |
| Power BI Pro / PPU | USD 14 / USD 24 per user per month since 1 Apr 2025 | Microsoft pricing page; The Register |
| Power BI P SKU retirement | At end of current agreement term; no new P SKUs | Microsoft Learn migration FAQ (updated 23 Nov 2026) |
| Copilot in Power BI | F2+ or P1+ capacity | Microsoft Learn |
| Looker Studio rename | Data Studio since 11 April 2026 | Google Cloud blog |
| Looker editions | Standard, Enterprise, Embed (annual) | cloud.google.com/looker/pricing |
| Tableau packaging | Standard, Enterprise, Tableau+ (incl. Tableau Next); 2026.3 current | tableau.com pricing and new features pages |

## 8. Sources (accessed 7 December 2026)

- Apache Superset releases: https://github.com/apache/superset/releases and https://github.com/apache/superset/releases/tag/6.1.0
- Preset, Apache Superset 6.0 release blog: https://preset.io/blog/apache-superset-6-0-release/
- ASF, Superset becomes a top-level project (21 Jan 2021): https://news.apache.org/foundation/entry/the-apache-software-foundation-announces70
- Superset embedding docs: https://superset.apache.org/user-docs/using-superset/embedding ; SDK README: https://apache.googlesource.com/superset/+show/HEAD/superset-embedded-sdk/README.md ; security docs: https://superset.apache.org/admin-docs/security/
- Preset pricing (not fetched, aggregator data only): https://preset.io/pricing/
- Metabase pricing: https://www.metabase.com/pricing/ ; licence: https://www.metabase.com/license/ ; releases: https://www.metabase.com/releases ; security announcement 12 Aug 2026: https://www.metabase.com/blog/security-focused-release-announcement-2026-08-12 ; partner directory: https://www.metabase.com/partners
- Microsoft Power BI pricing: https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing
- Microsoft Learn, Power BI Premium to Fabric migration FAQ: https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq
- Microsoft Learn, Copilot in Power BI: https://learn.microsoft.com/power-bi/create-reports/copilot-introduction
- Microsoft Learn, Embed for your customers: https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-embed-for-your-customers ; RLS in embedded: https://learn.microsoft.com/power-bi/developer/embedded/embedded-row-level-security
- The Register, Power BI price increase (2 Apr 2025): https://theregister.com/2025/04/02/microsoft_power_bi_hikes/
- Google Cloud blog, "Looker Studio is Data Studio" (11 Apr 2026): https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio
- Looker pricing and editions: https://cloud.google.com/looker/pricing ; signed embedding: https://docs.cloud.google.com/looker/docs/signed-embedding
- Tableau pricing: https://www.tableau.com/pricing/cloud and https://www.tableau.com/pricing/server ; 2026.3 features: https://www.tableau.com/en-gb/2026-3-features ; pricing update blog (30 Sep 2026, fetch blocked): https://www.tableau.com/blog/tableau-agentic-analytics-pricing-updates ; Tableau Next: https://www.salesforce.com/analytics/tableau-next/ ; Tableau Semantics: https://salesforce.com/analytics/tableau-semantics
- Competitors: Ksolves https://www.ksolves.com/support-services/apache-superset ; Andolasoft https://andolasoft.com/what-we-do/superset-embedded-analytics ; SolDevelo https://soldevelo.com/health-information-system/apache-superset/ ; MetaDesign https://metadesignsolutions.com/services/metabase-development-company ; Clutch India Power BI https://clutch.co/in/it-services/analytics/power-bi ; Analytics8 https://www.analytics8.com/technologies/looker/ ; Persistent https://www.persistent.com/partner-ecosystem/google/looker-certified-delivery-partner/ ; Grazitti https://www.grazitti.com/services/data-science/platforms/looker/ ; TechMatrix https://www.techmatrixconsulting.com/?p=15607 ; Folio3 https://data.folio3.com/services/tableau-consulting/ ; Aegis https://www.aegissofttech.com/business-intelligence/tableau-consulting-services

Fetch notes: tableau.com and preset.io pricing pages returned 403 or were not fetched; their figures come from search snippets and are marked [V2] or [U].
