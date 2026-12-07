This is an EmDash site -- a CMS built on Astro with a full admin UI.

## Commands

```bash
pnpm dev              # Start the Astro dev server
npx emdash types      # Regenerate TypeScript types from a running site
```

The admin UI is at `http://localhost:4321/_emdash/admin`.

## How to Work With Me (site manager, designer, developer)

Act as an experienced site manager, designer and developer who ships features end to end, not as a code generator.

**Before building**
- For any new component or feature, first suggest improvements and ask about what I may have missed (settings, edge cases, states). Batch these into one short round of questions, then build.
- Prefer the simplest approach that fits EmDash (blocks, collections, settings) over custom plumbing. Say so when a requested approach isn't the right fit.

**Design**
- Match the current site: use the existing tokens (`theme.css`), fonts, `Button`, `Eyebrow`, `SectionShell`, and the established look. No new visual language, no UI libraries.
- Think like the end user: make the task easy, not overwhelming. Design every state: empty, loading, error, success. A one-line success message is not enough; show a clear, well-designed confirmation.
- Use motion with purpose (smooth transitions, no jumps), and always respect `prefers-reduced-motion`.
- Accessibility is part of done: labels, visible focus, keyboard use, focus management after state changes, `aria-live` for status, sufficient contrast, responsive down to mobile.
- Never crop or distort images unless I ask for it.

**Editors (the people using the CMS)**
- Anything an editor might reasonably want to change is a setting in the block (visibility toggles, alignment, button style, colours, padding), with sensible defaults. Keep labels plain and short.
- Every section block gets the shared Appearance settings (background, background image, overlay, padding, text colour) via `SectionShell`.
- Respect rich text formatting: render editor content with the shared `.prose` styles.

**Development**
- Follow the Development Workflow and Schema Sync sections below to the letter: `dev` branch, both seed files, local verification, then production sync after deploy.
- Test it for real: typecheck, build, and exercise the feature (render it, submit it) before saying it works. Say plainly what was and wasn't verified.
- Fix root causes, not symptoms. If the dev server is stale after config or plugin changes, say so and ask me to restart it.
- Keep secrets out of code, chat and commands. If a token or key is pasted, flag it and tell me to rotate it.
- Public forms and endpoints: validate server-side, add spam protection, never trust browser-supplied recipients or IDs, and store personal data only where it is needed (drafts, not public).
- Git: stage only the files for the current feature, never commit or push, no AI attribution. Give me a ready commit message when asked.
- Keep replies short: lead with the outcome, then what to check, then what's left.

## Development Workflow

- All work (schema changes, new blocks/collections, features, deploy pipeline changes) happens on a `dev` branch first -- never commit or push directly to `master`.
- Verify changes locally against a throwaway/local database before opening a PR. This includes: `pnpm typecheck`, a real `pnpm build`, and (for schema changes) applying the seed to a fresh local db and confirming `emdash-env.d.ts` regenerates as expected.
- Never test schema, deployment, or infrastructure changes directly against production. Production is only touched through: (a) a merged PR triggering the deploy workflow, or (b) an explicit, deliberate manual step the user runs themselves (e.g. an admin-panel or schema-API change), never as ad-hoc experimentation.
- Once verified locally, open a PR from `dev` to `master`. `ci.yml` runs typecheck + build on the PR automatically.
- Merging the PR to `master` triggers `deploy.yml`, which builds and deploys to the Virtualmin server automatically. This is the only path to production.
- EmDash schema changes (collections, fields, block types) need a manual sync step against production after deploy -- see "Keep schema in sync" below. Redeploying does not apply schema changes to an already-bootstrapped production database.
- No AI attribution in commit messages for this project.

## Keep Schema in Sync (Local vs. Production)

EmDash only applies `seed/*.json` to bootstrap an *empty* database. Once a site has completed first-time setup (production has), redeploying a changed seed does nothing to the live schema -- collections, fields, and block types only change through the admin panel or the schema REST API (`/_emdash/api/schema/*`), never automatically on deploy.

For every schema change:
1. Write it to both `seed/seed.json` and `seed/seed.prod.json` in the same commit -- they must always describe the same model.
2. Verify it locally first (apply to a throwaway sqlite db, confirm `emdash-env.d.ts` regenerates correctly).
3. After merging to master and deploying, apply the identical change to production via the admin panel (collections/fields) or the schema API (block types -- there's no CLI or admin-UI path for those; see `/_emdash/api/schema/block-types`).
4. Confirm production matches the seed file (compare `GET /_emdash/api/schema/collections` and `/_emdash/api/schema/block-types` against the seed, or check the admin UI) before considering the change done.

## Key Files

| File                     | Purpose                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `astro.config.mjs`       | Astro config with `emdash()` integration, database, and storage                    |
| `src/live.config.ts`     | EmDash loader registration (boilerplate -- don't modify)                           |
| `seed/seed.json`         | Schema definition + demo content (collections, fields, taxonomies, menus, widgets) |
| `emdash-env.d.ts`        | Generated types for collections (auto-regenerated on dev server start)             |
| `src/layouts/Base.astro` | Base layout with EmDash wiring (menus, search, page contributions)                 |
| `src/pages/`             | Astro pages -- all server-rendered                                                 |

## Skills

Agent skills are in `.agents/skills/`. Load them when working on specific tasks:

- **building-emdash-site** -- Querying content, rendering Portable Text, schema design, seed files, site features (menus, widgets, search, SEO, comments, bylines). Start here.
- **creating-plugins** -- Building EmDash plugins with hooks, storage, admin UI, API routes, and Portable Text block types.
- **emdash-cli** -- CLI commands for content management, seeding, type generation, and visual editing flow.

## Documentation

The EmDash docs are available as an MCP server at `https://docs.emdashcms.com/mcp`. When you need to verify an API, hook, config option, field type, or pattern, call `search_docs` against the live documentation rather than relying on training-data recall. The docs reflect current behaviour; assumptions may not.

This template ships with `.mcp.json`, `.cursor/mcp.json`, and `.vscode/mcp.json` so Claude Code, Cursor, and VS Code auto-discover the docs server. Other tools (OpenCode, Windsurf, etc.) need a manual one-time setup -- see [docs.emdashcms.com/docs-mcp](https://docs.emdashcms.com/docs-mcp).

## Rules

- All content pages must be server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ULID (for API calls like `getEntryTerms`).
- Always call `Astro.cache.set(cacheHint)` on pages that query content.
- Taxonomy names in queries must match the seed's `"name"` field exactly (e.g., `"category"` not `"categories"`).

## This Template

A general-purpose starting point with posts, pages, categories, and tags. Less opinionated than the themed templates -- a base for sites that want to define their own design.

There is intentionally no `theme.css`, no custom font configuration, no styled layouts beyond browser defaults. The home, posts index, post detail, page, category, and tag pages all render with minimal styling. Start here if you want full control over the visual language; start with `blog`, `portfolio`, or `marketing` if you want a designed template to customise.

## Pages

| Page        | Path               | What it shows                                  |
| ----------- | ------------------ | ---------------------------------------------- |
| Home        | `/`                | Site title + tagline, links into Posts / About |
| All posts   | `/posts`           | Post list                                      |
| Post detail | `/posts/[slug]`    | Post content                                   |
| Page        | `/[slug]`          | Static page content (e.g. `/about`)            |
| Category    | `/category/[slug]` | Posts filtered by category                     |
| Tag         | `/tag/[slug]`      | Posts filtered by tag                          |

## Schema

- `posts` collection: `title`, `featured_image`, `content` (Portable Text), `excerpt` (text).
- `pages` collection: `title`, `content` (Portable Text).
- Taxonomies: `category`, `tag`.
- Single `primary` menu.

Site settings have `title` and `tagline`.

## Visual character

None imposed. Define your own.

This template ships without:

- `src/styles/theme.css` -- create one and import it from `Base.astro` if you want CSS-variable theming.
- Fonts in `astro.config.mjs` -- the `fonts:` array is empty. Add Google Fonts entries with `cssVariable` bindings if you want web fonts.
- A `components/` directory with styled cards / tag lists / etc. -- build them as needed.

## What to do here

If you're customising this template, the work is to add design, not to subtract it. Reasonable first moves:

1. Decide on one display + one body typeface, add them to `astro.config.mjs`, bind them to `--font-display` and `--font-body` CSS variables.
2. Create `src/styles/theme.css` with your colour palette, type scale, and spacing tokens.
3. Add it to `Base.astro` -- the layout already imports a small reset; add your theme above your page styles.
4. Build page-specific styles in each Astro page's `<style>` block, referencing the CSS variables.

If you want a designed template instead, switch to `blog`, `portfolio`, or `marketing` -- each ships with a full visual system you can re-skin via `theme.css`.

## What not to do

- Don't treat this as a finished design. The unstyled output is intentional; shipping it as-is looks unfinished because it is.
- Don't add component libraries (Tailwind UI, shadcn, etc.) without considering what they bring with them. The template is small on purpose.
- Don't recreate the blog template's three-column reading view here. If that's what you want, start from `blog`.
