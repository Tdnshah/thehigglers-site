# Payload CMS development: page brief

Slug: `payload-cms-development`. Content: `payload-cms-development.json` (about 2,980 words of visible copy, 17 blocks). Lead magnet: `../resources/payload-implementation-guide.md`.

## Audience

- **Teams evaluating Payload**: product owners and tech leads who like the code-first model but need confidence on fit, hosting and cost before committing.
- **Teams already on Payload**: in-house or inherited projects with tangled access rules, risky migrations, slow pages or a stalled 2.x to 3.x upgrade.
- **Product teams on Next.js**: want structured content, auth and an admin panel inside the app they already ship.

## Problems the page addresses

1. Content models shaped like page designs, so reuse and redesigns are expensive.
2. Access control scattered across collection and field functions; the Local API skips access control by default (`overrideAccess` defaults to `true`).
3. Postgres push mode and production migrations mixed, causing failed or unreviewed schema changes.
4. Uploads written to ephemeral filesystems, and the 4.5 MB server upload limit on Vercel.
5. Scheduled publish and jobs configured with no runner, so they never execute.
6. 2.x to 3.x upgrades postponed because they touch config, custom components and data.

## Differentiation

- Honest fit section ("when Payload is a good fit, and when to pause") instead of selling the platform to everyone.
- Engineering discipline made concrete: access matrix, migration discipline, job runner per host, storage adapter from day one.
- Ownership: code in the client's repository, data in their database, MIT licence, no proprietary layer.
- Current awareness: Payload Cloud paused for new projects, 4.0 in beta, Slate deprecated; we build on 3.x and keep the 4.0 move small.
- Payload only: no comparisons with other CMSs. One related link to DevOps for hosting.

## Page structure (deliberately not the generic template)

Hero (`product`, accent `payload`) > proof points (verifiable platform facts, not company claims) > audience > problem/solution > architecture (`image_full`) > services (14) > fit check (rich text) > process (timeline) > tech stack > deliverables > engagement models > capability examples > CTA band > lead magnet > FAQ (9) > related > enquiry form.

## Search intent

- **Primary keyword**: payload cms development
- **Secondary**: payload cms agency; hire payload cms developer; payload cms next.js; payload cms migration; payload cms 2 to 3 upgrade
- Intent: commercial investigation, with informational support (FAQ, architecture). Comparison keywords (for example "payload cms vs strapi") are intentionally not targeted on this page per the Payload-only rule.
- SEO title (47 chars): "Payload CMS Development Services | The Higglers Company". Description (139 chars).
- Schema: Service, FAQPage, BreadcrumbList.

## Conversion action

- Primary: project enquiry (`#enquiry`, form `project-enquiry`, service `payload-cms`) from hero, engagement models, CTA band and FAQ.
- Secondary: gated planning guide (`resource-request`, `resource_id` `payload-implementation-guide`).
- Tertiary: related article on headless fit.

## Notes for integration and review

- Hero and CTA band secondary CTAs link to the headless article, because the contract defines no anchor for the lead magnet section. If the lead magnet gets an id, consider pointing secondary CTAs there instead.
- `reassurance` ("A senior engineer replies within two working days.") is a service commitment: confirm the owner is happy to make it.
- "Delivered Payload projects" in the hero proof note is based on owner confirmation. No client names, metrics or partnership claims are made.
- Process and engagement durations are labelled estimates and assume AI-assisted delivery; confirm against current capacity.
- Facts to recheck before publishing and quarterly: latest 3.x version, 4.0 stable status, Payload Cloud status, ecommerce plugin beta status, supported Node.js and Next.js versions.

## Sources (checked 6 December 2026)

- Licence (MIT): https://github.com/payloadcms/payload/blob/main/LICENSE.md
- Releases (3.94.2 latest stable on 24 November 2026; 4.0 betas): https://github.com/payloadcms/payload/releases
- 4.0 beta announcement (19 October 2026; admin redesign, framework adapters, TanStack Start, MCP): https://payloadcms.com/posts/blog/payload-4-beta-redesigned-admin-tanstack-mcp
- 3.0 to 4.0 migration guide: https://payloadcms.com/docs/beta/migration-guide/v4
- 2.x to 3.x migration guide: https://payloadcms.com/docs/beta/migration-guide/v3
- Payload joins Figma (17 June 2025): https://payloadcms.com/blog/payload-is-joining-figma and https://www.figma.com/blog/payload-joins-figma/
- Payload Cloud status (new deployments paused, existing projects continue, self-hosting): https://payloadcms.com/payload-has-joined-figma
- Installation and requirements (Next.js app folder, Node.js and Next.js versions, `withPayload`): https://payloadcms.com/docs/getting-started/installation
- Database adapters (MongoDB, Postgres, SQLite): https://payloadcms.com/docs/database/overview
- Migrations (push mode, `prodMigrations`, CI): https://payloadcms.com/docs/database/migrations
- Access control: https://payloadcms.com/docs/access-control/overview
- Local API (`overrideAccess` default, transactions): https://payloadcms.com/docs/local-api/overview
- Authentication (cookies, JWT, API keys, lockout, sessions): https://payloadcms.com/docs/authentication/overview
- Versions and drafts, scheduled publish via jobs: https://payloadcms.com/docs/versions/overview and https://payloadcms.com/docs/versions/drafts
- Jobs queue (runners, serverless caveats): https://payloadcms.com/docs/jobs-queue/overview
- Live preview: https://payloadcms.com/docs/live-preview/overview
- Localisation: https://payloadcms.com/docs/configuration/localization
- Rich text (Lexical, Slate deprecated, BlocksFeature): https://payloadcms.com/docs/rich-text/overview
- Uploads and image sizes: https://payloadcms.com/docs/upload/overview
- Storage adapters (S3, Azure, GCS, Vercel Blob, Uploadthing, R2 beta; `clientUploads`): https://payloadcms.com/docs/upload/storage-adapters
- Deployment (any Next.js host, ephemeral filesystems, Docker standalone): https://payloadcms.com/docs/production/deployment
- Official plugins list: https://payloadcms.com/docs/plugins/overview
- Multi-tenant plugin: https://payloadcms.com/docs/plugins/multi-tenant
- Ecommerce plugin (beta, Stripe adapter): https://payloadcms.com/docs/ecommerce/overview
- Serverless connection pooling: https://vercel.com/guides/connection-pooling-with-functions and https://neon.com/docs/guides/serverless-connection-pooling
- Internal: market research (no credible Payload market statistic; position on developer-led, Next.js-adjacent projects): `docs/gtm/market-research.md`
