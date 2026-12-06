# Competitor service-page study (6 Dec 2026)

Method: live fetches of public pages, paraphrased. Page-level claims (stats, awards) are self-reported by each agency and not independently verified. Gaps are marked "unverified".

## Per-agency notes

| Agency | Pages / hero | Proof | CTAs / lead magnets | FAQ / pricing |
|---|---|---|---|---|
| **Specbee** (homepage only; service URLs 404/410) | 5 pillars (engineering, design, visibility/SEO/AI visibility, support, audit); each has a "when you need this" trigger list. Hero: speed + enterprise scale, AI plus senior review | ~30-logo wall, 4 stat tiles, outcome-led case cards, partner tiers, ISO 27001, Clutch/GoodFirms | Primary contact/RFP; friction reducers ("no obligation, no deck", response-time promise, "2 minutes" form). **Free Drupal audit** is the lead offer; newsletter; checklist blog posts | No FAQ on page; no pricing |
| **Axelerant** | Keyword H1 plus positioning line; 7 service cards with "stacks we ship"; 4 intent routes (migration, support, multisite, QA) | 3 stat cards (years, headcount, partner status), 5 partner badges, 3 case cards with sector tags and outcomes | Primary: talk to team. Secondary: **AI assistant that builds a tailored dossier** (4 starter prompts). No gated assets | 6-Q FAQ **with cost ranges and migration timelines** (discovery "low tens of thousands", 8-16 weeks single-site migration) |
| **QED42** (page mapped by fetch order; attribution moderately confident) | Benefit-led hero (secure, sovereign, control); tenure subhead | Years, OSS contributor share, partner tier, Clutch, ISO 27001, named enterprise/nonprofit/gov cases | One primary CTA repeated 3x with anchor form. **Paid fixed-fee audit (3-5 weeks)** as entry offer | FAQ as objection handling (cost, risk, staffing). Partial pricing: support starts-at floor, audit fixed fee |
| **Srijan** | Unverified: site now redirects to a rebrand (Material). Not assessed | n/a | n/a | n/a |
| **Lullabot** | 5 services (content strategy/migration, design systems, enterprise architecture, support, staff aug). Hero is a problem frame ("patching keeps breaking things"), then CIO testimonial | Named state CIO quote, case study link, qualitative outcomes; no logos/stats in fetched excerpt | Per-service learn more; **Digital Ecosystem Maturity Assessment** (free/gated status unclear); detailed contact form | No FAQ, no pricing |
| **Vardot** (our sister firm, for reference) | 8-card service grid; hero tagline is people/durability led | Varbase, 50+ modules, 12k+ core credits, 3 named cases, logos, one testimonial, ISO 9001/27001 | Single bottom "Talk to Us"; **no hero CTA, no lead magnet** | 6-Q FAQ; no timeline range, no pricing. Superlatives unsourced |
| **Mediacurrent / Current Agency** (rebranded; now Stagwell network) | 6 capabilities, no longer Drupal-specific. Hero: "six capabilities built to work as one" | Logo wall with "client since" years (2011-2024) | Contact; newsletter only | No FAQ, no pricing |
| **Acquia partners (generic)** | Not assessed as a group. Partner pages in Acquia directory are profile listings (unverified) | Tier badges | n/a | n/a |
| **Accenture / Capgemini / TCS** | Direct pages 404 or not found. Search shows no dedicated Drupal service pages for TCS; Capgemini has a drupal.org profile and an Acquia spotlight, and a public case of moving a corporate site off Drupal to WordPress. Unverified beyond that | n/a | n/a | n/a |

Other Drupal agencies seen via search (lead-magnet evidence): Valuebound (free assessment; Drupal 7 cost calculator content), ProMetSource (gated migration cost estimator; free consult plus audit), Droptica (free open-source Druscan audit tool, shareable report), CTI Digital (free expert-led audit), Code Enigma (audit to plan). Terms of "free" not verified.

## 1. Eight common patterns on strong service pages
1. Outcome or buyer-situation headline, not "We do Drupal".
2. A trust bar directly under hero: years, partner tier, ISO, Clutch.
3. Service cards that route to deeper intent pages (migration, support, multisite).
4. "When you need this" triggers that match a buyer's situation.
5. Case cards with sector tag plus one numeric outcome.
6. One primary CTA repeated after every section, with friction reducers (no obligation, response time).
7. Audit or assessment as the low-commitment entry offer.
8. FAQ written as objection handling (cost, risk, who staffs it, version support).

## 2. Whitespace for a small senior-led team
- Pricing transparency: most publish none. Only Axelerant gives ranges. Indicative ranges plus assumptions would stand out.
- Almost no real lead magnets. Most rely on "contact us". Self-serve tools are rare.
- Named senior people and "who does the work" are rarely shown (QED42 touches it).
- Service cards that link to nothing (Vardot's and others) leave SEO and intent pages open.
- Payload CMS, headless alternatives, RAG/agents next to Drupal: none of the pages studied pair these with Drupal honestly.
- Procurement and public-sector buyers: no pages offer a procurement-ready pack (security, accessibility, contract basics).
- Specific AI claims: Specbee and Axelerant claim AI broadly. Concrete workflows with governance are open ground.

## 3. Six lead magnets, cheap to build
1. Drupal 7/9/10 to 11 upgrade readiness checklist (PDF, gated or open).
2. Migration cost and timeline estimator (simple form; output as range with stated assumptions). Competitor precedent: ProMetSource, Valuebound.
3. Self-serve site audit report (run an open-source scanner such as Droptica's Druscan; offer review of the report). Precedent: Droptica.
4. Fixed-scope, fixed-fee paid or free audit with a defined deliverable and turnaround. Precedent: QED42, Specbee, CTI.
5. Agency selection / RFP scorecard template for procurement. Precedent: partner-selection checklists (Specbee blog).
6. AI readiness assessment for content and discoverability (short questionnaire, scored result). Precedent: Axelerant AI assistant, Vardot-type "AI readiness" service listing; the questionnaire format itself is our suggestion.

## 4. Positioning angles (differentiated, honest)
- "Senior people do the work": say who, with names; only if true for each engagement.
- "Published ranges, labelled estimates": make pricing the proof of confidence.
- "Right CMS for the job": Drupal first, Payload or headless when it fits; avoid selling one platform.
- "AI with guardrails": specific workflows (content ops, RAG, agents) with review steps, no blanket speed claims.
- "Open source, no lock-in": code and data ownership stated plainly.
- Global team: frame by audience (US, Gulf/MENA, global), never a single-country team.

## Caveats
- Specbee service URLs, Srijan, Accenture, Capgemini, TCS not retrievable; Acquia partner pages not assessed.
- Stats and awards quoted by agencies are self-reported.
- Recommend turning this scan into a reusable Claude skill (quarterly competitor page diff); spec available on request.
