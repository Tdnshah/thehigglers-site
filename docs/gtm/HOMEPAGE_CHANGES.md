# Homepage changes for the services hierarchy (7 December 2026)

Source: live https://thehigglers.com/ read on 7 December 2026 (public HTML only; stored block values such as icons and paddings were not visible). Apply in production through the admin after the nested routes are deployed, never before (new paths would 404). Paths follow `SERVICES_ARCHITECTURE.md`.

## 1. "Technology capabilities" card grid

Replace with `docs/gtm/pages/home-capabilities.json` (same block type and field names). Link changes it makes:

| Card | Old href | New href |
|---|---|---|
| CMS & Digital Experience | `/services` | `/services/cms` |
| Commerce & Business Platforms (renamed "Commerce Platforms") | `/services` | `/services/commerce` |
| AI & Custom Software (renamed "AI Engineering") | `/services` | `/services/ai` |
| Cloud & DevOps | `/services` | `/services/devops` |
| Data & Analytics | `/contact-us` | `/services/data-analytics` |
| Web Hosting & Cloud VPS | `/contact-us` | `/services/hosting` |

Other fixes in that block:
- All six cards have "Open link in a new tab" on (`target="_blank"` live). Set `new_tab: false`: internal links should open in the same tab.
- Data & Analytics card has eyebrow `services`, Web Hosting card has eyebrow `/services` (a URL typed into the eyebrow field). Clear both.
- Web Hosting card has no description. Added.
- Tags: Commerce `Vendure, Medusa.js, Odoo` -> `Vendure, Medusa.js, Magento`. Data `Apache Superset, BI, Data Integration` -> `Apache Superset, Metabase, Power BI, Looker, Tableau`. Cloud adds `Kubernetes`. Hosting `Data Storage, Object Storage` -> `Cloud VPS, Managed hosting, Object storage` (**confirm object storage is a plan** with the hosting page).
- "Explore" labels made specific ("Explore commerce", "See hosting plans") so link text makes sense out of context.

## 2. "Our expertise" card grid (Drupal / Commerce / Payload)

| Card | Old href | New href | Notes |
|---|---|---|---|
| Drupal CMS Development | `/drupal-development` | `/services/cms/drupal` | Description spans builds, migrations and modernisation, so the Drupal hub fits better than the development leaf. Use `/services/cms/drupal/development` if you prefer to keep it narrow. |
| Open-source Commerce | `/contact-us` | `/services/commerce` | |
| Payload CMS Development | `/payload-cms-development` | `/services/cms/payload` | |

Copy fixes in this block:
- Commerce description: "Products like Vedure, Medusajs, Magento, Drupal Commerce" -> "Built on Vendure, Medusa.js or Magento." (typos; Drupal Commerce sits under Drupal development, not the commerce practice).
- Commerce tag is one chip "Vendure · Medusa.js · APIs" -> comma-separated `Vendure, Medusa.js, Magento` so it renders as three tags.
- "Learn More" / "Learn more" capitalisation is inconsistent: use "Learn more".

## 3. Calls to action that stay on `/contact-us`

These are correct today and need no path change. Optional: add a service preselection only where the context is one practice (none of these are).

| Location | Label | href |
|---|---|---|
| Header button | Get in touch | `/contact-us` (keep) |
| Hero | Start A Conversation | `/contact-us` (keep; fix casing to "Start a conversation") |
| Process section | Book a discovery call | `/contact-us` (keep) |
| Why work with us | Discuss Your Project | `/contact-us` (keep) |
| FAQ | Have another question? Get in touch | `/contact-us` (keep) |
| Footer CTA | Contact Us | `/contact-us` (keep) |

## 4. Navigation (header and footer, not in the page layout)

| Where | Old | New |
|---|---|---|
| Header (live: Home, Work, Posts, Contact, Shop) | no Services item | add grouped "Services" menu per `SITE_STRUCTURE.md` section 2 |
| Header | Work `/work` | remove until real case studies exist (demo content, `WEBSITE_AUDIT.md` #1) **[owner decision]** |
| Footer | Home, Work, Posts, Contact, Shop | use the footer menus in `SITE_STRUCTURE.md` section 2 |

## 5. Copy that is now inaccurate or unsupported

| Location | Current | Problem | Suggested |
|---|---|---|---|
| Hero meta line | "A global technology consultancy working across CMS, commerce, business applications, and custom software for enterprise, government, and education clients." | "Business applications" was Odoo (dropped). Client sectors are unverified (`WEBSITE_AUDIT.md` #6). Omits data and hosting. | "An open-source engineering company based in India, working with clients globally across CMS, commerce, AI, DevOps, data and hosting." |
| Page title | "Enterprise Software & Cloud Consulting" | Does not match the six practices | "Open-Source Engineering: CMS, Commerce, AI, Data and Cloud" (title only; layout appends the company name) |
| Capabilities card "Commerce & Business Platforms" | title and description mention business systems | Odoo/business platforms are not offered | Renamed in `home-capabilities.json` |
| Capabilities card "AI & Custom Software" | "Purpose-built applications" | The linked page sells AI engineering, not general custom software | Renamed "AI Engineering" **[owner: confirm whether general custom software is still offered; if yes it needs a home page or a line on `/services`]** |
| Capabilities card "Data & Analytics" | "Open-source reporting" | Power BI, Looker and Tableau are commercial tools | Rewritten |
| Our approach | "At The Higglers, we bring..." | Entity name is "The Higglers Company" | "At The Higglers Company, we bring..." |
| FAQ "What kinds of projects do you take on?" | lists CMS, modernisation, custom apps, integrations, infrastructure, AI | Missing commerce, data and analytics, hosting | "We work across content platforms (Drupal, Payload CMS), open-source commerce (Vendure, Medusa.js, Magento), AI engineering, DevOps and cloud, data and analytics, and web hosting. Engagements range from a focused fix to a larger implementation." |
| FAQ "Can you maintain the platform after launch?" | support scope only | Managed hosting is now an offer | Add: "We can also host and manage the servers through our hosting plans or managed hosting." |
| Testimonial | "The Higglers Company is a professional company", Shravan Singhvi, CEO, Creavids.co | Weak and flagged in `WEBSITE_AUDIT.md` #2; not verified here | Keep only if the owner confirms it is real and approved; otherwise remove the section |
| Latest articles | shows "Laravel Rust vs Loco" and "Inkling 2" | Off-strategy per `CONTENT_CLUSTERS.md` | No change required; consider filtering the block to a category later |
