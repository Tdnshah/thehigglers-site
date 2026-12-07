# BI dashboard requirements template

*A fill-in template for business owners and analysts to complete before anyone builds a dashboard. Tool-neutral: it works for Apache Superset, Metabase, Power BI, Looker, Tableau and others. The Higglers Company, December 2026.*

## How to use this template

Dashboards built on undefined metrics are usually rebuilt within months. This template makes you agree the decisions, definitions, data and access rules first, so the build is the easy part.

Complete it with your stakeholders in one or two working sessions:

- **Session 1 (business, about 90 minutes)**: sections 1 to 3. The business owner, two or three people who will use the dashboard and the analyst who will build it.
- **Session 2 (technical, about 90 minutes)**: sections 4 to 8. The analyst, a data engineer or database owner and whoever owns security and identity.
- **Sign-off**: section 9, once the open questions are closed.

Rules that keep the sessions useful:

1. Fill in one template per dashboard, not one for the whole programme.
2. A blank cell is an answer: it means "not agreed yet". Log it in the open questions table at the end rather than guessing.
3. Write definitions a new starter could follow without asking anyone.
4. If two people define the same metric differently, stop and resolve it before moving on. That disagreement is the most valuable output of the session.

### Project summary

| Field | Answer |
|---|---|
| Dashboard name | |
| Business owner (accountable for decisions it supports) | |
| Analyst or builder | |
| BI tool and edition | |
| Version of this document and date | |
| Target date for first release | |
| Replaces or retires (existing reports, spreadsheets) | |

---

## 1. Decisions and stakeholders

Start with the decision, not the chart. If nobody can name a decision the dashboard changes, it is a report, and it may not need building.

### 1a. Decisions this dashboard supports

| # | Decision or question | Who makes it | How often | What they do differently based on the answer |
|---|---|---|---|---|
| D1 | | | | |
| D2 | | | | |
| D3 | | | | |
| D4 | | | | |
| D5 | | | | |

**Example**: "D1: Should we move budget between regional campaigns this week? Marketing lead, weekly. Shifts spend toward regions where cost per qualified lead is falling."

### 1b. Stakeholders

| Name or role | Interest (decides, uses, supplies data, approves) | Attends session 1 or 2 | Signs off (yes/no) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

### 1c. Out of scope

List what this dashboard will **not** answer, so requests for it go to a later release or another report.

| # | Not in scope | Where it belongs instead |
|---|---|---|
| | | |
| | | |
| | | |

---

## 2. Audiences and access

Each audience sees the same dashboard differently. Agree who they are, how they reach it and what they may see.

| Audience | Approx. number of viewers | Internal or external | How they open it (BI portal, embedded in an app, email, mobile) | What they may see (all data, own region, own team, own account) | Can they export or download? |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### Access questions

- [ ] How do users sign in: single sign-on (SAML, OIDC), the BI tool's own accounts, or through the host application?
- [ ] Where does the list of users and groups come from, and who keeps it up to date?
- [ ] Who approves access for a new user, and how fast must that happen?
- [ ] Are there users who must never see certain columns (salaries, personal data, margin)?
- [ ] Does licensing depend on viewer numbers? Record the licence or capacity assumption here and check it with your vendor or reseller: ________________

---

## 3. Metric definitions

This is the core of the template. Every number on the dashboard needs one agreed definition and one named owner. Natural-language and AI assistants in BI tools answer from these definitions too, so untidy definitions give confident wrong answers.

### 3a. Metric register

| Metric name | Plain-language definition | Formula or calculation | Grain (the level each row represents) | Owner | Target or threshold | Source table or system | Edge cases and exclusions |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

**Example row** (illustrative only):

| Metric name | Plain-language definition | Formula or calculation | Grain | Owner | Target or threshold | Source | Edge cases and exclusions |
|---|---|---|---|---|---|---|---|
| Net revenue | Money we keep from completed orders after refunds and discounts, before tax | Sum of order line amount minus discounts minus refunds, for orders with status "completed" | One row per order line, reported by day | Finance lead | Set by the owner per quarter | Orders and refunds tables in the warehouse | Excludes test orders and internal accounts. Refunds count in the month they are issued, not the month of the order. Converted to the reporting currency at the daily rate. |

### 3b. Questions to settle for every metric

Run through these for each row before moving on.

- [ ] **Time**: which date does the metric use (created, completed, paid, shipped)? Which time zone?
- [ ] **Counting**: distinct or total? How are duplicates and reopened records handled?
- [ ] **Exclusions**: test data, internal users, cancelled or deleted records, outliers?
- [ ] **Late changes**: what happens when a record changes after the period closes (refunds, corrections)? Is history restated or not?
- [ ] **Currency and units**: which currency, which conversion rate and date, which unit of measure?
- [ ] **Ratios and averages**: is the average of a ratio or the ratio of totals required? (They give different answers.)
- [ ] **Nulls and zeros**: how are missing values shown, and is zero different from "no data"?
- [ ] **Comparison**: compared with what (previous period, same period last year, target, budget)?
- [ ] **Reconciliation**: which existing report or system must this number match, and within what tolerance?

### 3c. Shared dimensions

Dimensions are the things you slice metrics by. Agree them once so every metric uses the same list.

| Dimension | Definition and allowed values | Source of truth | Hierarchy (for example country, region, city) | Owner |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |

---

## 4. Data sources and freshness

### 4a. Source inventory

| Source | System and location (database, warehouse, SaaS app, file) | Tables or objects used | Data owner | Connection method (direct query, extract, warehouse copy) | Known quality issues |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 4b. Freshness and refresh schedule

| Source or dataset | How fresh the data must be (real time, hourly, daily by a set time) | How fresh it is today | Refresh method and schedule (with time zone) | Dependency (runs after which pipeline or job) | Who fixes it if it fails |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### Data questions

- [ ] Will the dashboard query a production application database directly? If yes, agree how load on that database is limited (read replica, warehouse copy, extracts, caching).
- [ ] Is the data already modelled for reporting (for example a star schema, dbt models or the BI tool's semantic layer), or does that work come first?
- [ ] Is any personal or sensitive data included? If yes, why is it needed, and can it be aggregated or masked instead?
- [ ] How much history is needed on day one, and how much over time?
- [ ] Does the dashboard need to show when data was last refreshed? (Recommended: yes.)

---

## 5. Filters, drill-downs and layout

### 5a. Filters

| Filter | Values or type (list, date range, search) | Default value | Applies to (all charts or named ones) | Required or optional | Remembered per user? |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 5b. Drill-downs and links

| From (chart or metric) | To (detail level, another dashboard, record in a source system) | What the user is trying to find out |
|---|---|---|
| | | |
| | | |
| | | |

### 5c. Layout and delivery

- [ ] The first screen answers decision D1 without scrolling or clicking.
- [ ] Order of sections agreed (most important decision first): ________________
- [ ] Devices to support: desktop / tablet / mobile (circle).
- [ ] Brand, colours or accessibility requirements (contrast, colour-blind safe palettes, screen reader text for key numbers): ________________
- [ ] Scheduled delivery needed (email, chat, PDF)? To whom and how often: ________________
- [ ] Export formats allowed (CSV, Excel, PDF, image), and for which audiences: ________________

---

## 6. Row-level security and embedding

Row-level security (RLS) limits which rows each user can see in the same dashboard. Get it wrong and people see data that is not theirs. Design it from your identity data, not from manual lists.

### 6a. Row-level security rules

| Audience or group | Rule in plain words | Attribute it depends on (region, team, account ID, tenant ID) | Where that attribute comes from (identity provider, HR system, host application) | Who maintains the mapping |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### RLS questions

- [ ] What happens when a user has **no** attribute value? (Safe default: they see nothing, not everything.)
- [ ] Can a user belong to more than one region, team or tenant at once?
- [ ] Who may see all rows (administrators, head office), and is that access logged?
- [ ] Do column-level rules apply too (hide a column, not just rows)?
- [ ] Do totals and benchmarks need to show figures the user cannot see row by row (for example "your region against the company average")? This needs a deliberate design.
- [ ] How will RLS be tested? List at least two test users with different access, and what each should and should not see: ________________

### 6b. Embedding

Complete this part if the dashboard will appear inside another application, such as your product, a customer portal or an intranet.

| Question | Answer |
|---|---|
| Host application and where in it the dashboard appears | |
| Who views it (your staff, your customers, the public) | |
| How users are identified to the BI tool (host app issues a signed or guest token, single sign-on, public link) | |
| Tenant model: how one customer is kept from seeing another customer's data | |
| Tenant identifier used in every query (for example `tenant_id` or `account_id`) | |
| Expected number of tenants and viewers at launch and in 12 months | |
| Theming and white-labelling (logo, colours, fonts, removing vendor branding) | |
| Interactions allowed inside the embed (filters, drill-down, export, ad hoc questions) | |
| Licence or edition required for this embedding pattern (check with the vendor) | |
| Who owns the token-signing secret and how it is stored and rotated | |

**Test for embedded tenants**: sign in as two tenants side by side, change the URL, filters and any IDs you can reach, and confirm neither can see the other's data. Repeat after every BI tool upgrade.

### 6c. What your tool calls these features

Each tool names its security and embedding features differently. Use this as a guide when turning the answers above into a build, and confirm against current vendor documentation, as features and editions change.

| Tool | Row-level security | Embedding for external users |
|---|---|---|
| Apache Superset | Row-level security filters on datasets; RLS clauses can be passed in a guest token | Embedded SDK with guest tokens |
| Metabase | Row and column permissions (Pro and Enterprise plans) | Guest embeds; modular and full-app embedding on paid plans |
| Power BI | RLS roles in the semantic model; effective identity in embed tokens | Power BI Embedded ("embed for your customers") |
| Looker | Access filters driven by user attributes in LookML | Signed embedding |
| Tableau | User filters, or data policies on virtual connections | Embedding API, with connected apps for authentication |

---

## 7. Refresh, alerting and failure handling

| Question | Answer |
|---|---|
| What should users see when data is late or a refresh fails (a banner, last-refreshed time, nothing)? | |
| Who is told when a refresh fails, by what channel, and within what time? | |
| Who fixes it, and in what hours (include time zone)? | |
| Data quality checks to run before the dashboard updates (row counts, nulls, totals that must reconcile) | |
| Business alerts: metric, threshold, recipients and channel (for example "net revenue below target by 10% for 3 days, email finance lead") | |
| Maximum acceptable time the dashboard can be stale before it counts as an incident | |

### Business alert register

| Metric | Condition that triggers the alert | Recipients | Channel (email, chat, SMS) | Frequency limit (to avoid alert fatigue) | Action expected |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

---

## 8. Performance targets and acceptance criteria

Agree what "done" means before the build, so acceptance is a check, not a debate.

### 8a. Performance targets

Set targets that suit your users and data volumes. Measure them on production-sized data, not a sample.

| Measure | Target | How it will be measured |
|---|---|---|
| First screen fully loaded, with default filters | | |
| Time for a filter change to update all charts | | |
| Slowest acceptable single chart or query | | |
| Concurrent viewers at peak | | |
| Refresh window (must complete by) | | |

### 8b. Acceptance criteria

| # | Criterion | How it is tested | Tested by | Pass (yes/no) | Date |
|---|---|---|---|---|---|
| A1 | Every metric matches its definition in section 3 and reconciles with the named reference report within the agreed tolerance | Side-by-side comparison for at least two periods | | | |
| A2 | Each decision in section 1a can be answered from the dashboard | Walkthrough with the decision maker | | | |
| A3 | Each RLS test user sees exactly the rows in section 6a, and nothing more | Sign in as each test user | | | |
| A4 | Embedded tenants cannot see each other's data (if section 6b applies) | Two-tenant test in section 6b | | | |
| A5 | Performance targets in section 8a are met | Timed on production-sized data | | | |
| A6 | Refresh runs on schedule, and a forced failure triggers the alert in section 7 | Scheduled run plus one simulated failure | | | |
| A7 | Last-refreshed time and metric definitions are visible to users | Visual check | | | |
| A8 | Definitions, data sources and access rules are documented where the next analyst will find them | Review of documentation | | | |
| A9 | | | | | |
| A10 | | | | | |

---

## 9. Sign-off

### Sign-off checklist

- [ ] Every decision in section 1a has at least one metric that supports it.
- [ ] Every metric in section 3a has a definition, formula, grain, owner and source. No blank cells remain.
- [ ] Conflicting definitions have been resolved and recorded.
- [ ] Every source in section 4 has a named owner and an agreed refresh schedule.
- [ ] Access, RLS and (if relevant) embedding rules are agreed by the security or identity owner.
- [ ] Personal and sensitive data has been minimised and its use agreed.
- [ ] Performance targets and acceptance criteria are agreed and testable.
- [ ] Failure alerts have a named recipient and someone responsible for fixing them.
- [ ] Out-of-scope items and open questions are recorded.
- [ ] Ownership after launch is agreed: who maintains definitions, access and the dashboard itself.

### Approval

| Role | Name | Signature | Date |
|---|---|---|---|
| Business owner | | | |
| Metric owner(s) | | | |
| Data or platform owner | | | |
| Security or identity owner | | | |
| Analyst or builder | | | |

---

## Open questions and decisions log

| # | Question or decision | Raised by | Owner | Due date | Resolution |
|---|---|---|---|---|---|
| Q1 | | | | | |
| Q2 | | | | | |
| Q3 | | | | | |
| Q4 | | | | | |
| Q5 | | | | | |
| Q6 | | | | | |

---

## Want a second opinion?

We use this template at the start of our dashboard and analytics engagements, then build on whichever tool you already use: Apache Superset, Metabase, Power BI, Looker or Tableau. If you have completed it and want a senior engineer to review it, or would like help running the sessions, tell us what your dashboards should answer at [thehigglers.com/services/data-analytics](https://thehigglers.com/services/data-analytics).

---

## Sources (checked 7 December 2026)

Feature names and edition limits in section 6c change often. Check them against current documentation before you build.

- Apache Superset, embedding: https://superset.apache.org/user-docs/using-superset/embedding
- Apache Superset, security: https://superset.apache.org/admin-docs/security/
- Metabase, pricing and plan features: https://www.metabase.com/pricing/
- Metabase, licence and embedding terms: https://www.metabase.com/license/
- Microsoft Learn, row-level security with Power BI Embedded: https://learn.microsoft.com/power-bi/developer/embedded/embedded-row-level-security
- Microsoft Learn, embed for your customers: https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-embed-for-your-customers
- Google Cloud, Looker signed embedding: https://docs.cloud.google.com/looker/docs/signed-embedding
- Tableau and Salesforce documentation: https://help.tableau.com
