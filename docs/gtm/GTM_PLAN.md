# The Higglers Company: go-to-market plan (6 December 2026)

Status: for founder review. Replaces the earlier draft. Companion docs: `RESEARCH_REPORT.md`, `WEBSITE_AUDIT.md`, `POSITIONING.md`, `KEYWORD_MAP.md`, `CONTENT_CLUSTERS.md`. All numbers not from our analytics are **estimates** and labelled.

## 1. Goal and baseline

- **Outcome that matters:** qualified enquiries (right service, real budget, decision maker involved). Traffic is a leading indicator only.
- **Ambition:** 100,000+ relevant visits a month. This is an ambition, not a forecast (see section 10).
- **Baseline, 27 Nov to 3 Dec 2026 (measured):** 53 GA4 sessions, 26 active users, 249 page views; 99 search impressions, 1 click, CTR 1.01%, average position 10.69. Sources: WhatsApp 15, drupal.org 11, direct 10, Instagram 8, LinkedIn 6. Organic is near zero; drupal.org already refers more than LinkedIn.
- **Timing:** Drupal 10 security support ends 9 December 2026 (three days from now). Interest peaks this week, then shifts to "we missed it, now what". Messaging moves from "before EOL" to "after EOL" on 10 December.

## 2. Positioning in one line
Senior Drupal and open-source engineering: the right platform, kept current, built to last. Entry offer on every page: **Drupal 11 readiness review** (fixed scope, 5 working days, written report; fee to be set by founder). Full detail in `POSITIONING.md`.

## 3. Organic search
1. **Fix the base first (week 1):** deploy staged SEO fixes, publish `/services` and the 6 service pages, repair 9 broken links, remove demo Work and testimonials, single 301 for http/www, real 404s (`WEBSITE_AUDIT.md` section 12).
2. **Service pages** target commercial terms (`KEYWORD_MAP.md`); posts own informational terms, each linking up to one service page.
3. **Content:** 1 new article and 1 refresh a week for 12 weeks (`CONTENT_CLUSTERS.md`, P1 first).
4. **Authority:** drupal.org org profile and marketplace listing, Clutch/G2-style profiles (directories dominate "drupal development services"), Payload partner directory application **[eligibility unverified]**, guest posts or talks with links.
5. **AI search:** clear entity (one name), Organization schema with `sameAs`, named author on posts, answer-first sections. Measure citations informally (monthly prompt checks).

## 4. LinkedIn (founder-led)
- **Who posts:** founder (primary), company page reshares. Company pages reach little on their own **[A]**.
- **Cadence:** 3 posts a week, 20 minutes a day of comments on Drupal, Payload and CTO posts. 10 direct conversations a week with Drupal site owners and agency leads (no automation, no scraped lists).
- **Post types (rotate):** (1) field note from real work, anonymised; (2) checklist or command snippet; (3) opinion with evidence ("stay on 10, upgrade, rebuild or replatform?"); (4) carousel from an article; (5) "what we would do" teardown of a public Drupal release or advisory; (6) offer post (readiness review), max once a fortnight.
- **Repurposing:** each article becomes 1 carousel, 2 text posts, 1 newsletter item, 1 short Drupal Slack/forum answer where genuinely useful. Track with UTMs (`utm_source=linkedin&utm_medium=social&utm_campaign=<slug>`).

## 5. Drupal and tech communities
- **drupal.org:** create The Higglers Company organisation page; link the founder; attribute every issue credit to the org; apply for the marketplace listing once requirements are met **[requirements to confirm on drupal.org]**; add a case study when approved.
- **Contribution credits:** pick 2 to 3 contrib modules with open Drupal 11/12 compatibility issues; aim for steady monthly credits. Maintained modules (7 under the founder) get Drupal 12 readiness first.
- **Planet Drupal:** feed exists (`/tag/drupal-planet`). Only Drupal posts go in; no promotion-heavy items.
- **DrupalCamps and talks:** submit "Drupal 10 after EOL: real upgrade paths" and "AI workflows inside Drupal with review gates" to 2 camps in H1 2027 (DrupalCamp Pune/Mumbai, Drupal Developer Days, a European or US camp). Online meetups first: cheaper, recordable.
- **Webinar (quarterly):** "Bring your `composer.json`": live readiness triage, recorded, gated replay.
- **Payload:** Discord and GitHub Discussions; answer migration questions; publish an open-source Drupal-to-Payload export helper if we build one for a client (with permission).
- **DevOps / AI:** Drupal Slack #devops and #ai channels, dev.to cross-posts with canonical to our site; no generic AI news.

## 6. Email: "The Higglers Engineering Brief"
- **Positioning:** a fortnightly practitioner brief for people who run Drupal and modern CMS platforms: what changed, what to do, one worked example. No news roundup padding.
- **Cadence:** every other Tuesday, 09:00 IST (03:30 UTC) **[time zone choice: test against US/UK open rates]**.
- **Issue template (5 items, under 600 words):** 1) The one thing to act on (advisory, release, deadline); 2) Field note (anonymised); 3) Command or config snippet; 4) Payload, DevOps or AI item with a Drupal angle; 5) Offer or resource (readiness review, checklist, webinar).
- **Lead-magnet nurture (Drupal 11 checklist download):** Day 0 deliver checklist; Day 2 "the three things that break most upgrades"; Day 5 cost ranges and how to compare quotes (links D3); Day 9 short case or capability example; Day 14 readiness review offer with a reply-to-founder CTA; then the regular brief.
- **Build needs:** `newsletter` and `resource-request` forms (`BLOCK_CONTRACT.md`), a sending provider with double opt-in **[provider not chosen]**, consent text, no personal data stored in public collections.
- **Target (estimate):** 100 to 300 subscribers by day 90.

## 7. Partnerships and referrals
- **Agencies (white-label):** Drupal agencies short of Drupal 11 capacity. Offer: senior engineers under their brand, NDA, their process. Target 10 conversations, 2 trial tickets in 90 days **[estimate]**.
- **Hosts:** Drupal-focused hosts and platform providers (managed Kubernetes, PaaS) who need upgrade partners for customers leaving EOL versions. Ask to be listed as an upgrade or migration partner.
- **Adjacent specialists:** accessibility, SEO and design studios without Drupal engineers. Mutual referral, no fees in year one.
- **Referral rule:** a thank-you, not a commission, until volume justifies a written programme.

## 8. Paid acquisition (only after tracking works)
- **Gate:** `generate_lead` fires once per real submission; the current `ads_conversion_Contact_Us_1` firing 14 times per form start is fixed; source page and UTMs are captured on the form.
- **Campaign 1:** Google Search, exact and phrase: "drupal 11 upgrade services", "drupal 10 to 11 migration", "drupal 7 migration services", "drupal support services". Landing: `/drupal-migration`, `/drupal-support-maintenance`. Geos: US, UK, UAE/Saudi, Australia (test).
- **Campaign 2 (optional):** LinkedIn sponsored content to IT directors and Drupal skill holders, promoting the checklist (lead-gen form).
- **Budget (assumption):** USD 1,500 to 3,000 over 6 weeks, split 70% Google, 30% LinkedIn.
- **Measure:** cost per enquiry, cost per qualified enquiry, search terms report weekly.
- **Kill criteria:** stop a campaign at USD 1,000 spend with zero qualified enquiries, or if cost per qualified enquiry exceeds 10% of the expected first-project value **[founder to set value]**.

## 9. 30/60/90-day roadmap

| When | Action | Impact | Effort | Cost | Owner |
|---|---|---|---|---|---|
| Days 1 to 7 | Merge and deploy staged SEO fixes; server 301s | High | Low | 0 | Dev + server |
| Days 1 to 7 | Publish `/services` + 6 service pages; fix 9 broken links | High | Medium | 0 | CMS + dev |
| Days 1 to 7 | Remove demo Work and testimonials; named About page | High | Low | 0 | Dev + founder |
| Days 1 to 7 | Refresh EOL post on 10 Dec; LinkedIn post series on EOL | High | Low | 0 | Founder |
| Days 1 to 14 | Set readiness review scope and fee; support tier prices | High | Low | 0 | Founder |
| Days 1 to 14 | drupal.org org profile; GSC sitemap resubmit; Bing; PSI baseline | Medium | Low | 0 | Founder |
| Days 8 to 30 | Checklist lead magnet + newsletter form + provider | Medium | Medium | Provider fee **[estimate USD 0 to 30/month]** | Dev |
| Days 8 to 30 | Publish D3, D5, P1, V1, A1 | Medium | Medium | 0 | Founder + writer |
| Days 31 to 60 | First newsletter issues; nurture sequence live | Medium | Low | 0 | Founder |
| Days 31 to 60 | Agency white-label outreach (10 conversations); partner page | High | Medium | 0 | Founder |
| Days 31 to 60 | Two capability examples; first approved case **[if available]** | High | Medium | 0 | Founder |
| Days 31 to 60 | Paid test, if tracking gate passed | Medium | Low | USD 1,500 to 3,000 | Founder |
| Days 61 to 90 | DrupalCamp talk submissions; first webinar | Medium | Medium | Travel later | Founder |
| Days 61 to 90 | AI-in-CMS pilot offer, after one measured internal example | Medium | Medium | 0 | Founder |
| Days 61 to 90 | Review KPIs; cut channels that did not produce conversations | High | Low | 0 | Founder |

## 10. Traffic and lead funnel model (estimates, not forecasts)

Funnel assumptions **[A]**: service-page visit to enquiry 1 to 3%; blog visit to enquiry 0.1 to 0.3%; enquiry to qualified 25 to 40%; qualified to won 20 to 30%.

| Horizon | Relevant visits / month | Enquiries / month | Qualified / month | What has to be true |
|---|---|---|---|---|
| Today | ~230 | ~0 to 1 | ~0 | n/a |
| Day 90 | 500 to 1,500 | 3 to 10 | 1 to 3 | Fixes and service pages live; 12 articles; LinkedIn 3x/week |
| Month 12 | 3,000 to 10,000 | 10 to 30 | 3 to 10 | 50+ useful articles, 30+ referring domains, steady drupal.org credits, newsletter 1,000+ |
| Month 24 | 10,000 to 30,000 | 20 to 60 | 6 to 20 | 120+ articles across 4 clusters, a few linkable tools (cost estimator, readiness checker), talks |
| 100,000 / month | Plausible only after 3 to 5 years, if at all | | | Broader developer-education footprint (tutorials, tools, docs-style content) beyond Drupal; hundreds of referring domains; several writers; possibly a free tool with its own audience. Niche Drupal services traffic alone will not reach it |

Decision: optimise for qualified enquiries per month; revisit the 100k ambition at month 12 with real growth rates.

## 11. KPIs and weekly review

**Weekly (Monday, 30 minutes, founder):**
1. Enquiries (real submissions) and qualified enquiries, by source and landing page.
2. Conversations started (LinkedIn, partners, community).
3. GSC: clicks, impressions, CTR, average position for service pages and P1 articles; new queries.
4. GA4: sessions by channel; `cta_click`, `generate_lead`, `sign_up`, `file_download`.
5. Content shipped vs plan; drupal.org credits this week.
6. One decision: what to stop, start or double.

**Monthly:** subscribers and open rate, referring domains, PSI/CWV, paid cost per qualified enquiry, pipeline value.

## 12. Tasks that could become reusable Claude skills
1. **Weekly GSC/GA4 report:** pulls the KPIs above, compares with last week, flags new queries and pages losing clicks. Saves ~1 hour a week.
2. **Competitor page diff:** monthly fetch of competitor homepages and service pages, reports changes in offers, proof and CTAs.
3. **Upgrade-readiness report:** input `composer.json`, `composer.lock` and Upgrade Status output; output a one-page risk summary and effort range. Doubles as the readiness review's first draft (human review required).

I can draft the specs for any of these: inputs, outputs, data sources, and where the skill files live (`.agents/skills/`), plus guidance on testing them against a real week of data.

---

## 13. Addendum: 30/60/90 for the new practices (7 December 2026)

Scope: commerce (Vendure, Medusa.js, Magento), data and analytics (Apache Superset, Metabase, Power BI, Looker, Tableau), web hosting (self-serve plans and managed hosting) and white-label Drupal for agencies, now confirmed by the owner (`SERVICES_ARCHITECTURE.md`). This supersedes the "Commerce, data/BI, web hosting: not now" line in `POSITIONING.md` section 5. The Drupal programme above stays first priority; these practices run alongside it with less founder time.

**No baselines exist for these practices** (no traffic, enquiries or cases). Every figure below is an activity target or an estimate, labelled. Success at day 90 is measured as conversations and qualified enquiries per practice, not traffic.

### Principles
- One audience, one message and one conversion path per practice. No cross-practice bundles in outreach and no "X vs Y" content.
- Proof before promotion: no paid spend on a practice until its page has at least one badged capability example and a working lead magnet or plan page.
- Never claim partner, certification or marketplace status until it is granted in writing. Eligibility for every programme below is **unverified** and must be checked first.
- Effort assumes engineers drafting with AI tooling (pages and posts in days, not weeks); founder review, vendor-fact checks and client approvals still take real time.

### Channels by practice

| Practice | Primary channels | Notes |
|---|---|---|
| White-label Drupal | Direct agency outreach (founder, LinkedIn and email, no scraped lists); drupal.org organisation profile and marketplace listing; Drupal Slack; DrupalCamp hallway and sponsor conversations | Highest-fit channel: agencies already short of Drupal 11 capacity. Partner guide is the follow-up asset. Referral thank-you, not commission, as in section 7. |
| Commerce (Vendure, Medusa.js) | Vendure and Medusa community Discord/GitHub Discussions (answer real questions); vendor partner or agency directories **[eligibility unverified]**; open-source plugin or example published to GitHub/npm | Contribute first, list second. One public plugin or starter is stronger proof than a page claim. |
| Commerce (Magento) | Agencies needing Magento capacity (overlaps white-label outreach); Magento community forums and Stack Exchange answers; Adobe partner programme only if pursued and granted **[unverified]** | Do not use Adobe or Magento logos or imply partnership. |
| Data (Superset, Metabase) | Apache Superset Slack and GitHub; Metabase community forum and expert or partner directory **[eligibility unverified]**; posts B2, B3 | Open-source communities reward specific, reproducible answers. |
| Data (Power BI, Looker, Tableau) | Microsoft Fabric/Power BI community, Tableau community forums, Looker community; LinkedIn posts with worked examples; referrals from data engineers | Large vendor ecosystems with many certified partners: compete on specific problems (slow models, embedding, governance), not on breadth. |
| Hosting | Existing and new service clients (offer at handover of every project); support-plan bundles; hosting page linked from DevOps and support pages | No paid acquisition for hosting: generic hosting is a price-led, crowded market. |
| All | Newsletter section per practice once posts exist; LinkedIn founder posts (one new-practice post a week at most, inside the existing 3-a-week cadence) | Keep Drupal as the main LinkedIn voice. |

### Roadmap

| When | Action | Owner | Effort | Cost |
|---|---|---|---|---|
| Days 1 to 7 | Publish nested hierarchy, hubs, new practice pages, menus and 301s; resubmit sitemap in GSC | Dev + content | Medium | 0 |
| Days 1 to 7 | Owner enters real hosting plans and prices; no placeholder prices go live | Founder | Low | 0 |
| Days 1 to 14 | Apply corrected homepage capabilities block and links (`HOMEPAGE_CHANGES.md`) | CMS | Low | 0 |
| Days 1 to 14 | Check eligibility and requirements for drupal.org marketplace, Vendure, Medusa and Metabase partner or expert listings; record results in this file | Founder | Low | 0 |
| Days 8 to 30 | Lead magnets live: white-label partner guide, commerce replatforming checklist, BI dashboard requirements template | Dev + content | Medium | 0 |
| Days 8 to 30 | Agency outreach list: 20 Drupal agencies with visible Drupal 11 demand **[activity target, estimate]**; first 10 conversations | Founder | Medium | 0 |
| Days 8 to 30 | Add hosting offer to every active client handover and support proposal | Founder | Low | 0 |
| Days 31 to 60 | Publish P1 posts: C1, C2, C5, B1, B2, H1, W1, W3 | Founder + writer | Medium | 0 |
| Days 31 to 60 | One badged capability example each for commerce and data (internal build or public demo, not a client claim) | Engineers | Medium | 0 |
| Days 31 to 60 | Community presence: answer questions weekly in Vendure, Medusa, Superset and Metabase channels; publish one small open-source plugin, starter or dashboard example | Engineers | Low to medium | 0 |
| Days 31 to 60 | Apply to the listings found eligible in days 1 to 14 | Founder | Low | Listing fees if any **[unknown]** |
| Days 61 to 90 | Publish P2 posts (C3, C4, B3, B4, B7, H2 to H4, W2) | Writer | Medium | 0 |
| Days 61 to 90 | White-label: aim for 2 trial tickets or small fixed-scope jobs **[estimate]**; ask each agency what made them say yes or no | Founder | Medium | 0 |
| Days 61 to 90 | Review per practice: conversations, enquiries, qualified enquiries, source. Keep, pause or cut each practice's promotion based on conversations started, not traffic | Founder | Low | 0 |

### What to measure (weekly review, section 11)
- Enquiries by `service` value (`drupal-white-label`, `commerce`, `data-analytics`, `hosting`) and landing page.
- Resource downloads per new lead magnet (`file_download`).
- Agency conversations and trial tickets (manual log).
- Community answers given and listings applied for (manual log).
- Hosting: plan orders and hosting added to service clients.

### Risks
- Spreading founder time across six practices weakens the Drupal programme. Mitigation: new practices get outreach only in the channels above, and promotion pauses for any practice with no conversations by day 90.
- Proof gap: no cases yet in commerce, data or hosting. Mitigation: badged capability examples and public open-source work; no implied client work.
- Vendor programme claims: no partner or certification language until granted in writing.
