# Original visual assets brief (v1, 6 December 2026)

All assets are original, coded artwork (HTML/CSS/SVG designed by us, rendered to WebP). No stock photos of people, offices or handshakes. No third-party logos or trademarks (no Druplicon, no Payload, AWS or Kubernetes logos): communicate the technology through structure, diagrams and interface motifs, plus plain text labels.

Style: matches `src/styles/theme.css` (Geist type, Space Mono labels, ink `#0b0b0c`, paper `#ffffff`, soft `#f5f4f2`, line `#e4e2dd`). Each practice has its own accent (see `BLOCK_CONTRACT.md`: drupal = deep ocean blue, payload = monochrome plus one warm signal colour, devops = teal/signal green on ink, ai = violet, support = calm green). Clean geometric, precise, technical; generous negative space; no clip-art.

Output: `design/art/out/<name>.webp` at 2x (sizes below are the 1x box), plus `design/art/src/<name>.html` source, plus `design/art/manifest.json` with `{ name, file, width, height, alt }`. Alt text describes what the image shows and why it matters (no "image of").

| name | size (1x) | used in | concept |
|---|---|---|---|
| `drupal-hero` | 1200x900 | Drupal development hero (`split`) | An exploded, layered view of a Drupal platform: content model (entity/field cards), configuration in code, custom modules, theme layer, APIs to external systems. Blue accent. |
| `drupal-architecture` | 1600x900 | Drupal development architecture section | Reference architecture diagram: editors, Drupal core plus contrib plus custom modules, caching layers (Varnish/CDN), search, database, integrations (CRM, SSO, DAM), CI/CD into environments. |
| `drupal-migration-hero` | 1600x900 | Drupal migration hero (`technical`) | Migration path diagram: Drupal 7 and Drupal 10 sources to Drupal 11, with audit, upgrade status, Migrate API, content mapping, redirects, QA gates. |
| `drupal-migration-process` | 1600x900 | Drupal migration architecture section | Source to destination content mapping: content types and fields mapped, URL redirect table, validation checks. |
| `drupal-support-hero` | 1200x900 | Drupal support hero (`product`) | An original maintenance dashboard mockup: security advisories queue, update status, uptime, Core Web Vitals, backup status, release calendar. Calm green accent. |
| `payload-hero` | 1200x900 | Payload hero (`product`) | Original admin-panel plus code split: a collection config in TypeScript on one side, the generated admin edit view on the other. Monochrome with warm signal colour. |
| `payload-architecture` | 1600x900 | Payload architecture section | Payload inside a Next.js app: collections, globals, access control, hooks, Local API, REST/GraphQL, database adapter (Postgres/MongoDB), storage adapter, front end routes, live preview. |
| `devops-hero` | 1600x900 | DevOps hero (`dark` or `visual`) | Infrastructure topology on ink: pipeline stages, container clusters, environments, observability signals; teal/green signal lines. |
| `devops-pipeline` | 1600x900 | DevOps architecture section | CI/CD reference pipeline: commit, build, test, scan, artefact, staged deploys, approvals, rollback, monitoring feedback loop; IaC alongside. |
| `ai-hero` | 1200x900 | AI hero (`editorial`) | Agent workflow graph: input, retrieval over private knowledge, model, tools/actions, human review gate, evaluation loop. Violet. |
| `ai-architecture` | 1600x900 | AI architecture section | RAG and agent reference architecture: ingestion, chunking, embeddings, vector store, retrieval, guardrails, LLM, tool calls, audit log, evaluation. |
| `resource-drupal-checklist` | 800x1000 | Lead magnet cover | Cover for "Drupal 10 to 11 upgrade checklist". |
| `resource-drupal-maintenance` | 800x1000 | Lead magnet cover | Cover for "Drupal maintenance checklist". |
| `resource-payload-guide` | 800x1000 | Lead magnet cover | Cover for "Payload CMS implementation planning guide". |
| `resource-devops-checklist` | 800x1000 | Lead magnet cover | Cover for "DevOps readiness checklist". |
| `resource-ai-readiness` | 800x1000 | Lead magnet cover | Cover for "AI readiness assessment". |
| `newsletter-art` | 1200x800 | Newsletter block | "The Higglers Engineering Brief": an abstract issue layout, five short items, mono labels. |
| `og-default` | 1200x630 | Default social preview | The Higglers wordmark text plus tagline on ink with periwinkle accent. |
| `og-drupal`, `og-payload`, `og-devops`, `og-ai` | 1200x630 | Service social previews | Service name plus accent motif. |
