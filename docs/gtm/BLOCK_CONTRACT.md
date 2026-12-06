# Service page block contract (v1, 6 December 2026)

Single source of truth shared by the implementation, content, visual and analytics work on branch `feature/service-pages-gtm`. Content JSON must use exactly these field names. Implementation must render exactly these fields.

## General rules

- Every new section block gets the shared Appearance fields via `SectionShell` (same names as existing blocks): `background`, `padding_top`, `padding_bottom`, `background_image`, `image_overlay`, `image_position`, `text_color`, `width`, `heading_align`. Content JSON may set `background` (`default|white|soft|dark|accent`) and paddings; omit the rest.
- `href` / `*_href` fields are site-relative (`/contact-us?service=drupal-development`) or absolute https.
- Text fields marked "lines" hold one item per line (`\n` separated).
- Image fields in content JSON use a placeholder string `"art:<asset-name>"`; integration replaces it with a real media object after upload. Asset names are listed in `docs/gtm/ART_BRIEF.md`.
- CTAs: any rendered link/button from these blocks carries `data-track="cta_click"` and `data-track-label="<block>:<label>"` (analytics contract below).

## Service accents (visual identity per practice)

`accent` select on `service_hero` (and inherited by the page via a CSS custom property `--service-accent` set on the hero and on `<main>` if feasible):

| value | practice | direction |
|---|---|---|
| `brand` | default | existing periwinkle |
| `drupal` | Drupal pages | deep ocean blue |
| `payload` | Payload CMS | monochrome, high-contrast, a single warm signal colour |
| `devops` | DevOps and cloud | teal / signal green on ink |
| `ai` | AI engineering | violet |
| `support` | Support and maintenance | calm green |

Exact hex values are chosen by the implementation, must meet WCAG AA against their backgrounds, and live in `theme.css` as tokens.

## New block types

### `service_hero`
`variant` select: `editorial` (typographic, no image or small inline art), `split` (text left, image right), `visual` (full-width image under/behind text with overlay), `technical` (text plus a diagram panel, mono labels), `dark` (ink background, high contrast, image optional), `product` (text plus a framed interface mockup), `minimal` (short, centred, consulting tone).
Fields: `variant`, `accent`, `eyebrow` (string), `headline` (text), `subheadline` (text), `audience` (string, e.g. "For CTOs, product owners and Drupal leads"), `primary_cta_label`, `primary_cta_href`, `secondary_cta_label`, `secondary_cta_href`, `image` (image), `image_caption` (string), `highlights` (repeater: `label` string, max 5, short chips), `proof_note` (string, small line under CTAs).
When first on the page it behaves like the current hero (overlay header). It must not reuse the orbital artwork.

### `audience_section`
`eyebrow`, `heading`, `description`, `roles` (repeater: `role` string, `concern` text, `we_help` text).

### `problem_solution`
`eyebrow`, `heading`, `description`, `items` (repeater: `problem` string, `impact` text, `solution` text).

### `architecture_section`
`eyebrow`, `heading`, `description`, `image` (image), `image_caption` (string), `layout` select `image_right|image_left|image_full`, `callouts` (repeater: `title` string, `description` text). Callouts render numbered.

### `process_steps`
`eyebrow`, `heading`, `description`, `style` select `timeline|columns`, `steps` (repeater: `phase` string e.g. "Week 1", `title` string, `description` text, `deliverable` string).

### `tech_stack`
`eyebrow`, `heading`, `description`, `groups` (repeater: `label` string, `items` string comma separated). Rendered as labelled chip rows. Text only, no third-party logos.

### `engagement_models`
`eyebrow`, `heading`, `description`, `models` (repeater: `name` string, `best_for` text, `includes` text lines, `commitment` string e.g. "Fixed scope, 2 to 3 weeks (estimate)", `cta_label` string, `cta_href` string, `featured` boolean).

### `case_studies`
`eyebrow`, `heading`, `description`, `items` (repeater: `kind` select `client_project|capability_example`, `sector` string, `title` string, `challenge` text, `approach` text, `outcome` text, `tags` string comma separated, `image` image, `href` string).
`kind` renders a visible badge: "Client project" or "Capability example". Content must use `capability_example` unless a project is verified and approved.

### `proof_points`
`eyebrow`, `heading`, `items` (repeater: `value` string, `label` string, `note` string for source or qualifier). Verifiable facts only (e.g. "9 Dec 2026" / "Drupal 10 end of life" / "Source: drupal.org").

### `cta_band`
`style` select `assessment|call|resource|dark`, `eyebrow`, `heading`, `description`, `primary_cta_label`, `primary_cta_href`, `secondary_cta_label`, `secondary_cta_href`, `reassurance` (string, e.g. "A senior engineer replies within two working days.").

### `newsletter_signup`
`eyebrow`, `heading`, `description`, `benefits` (text lines), `form` (string, default `newsletter`), `button_label`, `consent_text` (text), `layout` select `inline|card`.

### `lead_magnet`
`eyebrow`, `title`, `description`, `contents` (text lines: what is inside), `cover_image` (image), `resource_id` (string, e.g. `drupal-11-upgrade-checklist`), `file_url` (string, e.g. `/resources/drupal-11-upgrade-checklist.pdf`), `form` (string, default `resource-request`), `button_label`.
The rendered section carries `id="<resource_id>"` so CTAs can link to `#<resource_id>`. Gated: the form shows first; on success the download link appears and focus moves to it.

### Amendment: `form_section`
Add `service` (string): preselects the service select of the enquiry form. A `?service=<value>` query parameter overrides it. The rendered section carries `id="enquiry"` (first form on the page) so on-page CTAs can link to `#enquiry`. Content uses `#enquiry` for on-page primary CTAs and `/contact-us?service=<value>` from other pages.

## Reused existing blocks

`card_grid` (capabilities, deliverables, related resources via `link-row`), `faq_section` (`items`: `question`, `answer`, plain text), `rich_text`, `text_image`, `latest_writing`.

## Forms (EmDash forms plugin)

| slug | fields |
|---|---|
| `project-enquiry` | `name`*, `email`* (work email), `company`*, `role`, `service`* (select), `requirements`* (textarea), `budget` (select, optional), `timeline` (select), `context` (textarea), `consent`* (checkbox), hidden: `source_page`, `utm_source`, `utm_medium`, `utm_campaign` |
| `newsletter` | `email`*, `first_name`, `role`, `consent`*, hidden `source_page` |
| `resource-request` | `name`*, `email`*, `company`, `role`, `consent`*, hidden `resource_id`, `source_page` |

`service` values: `drupal-development`, `drupal-migration`, `drupal-support`, `payload-cms`, `devops-cloud`, `ai-engineering`, `other`.
Budget options (labelled as optional): `Under USD 10k`, `USD 10k to 25k`, `USD 25k to 75k`, `USD 75k+`, `Not sure yet`.
Timeline options: `As soon as possible`, `Within 1 to 3 months`, `3 to 6 months`, `Exploring options`.

## Analytics contract

- `[data-track="cta_click"]` with `data-track-label` → GA4 `cta_click` { label, page }.
- Forms dispatch `window` CustomEvent `higglers:form-success` with `detail: { form, service, resource_id }` only after a confirmed successful submission → GA4 `generate_lead` (project-enquiry), `sign_up` (newsletter), `file_download` + `generate_lead` (resource-request).
- `mailto:`, `tel:` and calendar links → `email_click`, `phone_click`, `book_call_click`.
- Marketplace CTAs → `marketplace_click`.
- Events fire only when consent is granted (existing ConsentBanner) and never on page view.

## Page slugs

| slug | practice |
|---|---|
| `drupal-development` | Drupal development (pillar) |
| `drupal-migration` | Drupal migration and upgrades (incl. Drupal 10 end of life) |
| `drupal-support-maintenance` | Drupal support and maintenance |
| `payload-cms-development` | Payload CMS development |
| `devops-cloud-engineering` | DevOps and cloud engineering |
| `ai-engineering` | AI engineering and agent development |
