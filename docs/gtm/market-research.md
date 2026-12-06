# The Higglers: SEO and market research (6 December 2026)

Method note: WebSearch/WebFetch only. No keyword-volume tool was available, so keyword volumes and PAA lists are NOT measured. PAA questions below are standard question patterns for these topics, to be validated in Search Console, Semrush or a live SERP check. Stats are skipped if unsourced.

## 1. Market state

**Verified Drupal facts**
- Drupal 10 EOL: 9 December 2026. 10.6.x is the last minor; its security support ends the week of 7 December (UTC). Source: [drupal.org release schedule](https://www.drupal.org/about/core/policies/core-release-cycles/schedule).
- Drupal 11: supported to early December 2028. Drupal 12 is scheduled 9 December 2026 (page text says "week of December 7"; confirm). Support to early December 2030. Same source.
- 11.3.x security support also ends the week of 7 December. 11.4.x runs to 21 April 2027. So the sensible upgrade target now is 11.4 (or later), not 11.3. Same source.
- Acquia ends Drupal 10 support on its platform on 9 December 2026: [Acquia FAQ](https://docs.acquia.com/service-offerings/drupal-10x-end-life-faqs).
- Drupal 7 community support ended 5 January 2025. Paid extended support vendors listed by the Drupal Association: HeroDevs, Tag1, DropSolid: [drupal.org D7 ESS](https://www.drupal.org/about/drupal-7/d7eol/migration-resource-center/d7-extended-security-support). I found no named Drupal 10 extended-support vendor; verify directly.
- Drupal CMS 2.0 released 28 January 2026 with Drupal Canvas as the default editor, built on core 11.3, optional AI features: [Dries Buytaert](https://dri.es/node/6076), [heise](https://heise.de/-11158394).
- W3Techs (25 Aug 2026, via secondary report): of detected Drupal sites, 7 = 29.6%, 10 = 30.6%, 11 = 19.2%; about half sit on EOL major versions. Source: [The Drop Times](https://www.thedroptimes.com/node/71885). Secondary and detection-based; treat as directional.

**Demand signals and buyer triggers**
- Hard deadline (EOL), host support cut-offs (Acquia), security/compliance audits, procurement requiring supported software, and Canvas/AI as a reason to modernise rather than just patch.
- Drupal 7 owners facing a rebuild, not an upgrade (Twig themes cannot be reused). Typical vendor-quoted timelines are 3 to 6 months ([Vardot](https://www.vardot.com/ideas/blog/why-q4-2026-most-expensive-time-migrate-drupal) and others).

**Budget ranges (vendor marketing, directional only, not quotes)**
- D7 to 10/11 rebuild, ~100 pages, WCAG, standard integrations: $85,000 to $140,000: [Vital Design](https://vitaldesign.com/drupal-end-of-life/).
- UK-focused: roughly GBP 40,000 to 120,000 for 3 to 6 months: [mecanik.dev](https://mecanik.dev/en/posts/drupal-migration-cost-options-deadlines/).
- Support retainers (UK G-Cloud listings): GBP 1,950 to 5,500 per month tiered; per-unit GBP 600 to 805 per month; day rates GBP 550 to 850; Clutch lists one support firm at $100 to 149/hr. Source: [G-Cloud listings](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/625846710830155), [Axelerant](https://www.axelerant.com/drupal-continuous-development-and-maintenance). UK public-sector bias.

**Headless CMS**
- Market-size estimates vary by definition: Grand View USD 1.8bn (2025) to 6.2bn (2033) ([link](https://www.grandviewresearch.com/industry-analysis/headless-content-management-system-software-market-report)); Mordor USD 1.56bn (2025) to 4.42bn (2031) ([link](https://www.mordorintelligence.com/industry-reports/headless-cms-software-market)); Meticulous USD 1.62bn (2025) ([link](https://www.meticulousresearch.com/product/headless-cms-market-7300)). Paid-report vendors; cite as a range, not a fact.

**AI agents**
- Gartner predicts over 40% of agentic AI projects will be cancelled by end of 2027 (cost, unclear value, risk controls): [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).
- Gartner survey: 75% piloting or deploying some AI agents; 15% considering fully autonomous: [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents).
- Implication: buyers want scoped, governed, measurable agents (content workflows, RAG over their own content), not hype. Position accordingly.

**DevOps / cloud**
- Flexera 2026 State of the Cloud (18 Mar 2026): AI consulting is the top planned MSP service (49%); top migration obstacle is understanding application dependencies (54%): [Flexera](https://www.flexera.com/blog/cloud/flexera-2026-state-of-the-cloud-report-the-convergence-of-cloud-and-value/).
- MarketsandMarkets sizes cloud professional services at USD 53.15bn (2026): [link](https://www.marketsandmarkets.com/ResearchInsight/cloud-professional-services-market.asp). No DevOps-only segment figure found.

**Payload CMS:** no credible demand or market stat found; G2 review counts are too small to use. Position on developer-led, Next.js-adjacent projects, not on market-size claims.

## 2. Service page keyword plan

Intent legend: C = commercial investigation, T = transactional, I = informational. SERP type is expected, to confirm live.

| Page | Primary | Secondary (5) | Intent / SERP | Schema |
|---|---|---|---|---|
| Drupal development | drupal development services | drupal development company; hire drupal developers; custom drupal module development; drupal 11 development; enterprise drupal development | C/T; agency service pages, Clutch/directory lists | Service, Organization, FAQPage, BreadcrumbList |
| Drupal 10 to 11 | drupal 10 to 11 upgrade services | drupal 10 end of life; upgrade drupal 10 to 11; drupal 11 upgrade cost; drupal 10 to 11 migration checklist; drupal 11 compatibility audit | C+I; drupal.org docs, host blogs, agency pages | Service, FAQPage, HowTo (checklist section), Article |
| Drupal 7 to 11 | drupal 7 to 11 migration | drupal 7 end of life; drupal 7 migration services; drupal 7 to drupal 11 cost; migrate drupal 7 to 11 migrate api; drupal 7 extended support | C/I; agency pages, drupal.org D7 resource center | Service, FAQPage, Article |
| Support and maintenance | drupal maintenance and support services | drupal support retainer; drupal security updates service; drupal website maintenance plan; drupal 24/7 support; drupal care plan | T/C; agency pages with tiers, G-Cloud (UK) | Service with Offer (plan tiers only if real prices), FAQPage |
| Payload CMS | payload cms development | payload cms agency; hire payload cms developer; payload cms next.js; payload cms vs strapi; payload cms migration | C/I; docs, comparison blogs, few agency pages (low competition) | Service, FAQPage, Article |
| Headless CMS | headless cms development services | headless cms agency; decoupled drupal development; headless drupal; headless cms migration; headless cms for enterprise | C/I; listicles and vendor pages dominate | Service, FAQPage, Article |
| AI agents | ai agent development services | ai automation agency; rag development services; ai agents for content workflows; drupal ai module integration; custom ai chatbot development | C; vendor/agency pages, listicles; crowded | Service, FAQPage, SoftwareApplication only if a real product |
| DevOps / cloud | devops consulting services | cloud migration consulting; drupal hosting devops; kubernetes consulting; ci/cd pipeline setup; infrastructure as code consulting | C; crowded, large vendors | Service, FAQPage |

(8 pages listed; you said 7.) Realistic priority: the Drupal rows and Payload. AI/DevOps/headless generic terms are dominated by large vendors; win only with Drupal-attached angles ("drupal ai", "decoupled drupal").

**6 FAQ questions per page (validate against live PAA)**
- Drupal development: 1 How much does Drupal development cost? 2 Is Drupal still worth using in 2026? 3 Drupal vs WordPress: which is better for enterprise? 4 How long does a Drupal build take? 5 Can Drupal be used headless? 6 What is Drupal CMS and how does it differ from Drupal core?
- D10 to 11: 1 When does Drupal 10 end of life? 2 What happens if I stay on Drupal 10 after EOL? 3 Can I upgrade from Drupal 10 directly to 12? (No: sequential; see sources above, confirm against upgrade docs.) 4 How long does a 10 to 11 upgrade take? 5 How much does it cost? 6 Will my custom modules and contrib work on 11?
- D7 to 11: 1 Is Drupal 7 still supported? 2 Can I upgrade D7 to 11 directly or is it a rebuild? 3 How much does a D7 to 11 migration cost? 4 How long does it take? 5 Is D7 extended support worth it? 6 Will I keep my SEO rankings and URLs?
- Support: 1 What is included in Drupal support? 2 How much does Drupal maintenance cost per month? 3 How fast are security updates applied? 4 Can you take over a site built by another agency? 5 What SLA/response times do you offer? 6 Do you support sites on Acquia, Pantheon, Platform.sh or self-hosted?
- Payload: 1 What is Payload CMS? 2 Payload vs Strapi vs Drupal? 3 Is Payload CMS free? 4 Which databases does Payload support? (verify current docs) 5 Is Payload suitable for enterprise? 6 Can you migrate from Drupal/WordPress to Payload?
- Headless: 1 What is a headless CMS? 2 Headless vs decoupled vs traditional? 3 Is headless more expensive? 4 Which headless CMS is best? 5 Does headless hurt SEO? 6 When should I NOT go headless?
- AI agents: 1 What is an AI agent vs a chatbot? 2 How much does an AI agent cost? 3 What is RAG and do I need it? 4 How do you keep agents safe and accurate? 5 Can AI agents work inside Drupal? 6 How do you measure ROI?
- DevOps: 1 What does a DevOps consultant do? 2 How much does DevOps consulting cost? 3 Which hosting is best for Drupal? 4 How do you set up CI/CD for Drupal? 5 Cloud migration risks? 6 Do you offer managed hosting or only consulting?

Note: FAQPage rich results in Google are now largely limited to authoritative sites; still add the markup for AI/answer-engine parsing, but do not expect SERP accordions.

## 3. SERP read: what a small agency needs

I could not fetch live SERPs; this is from search result composition only.
- "Drupal 10 end of life": drupal.org schedule, Acquia, Pantheon, endoflife.date/endoflife.ai, plus agency blogs (e.g. Elest, Xictron, ImageX). Informational; won by authority hosts. A small agency will not outrank these head-on. Angle: a short, dated decision page ("Drupal 10 EOL: what to do this month, by site type") with the 11.3 vs 11.4 vs 12 target nuance, and link out to drupal.org.
- "Drupal 10 to 11 migration services": agency service pages (Specbee, Alliance Interactive, Five Jars, CTI Digital, Skynet), UK G-Cloud listings, drupal.org marketplace/case study, Fiverr. Commercial. Competitors lean on "no downtime", "preserve SEO", phased blueprints.
- "Drupal maintenance and support services": agency pages (Axelerant etc.), G-Cloud (UK), directory/Clutch. Tiers and SLAs are the content.
- Peer note: Vardot (sibling brand) already ranks a "Q4 2026 most expensive time to migrate" post. Avoid cannibalising; coordinate or differentiate by region and audience.

**What to ship to compete**
1. Fixed-scope entry offers with published ranges: "Drupal 10 to 11 readiness audit (fixed fee, 5 working days)", "Drupal 7 rebuild scoping". Label as estimates.
2. Long-tail angles: by region (US, UK, UAE/Gulf, India), by industry (government, education, nonprofit, media), by hosting (Acquia, Pantheon, self-hosted), by situation ("custom modules abandoned", "Drupal 10 on Acquia", "multisite").
3. Proof: Drupal.org profile, certifications, approved anonymised case studies only. No client names unless published.
4. Technical depth others skip: Rector/upgrade_status/Drupal Check workflow, contrib readiness report, Composer 2 and PHP 8.3 requirements (verify per 11.4 docs), Canvas migration option.
5. Honest "stay vs upgrade vs rebuild vs extended support" comparison. Rare, trustworthy, linkable.
6. Gulf: Arabic/RTL capability, local procurement, regional hosting and data residency as a differentiator. India/UK: G-Cloud-style packaged offers (UK only if you register).
7. Technical SEO basics: Service + FAQ schema, unique titles, internal links hub-and-spoke (D10 EOL guide hub linking to upgrade, D7, support pages), indexed sitemap, Search Console and Bing verified.

## 4. Traffic reality check (new agency site, ~53 sessions/week now)

100k visitors/day is not achievable organically; for a niche B2B Drupal agency it is also the wrong goal. A handful of qualified leads matters, not traffic. These are assumptions, not data.

**90-day organic model (new pages, low authority, 12-week index and ranking lag)**
- Weeks 1 to 4: indexing, near-zero rankings. Weeks 5 to 12: long-tail impressions begin.
- Organic sessions by day 90: roughly 100 to 600 per month (conservative to optimistic). That is ~25 to 150 per week.
- Total site sessions with all channels below: roughly 300 to 1,500 per month by day 90 (vs ~230 per month now).
- Conversion: B2B service pages commonly convert at low single digits for enquiry; model 1 to 3% of targeted sessions. Result: roughly 3 to 20 enquiries in the window, 0 to 3 qualified opportunities. Close rate and deal size depend on your sales process; I have no data for you.

**Channels ranked by likely impact in 90 days**
1. LinkedIn (founder and engineers posting EOL checklists, audit offers, outreach to Drupal 10 site owners): fastest, probably 30 to 50% of early traffic and most leads. Free; time-bound by the 9 December news cycle.
2. Direct outbound to sites detected on Drupal 10 / 7 (BuiltWith/W3Techs-style lists, Google Maps/Apollo-type lead tools within compliance): highest lead per hour; not traffic.
3. drupal.org: services listing/marketplace, org profile, contribution credit, case study, Slack/forums, DrupalCon and local camps. Trust signal plus backlinks.
4. Partnerships: hosting vendors (Acquia, Pantheon, Platform.sh), larger agencies needing overflow capacity, Drupal-adjacent consultancies. Slow but strongest lead quality.
5. Newsletters/communities: Drop Times, Weekly Drupal-style roundups, Planet Drupal (RSS feed already built per repo history), Reddit/Dev.to for Payload.
6. Paid (Google Ads, LinkedIn Ads): worth a small test (USD 1,500 to 3,000 for 6 weeks, assumption) on "drupal 10 to 11 upgrade" and "drupal 7 migration". Competitive CPCs likely; measure cost per enquiry before scaling.
7. SEO long-tail: compounding after day 90; the main reason to publish now.

Timing caveat: EOL search interest likely peaks around 9 December and tails off as organisations act, so publish the EOL hub this week, and pivot messaging to "post-EOL: you are exposed, here's a 30-day plan".

## 5. Newsletter and lead magnet ideas (Drupal 10 EOL window)

- **Drupal 10 EOL readiness checklist (PDF + web)**: version, PHP, contrib readiness, custom code, hosting, rollout plan. Gate with email.
- **Free automated upgrade-readiness report**: client sends composer.json / `upgrade_status` output; you return a one-page risk score. Good candidate to become a reusable Claude skill (offer: draft the spec).
- **Stay vs upgrade vs rebuild vs extended support** decision matrix, with cost/risk ranges labelled as estimates.
- **Drupal 7 rebuild budget calculator** (inputs: pages, content types, integrations, languages). Output a range, then book a scoping call.
- **Canvas/Drupal CMS 2.0 explainer for marketers**, and **Drupal + AI: five safe automations** (content tagging, summaries, translation QA, RAG over docs) to position AI work without hype.
- **Newsletter**: "Drupal after EOL", biweekly, 5 items: security advisories, contrib breaking changes, Canvas/AI updates, one migration war story (anonymised), one fixed-price offer. Keep it short; a 90-day target of 100 to 300 subscribers is plausible via LinkedIn plus lead magnets (assumption).
- **Webinar/live clinic**: "Drupal 10 EOL: bring your composer.lock", co-hosted with a hosting partner.
- **Regional variants**: Gulf government/education compliance checklist; UK G-Cloud-ready support packages; US higher-ed accessibility plus upgrade bundle.

## Caveats
- No keyword volumes, difficulty or live PAA were available; run Semrush/GSC before final targeting.
- Pricing is vendor marketing; do not quote as market truth in client-bound material.
- Confirm the exact Drupal 12 release date (9 December vs "week of 7 December") before publishing dated claims.
