# Service page blocks: implementation notes

Built to `docs/gtm/BLOCK_CONTRACT.md` on branch `feature/service-pages-gtm`. Not committed.

## Blocks added

All twelve sit in the block picker under **Service pages**, each with an icon. Every section block except `service_hero` has the shared Appearance fields (width, heading_align, background, padding_top, padding_bottom, background_image, image_overlay, image_position, text_color). On these blocks **width defaults to `wide`**; only the intro text is capped at about 46rem.

| Block | Fields (Appearance omitted) | Variants and notes |
| --- | --- | --- |
| `service_hero` | variant, accent, eyebrow, headline, subheadline, audience, primary/secondary CTA label and href, image, image_caption, highlights (label, max 5), proof_note | Variants: editorial, split, visual, technical, dark, product, minimal. Accents: brand, drupal, payload, devops, ai, support. Wrap words in `*asterisks*` to colour them. It renders as `h1` when it is the first block. The page's accent comes from the first hero. Dark and visual heroes switch the header to its pill form. |
| `audience_section` | eyebrow, heading, description, roles (role, concern, we_help) | |
| `problem_solution` | eyebrow, heading, description, items (problem, impact, solution) | Numbered rows; the solution sits in an accent-tinted panel. |
| `architecture_section` | eyebrow, heading, description, image, image_caption, layout, callouts (title, description) | Layouts: image_full (default), image_right, image_left. Side-by-side only at 1200px and up. Callouts use a 2-column grid. |
| `process_steps` | eyebrow, heading, description, style, steps (phase, title, description, deliverable) | Styles: timeline (with a vertical connector and a phase column at 900px and up) or columns (horizontal grid with a top connector). |
| `tech_stack` | eyebrow, heading, description, groups (label, items as comma-separated text) | 12rem label column; text chips, no logos. |
| `engagement_models` | eyebrow, heading, description, models (name, best_for, includes, commitment, cta_label, cta_href, featured) | auto-fit minmax(18rem). CTA pinned to the bottom. A featured model renders as an ink card with a "Recommended" badge. |
| `case_studies` | eyebrow, heading, description, items (kind, sector, title, challenge, approach, outcome, tags, image, href) | Grid of 2 or 3 columns. `kind` shows the badge "Capability example" or "Client project". The whole card is clickable when `href` is set. |
| `proof_points` | eyebrow, heading, items (value, label, note) | Values stay on one line (container-query sizing). Four items give four columns. |
| `cta_band` | style, eyebrow, heading, description, primary/secondary CTA, reassurance | Styles: assessment, call, resource, dark. Grid is 2fr / minmax(18rem,1fr), with a faint motif bottom right. |
| `newsletter_signup` | eyebrow, heading, description, benefits (one per line), form, button_label, consent_text, layout | Layouts: card (two columns) or inline (fields and button in one row). |
| `lead_magnet` | eyebrow, title, description, contents (one per line), cover_image, resource_id, file_url, form, button_label | The section renders `id="<resource_id>"`, so CTAs can link to `#<resource_id>`. Layout is two columns with the form at least 24rem wide. The download link appears after a successful submit and receives focus. |
| `form_section` (amended) | new `service` field after `form` | The first instance renders `id="enquiry"` (later ones get `enquiry-2`, and so on). |

### Shared behaviour

- **Accent colours** are in `theme.css`. Each `[data-accent]` sets `--service-accent`, `--service-accent-soft` and `--service-accent-bright`. Components use `--accent-fg`, `--accent-tint` and `--accent-on`, which switch to the bright value on dark or ink backgrounds.
  - The colours follow the artwork: drupal #0d4f8b, payload #b93d0b (bright #ff5b1f), devops #0f766e (bright #2dd4bf), ai #6b46e5, support #2e7d5b.
  - Payload and devops use darker text shades because the artwork hexes fail AA on white. The artwork hex is kept as the bright variant used on dark backgrounds.
- **CTA tracking**: every CTA carries `data-track="cta_click"` and `data-track-label="<block>:<label>"`.
- **Form events**: after a confirmed success, newsletter, lead magnet and form_section dispatch `higglers:form-success` with detail `{form, service, resource_id}`.
  - No event fires on validation or network errors.
- **Form prefill** (`src/scripts/form-flow.ts`):
  - Fills `source_page`, `utm_*` and `resource_id`.
  - `?service=` overrides the block's `service` value, which is used only when nothing is selected. Values are checked against the select's options.
- **Form states**:
  - Loading: spinner and `aria-busy`.
  - Validation: focus moves to the first invalid field.
  - Error: shown in the plugin's live status area.
  - Success: a designed panel that receives focus.
  - Missing form: if the form id does not exist, a "get in touch" fallback is shown.
- **Consent text**: a "Privacy policy: URL" line in the help text is turned into a real "privacy policy" link inside the consent label.
- **Motion and images**: all motion respects `prefers-reduced-motion`. No image is cropped, except the full-bleed `visual` hero, which uses the focal point.

## Files

New:
- `src/components/blocks/`: ServiceHeroBlock, AudienceSectionBlock, ProblemSolutionBlock, ArchitectureSectionBlock, ProcessStepsBlock, TechStackBlock, EngagementModelsBlock, CaseStudiesBlock, ProofPointsBlock, CtaBandBlock, NewsletterSignupBlock, LeadMagnetBlock (all `.astro`)
- `src/components/site/ServiceSection.astro`
- `src/utils/blocks.ts`
- `src/scripts/form-flow.ts`
- `src/styles/forms-theme.css`
- `docs/gtm/IMPLEMENTATION_NOTES.md`
- `design/qa/*`

Changed:
- `seed/seed.json` and `seed/seed.prod.json`, which have identical block types and layout
- `seed/home-page.json`
- `emdash-env.d.ts` (regenerated)
- `src/styles/theme.css`, which gained the accent tokens and `.sr-only`
- `src/components/site/Button.astro`, which gained the `accent` variant, attribute passthrough and a focus ring
- `src/components/site/SiteHeader.astro`, which gained the pill header over ink heroes
- `src/components/site/SiteFooter.astro`
- `src/components/blocks/FormSectionBlock.astro`
- `src/utils/block-components.ts`: registers the renderers; `startsWithHero` now includes `service_hero`; adds `pageAccent()`
- `src/pages/[slug].astro`: page accent wrapper and service slugs
- `src/pages/index.astro`
- `src/layouts/Base.astro`
- The default contact links in the header, footer, index, Base, seeds and home-page.json changed from `/contact` to `/contact-us`.

## How editors use the blocks

1. Edit a page and add blocks from **Service pages**. Start with a Service hero, choose a **Layout** and a **Practice colour**. The rest of the page picks up that colour.
2. In the headline, wrap words in `*asterisks*` to colour them.
3. Repeater items: list fields such as tags, contents, benefits and stack items are written comma-separated or one per line, as each field label says.
4. Forms:
   - Set **Form** to the form id: `newsletter`, `resource-request` or `project-enquiry`.
   - On a Form block, set **Service** to preselect the service.
   - On a Lead magnet, set **Resource ID** (it is also the anchor) and **File URL**, for example `/resources/drupal-11-upgrade-checklist.pdf`.
5. To link to the enquiry form, use `#enquiry`. Add `?service=<value>` to preselect a service from another page.
6. Leave Appearance at its defaults unless a section needs a dark or soft background.

## Verification

Done, all against a throwaway SQLite database on `localhost:4322`:
- Seed validation passed. A fresh database seeded with all 24 block types, and `emdash-env.d.ts` regenerated with the new types.
- Running `scripts/sync-schema.mjs` against local 4322 reports "In sync".
- The three forms were created with `node scripts/create-forms.mjs --url http://localhost:4322 --notify test@example.com --apply`.
- `pnpm typecheck` passed (0 errors, 0 warnings). `pnpm build` completed.
- I built a `block-gallery` page that uses every block (30 sections) and seven `qa-hero-<variant>` pages.
  - Screenshots are in `design/qa/`: full pages, `sections/`, the heroes, and the e2e success states.
  - I inspected them at 1440 and 390 and fixed every issue I found.
- The Playwright end-to-end check passed all 19 cases:
  - `id="enquiry"`; `?service=` overriding the block value; the block value preselecting the service; `source_page` and `utm_*` filled.
  - On an empty submit, focus moves to the first invalid field and no event fires.
  - Success event payloads for all three forms, with focus on the confirmation panel or download link.
  - The lead magnet id equals `resource_id`, and `resource_id` is filled.
  - The newsletter greets the subscriber by first name.
  - A network error shows a message and fires no event.
  - A missing form shows the fallback.

Not verified:
- Production: not touched.
- Browsers other than Chromium; real screen readers (structure and ARIA were checked in code only).
- Behaviour without JavaScript: the forms plugin needs JS, and the lead magnet download link never appears without it.
- The real page JSONs in `docs/gtm/pages/` are not loaded yet.
- Email delivery from the forms plugin.

## Production sync (after the PR is merged and deployed)

The seed is not re-applied on deploy. Run these from your own machine with an `EMDASH_TOKEN` that has schema scope. Keep the token out of files and chat.

1. Dry run first, and check that the plan matches the list below:
   `EMDASH_TOKEN=... node scripts/sync-schema.mjs --url https://thehigglers.com --seed seed/seed.prod.json`
2. The plan should contain:
   - Create 12 block types: service_hero, audience_section, problem_solution, architecture_section, process_steps, tech_stack, engagement_models, case_studies, proof_points, cta_band, newsletter_signup, lead_magnet.
   - Amend `form_section` with the new `service` field.
   - Add the 12 new types to `pages.layout` allowed types (maxItems stays 30).
3. Apply the same command with `--apply`, then run the dry run again. It should report "In sync".
   - If the script cannot change the `pages.layout` allowed types, add them in the admin UI.
4. Create the forms on production with `scripts/create-forms.mjs`, pointing at production with your real notify address. That script belongs to the analytics engineer.
5. Compare `GET /_emdash/api/schema/block-types` and `/_emdash/api/schema/collections` against `seed/seed.prod.json`.

## Open issues

- **project-enquiry form**: the optional Budget and Timeline selects have no empty option, so the first option is submitted by default. Add a "Select..." or "Not sure" first option in `create-forms.mjs`.
- **Consent help text**: the form definitions hold a raw "Privacy policy: URL" line, which is linkified in the browser. A cleaner fix is to change the definitions.
- **Newsletter image**: `newsletter_signup` has no `image` field (the contract has none), but ART_BRIEF mentions newsletter art. The card uses an abstract motif instead.
- **Lead magnet gate**: this is a soft gate. The PDFs are public under `/resources/`.
- **Block descriptions**: block types have no `description`, because sync-schema does not pass it.
- **Submit button colour**: the form_section submit button keeps the existing site accent (pale periwinkle). It was left as is to match the current site.

## Service pages loaded locally (round 2)

On localhost:4322 only:
- The six `docs/gtm/pages/*.json` pages plus a `services` hub were loaded and published. Art comes from the local media library, and the SEO image is the matching `og-*` asset.
- QA results are in `design/qa/pages/qa-results.json`, with screenshots in `design/qa/pages/`.

Component fixes from this pass:
- **CTA buttons**: long labels wrap instead of overflowing on mobile. On desktop the CTA band's actions column sizes to the button, so the label stays on one line.
- **Process steps (columns style)**: never leaves a lone step on its own row.
- **Engagement models**: four models show as a 2x2 grid.
- **Proof points**: with 5 or 6 items, each row starts flush left, with a rule between rows.
- **Service hero**:
  - Headlines over 60 characters drop one size.
  - On the product variant, a caption over 48 characters moves under the window, and the address bar reads "preview".
- **Lead magnet**: lighter padding under 560px.

## QA tooling (scratchpad, not committed)

Folder: `/tmp/claude-501/s/642455256799/scratchpad/qa/`
- `build_gallery.py`: builds the gallery and hero page JSONs.
- `load.sh`: creates or updates the pages through the emdash CLI.
- `shoot.mjs`: screenshots at 1440 and 390, with `--full` or `--sections`.
- `forms-e2e.mjs`: the form end-to-end checks.

Playwright runs from the npx cache with `NODE_PATH` set.

Throwaway server:
- URL: http://localhost:4322
- Database: `/tmp/claude-501/s/642455256799/scratchpad/qa.db`
- Uploads: `/tmp/claude-501/s/642455256799/scratchpad/qa-uploads`
