# Analytics, forms and conversion tracking

Branch `feature/service-pages-gtm`, 6 December 2026. Companion to `BLOCK_CONTRACT.md` (forms and analytics contract sections).

## 1. What is where

| Piece | File |
|---|---|
| GA4 Measurement ID (`G-F7JNPQMNHW`, public) | `src/utils/analytics.ts` |
| Consent store (localStorage `thg-consent`, 12 months) | `src/utils/analytics-consent.ts` |
| Consent banner, loads gtag only after Accept | `src/components/site/ConsentBanner.astro` |
| Conversion events + hidden attribution fields | `src/scripts/track.ts` (imported once by the banner script, so once per page) |
| Form definitions (create/update, dry run by default) | `scripts/create-forms.mjs` |
| `/contact` (retired) | `src/pages/contact.astro`: 301 to `/contact-us`, query string kept |

## 2. Event taxonomy

All events carry `page` (path). No event fires on page view. Each real action sends exactly one event (resource requests send the two the contract defines).

| Event | Trigger | Parameters | Key event? |
|---|---|---|---|
| `generate_lead` | `higglers:form-success` for `project-enquiry` (or any other enquiry form, e.g. the existing `contact-us`) | `form`, `service`, `lead_type=enquiry` | **Yes (primary)** |
| `generate_lead` | `higglers:form-success` for `resource-request` | `form`, `resource_id`, `lead_type=resource` | Same event; split by `lead_type` in reports |
| `file_download` | `higglers:form-success` for `resource-request` | `form`, `resource_id` | No |
| `sign_up` | `higglers:form-success` for `newsletter` | `method=newsletter`, `form` | Yes (secondary) |
| `form_start` | First real input in a forms-plugin form, once per form per page (again after a success) | `form` | No |
| `cta_click` | Click on `[data-track="cta_click"]` | `label` (`data-track-label`, `<block>:<label>`), `link_url` | No |
| `email_click` | `mailto:` link | `label` | No |
| `phone_click` | `tel:` link | `label` | No |
| `book_call_click` | Calendly, Cal.com, SavvyCal, TidyCal, zcal, HubSpot meetings, Google appointment links, or `data-track="book_call_click"` | `label`, `link_url` | Yes (secondary) |
| `marketplace_click` | `/marketplace*` or `store.thehigglers.com`, or `data-track="marketplace_click"` | `label`, `link_url` | No |

Rules in `track.ts`:

- One event per click. Link type wins over `data-track`: a CTA pointing at `mailto:` sends `email_click` (with the CTA label), not also `cta_click`.
- Repeats of the same click within 1 second, and the same form success within 3 seconds, are dropped.
- Middle clicks count; right clicks do not.
- `higglers:form-success` is dispatched by the form blocks (implementation engineer) only after the plugin confirms success, with `detail: { form, service, resource_id }`.

Hidden attribution fields: on every page `track.ts` fills empty hidden inputs in forms-plugin forms: `source_page` (path only, no query string) and `utm_source`, `utm_medium`, `utm_campaign` (from the URL, else the first tagged landing in this browser session, kept in sessionStorage). It never overwrites a value a block already set (e.g. `resource_id`). These values are sent only with a form the visitor submits.

## 3. Consent behaviour

- Before a choice and after Decline: gtag is never loaded, no GA cookies, no events (each event re-checks consent at send time, so Decline from the footer "Cookie settings" stops events immediately and deletes `_ga*` cookies).
- After Accept: gtag loads with `analytics_storage: granted` and all ad signals (`ad_storage`, `ad_user_data`, `ad_personalization`) denied. Google Ads conversions therefore rely on GA4 import and modelling, not ad cookies.
- Events are not queued or replayed when consent is given later.
- Dev server: GA never loads; events are logged to the browser console as `[analytics] <event> {...}` with the consent state, for local checks.
- Not consent-gated: the sessionStorage UTM copy and hidden form fields (first-party, session-only, submitted only by the visitor's own action). If legal review prefers, gate them behind consent too (one line in `fillHiddenFields`).

## 4. Forms (EmDash forms plugin)

Defined in `scripts/create-forms.mjs`, field names exactly as the contract.

| Form | Notifications | Autoresponder | Spam |
|---|---|---|---|
| `project-enquiry` | Immediate email to `--notify` recipients, reply-to = submitter | "We have your enquiry" | Honeypot (`_hp`) |
| `newsletter` | Daily digest at 08:00 UTC | Welcome email with reply-to-unsubscribe | Honeypot |
| `resource-request` | Daily digest at 08:00 UTC | "Your resource" (static text, no link) | Honeypot |

- Server-side validation is the plugin's (`validation.ts`): required fields, email format, select values must be one of the defined options, length caps on every free-text and hidden field. Unknown fields sent by a browser are dropped. Verified offline against the plugin's own `formCreateSchema` and `validateSubmission`.
- Recipients are stored in the form settings on the server, never sent to the browser (the public definition endpoint strips them). The script takes them from `--notify` or `FORMS_NOTIFY_EMAILS`; nothing is hardcoded.
- Email delivery needs a provider configured in the admin (Settings > Email, `emdash-smtp`). Without it, submissions are stored but no notification or autoresponder is sent.
- Consent: required checkbox per form, with help text "Privacy policy: https://thehigglers.com/privacy". The plugin renders labels and help text as plain text, so the URL is not a link inside the form; the `newsletter_signup` block's `consent_text` can carry a real link.
- **`/privacy` does not exist on production** (checked 6 December 2026: `https://thehigglers.com/privacy` and `/privacy-policy` redirect to `/404`). Publish a privacy page before these forms go live.
- Autoresponders send to whatever address is typed in, so honeypot alone leaves a small abuse path. Before running paid or large campaigns, switch the three forms to Turnstile (plugin settings: site key and secret key, then `spamProtection: "turnstile"`).
- Retention is "keep forever" (plugin default). Decide a policy (suggestion: enquiries 24 months, resource requests 12 months, newsletter until moved to Brevo) and set it per form.

Running the script:

```bash
node scripts/create-forms.mjs --print                                  # definitions only
node scripts/create-forms.mjs --url http://localhost:4321               # local dry run
node scripts/create-forms.mjs --url http://localhost:4321 --notify you@example.com --apply
# Production: the site owner runs this, dry run first, token in the environment only.
EMDASH_TOKEN=... node scripts/create-forms.mjs --url https://thehigglers.com --notify <owner address>
EMDASH_TOKEN=... node scripts/create-forms.mjs --url https://thehigglers.com --notify <owner address> --apply
```

The token needs the `admin` scope (plugin write routes are admin-only). Re-running is safe: forms are matched by slug and only changed fields are updated.

### Newsletter and Brevo hand-off

Now: signups are stored in the forms plugin (Forms > Submissions > Newsletter, CSV export). This is single opt-in with an explicit consent tick and a welcome email.

Gap: the plugin's autoresponder is static text, so it cannot carry a per-person confirmation link. True double opt-in is not possible with the plugin alone.

Simplest double opt-in when Brevo is set up (no large system):

1. In Brevo create the list and a DOI confirmation template (Brevo hosts the confirmation link and only adds the contact after the click).
2. Add one small server route (e.g. `src/pages/api/newsletter-hook.ts`) that receives the plugin webhook (`event: "form.submission"`, `formId: "newsletter"`, `data`), checks a secret token in its URL, and calls Brevo `POST /v3/contacts/doubleOptinConfirmation` with the list id, template id and a redirect URL. Brevo API key lives in server env, never in the repo. Set the newsletter form's `webhookUrl` to that route. (A Make or Zapier scenario can replace the route if preferred.)
3. Change the newsletter confirmation and autoresponder text to "Check your inbox to confirm".
4. Existing plugin signups: export CSV and send them one Brevo DOI campaign, or import with their consent record (date, `source_page`) if counsel agrees single opt-in is enough for them.

## 5. `/contact` consolidation

- `/contact` and any `/contact?...` now 301 to `/contact-us` with the query string kept (verified on the local dev server: `/contact?service=drupal-migration&utm_source=x` gives 301 to `/contact-us?service=drupal-migration&utm_source=x`).
- `data/contact-submissions.jsonl` on the server is untouched. Export it and delete it once read.
- Footer fallback link in `Base.astro` now points to `/contact-us`.
- Still pointing at `/contact` (all work through the redirect, but should change to save a hop and keep reports clean):
  - Production content: the home hero CTA links to `https://thehigglers.com/contact` (seen in live HTML, 6 December 2026); production footer "Pages" menu widget and header CTAs link to `/contact`. Update in the admin (hero: as a draft for review).
  - Code owned elsewhere: `SiteHeader.astro` and `SiteFooter.astro` defaults, `src/pages/index.astro` fallback CTAs, `seed/seed.json` menus and `seed/home-page.json` CTAs.

## 6. `ads_conversion_Contact_Us_1` (14 fires vs 1 `form_start`, 27 November to 3 December 2026)

Findings:

- The codebase has no Google Ads tag, no `AW-` ID, no `send_to`, no `ads_conversion` string.
- Live HTML of `/`, `/contact-us` and `/contact` (public GET, 6 December 2026) contains only the consent-gated GA4 tag `G-F7JNPQMNHW`. No Ads snippet, no GTM container.
- The live `/contact-us` form is the plugin form `contact-us` (AJAX, stays on the same URL; no thank-you page).

Likely cause: `ads_conversion_<Name>_<n>` is the naming Google uses for an event created **outside the code**, when a conversion action is set up in Google Ads (Goals > Conversions > New > Website) with a URL rule such as "page URL contains `/contact-us`", attached to the Google tag that GA4 uses. It then fires on every page load of `/contact-us` (visits, reloads, back-navigation), not on submissions. 14 loads of `/contact-us` against 1 visitor who typed into the form fits this exactly. A GA4 "Create event" rule (Admin > Events > Create event, condition `event_name = page_view` and `page_location contains contact-us`) produces the same pattern and should be ruled out too. GA4's own `form_start` comes from Enhanced measurement.

Verify:

1. GA4 > Admin > Data display > Events: open `ads_conversion_Contact_Us_1`, check whether it is marked as a key event. Admin > Events > **Create event** and **Modify event**: look for a rule producing it.
2. GA4 > Admin > Data streams > web stream > Configure tag settings: look under "Manage automatic event detection" / event rules for a rule naming it.
3. Google Ads > Goals > Conversions > Summary: open the "Contact Us" action. Source "Website", method "Page load" or URL rule (`/contact-us`), "Primary" or "Secondary". Note whether it is used in bidding.
4. Tag Assistant (tagassistant.google.com) on `https://thehigglers.com/contact-us`, accept cookies, reload: confirm the event fires on load with no submission.

Fix:

1. Ship this branch, then submit a test enquiry and confirm `generate_lead` arrives in GA4 DebugView with `form` and `service`.
2. GA4 > Admin > Data display > Events: mark `generate_lead` as a key event (and `sign_up`, `book_call_click` as secondary). Unmark `ads_conversion_Contact_Us_1`. Delete the "Create event" rule if one exists.
3. Google Ads: link GA4 if not linked, Goals > Conversions > New > Import > Google Analytics 4 (web) > `generate_lead`, set as **Primary**. Set the old "Contact Us" action to **Secondary** (keeps history, stops it steering bids) or remove it once the import shows data. Count: "One" per click.
4. Enhanced measurement (GA4 > Data streams > web > Enhanced measurement): turn off **Form interactions** (the site now sends `form_start` itself, and enhanced `form_submit` does not understand the AJAX forms) and keep File downloads on only if you accept a second, parameter-less `file_download` on PDF clicks (filter by `resource_id` is set) or turn it off.
5. Note: with ad signals denied in consent mode, Ads attribution will be modelled and lower than GA4 counts. That is expected.

## 7. UTM conventions

Lowercase, hyphens, no spaces. `utm_source` = the site or platform, `utm_medium` = the channel type (GA4 default channel grouping friendly), `utm_campaign` = `<yyyy-mm>-<topic>`; optional `utm_content` for the variant.

| Channel | utm_source | utm_medium | utm_campaign example | utm_content example |
|---|---|---|---|---|
| LinkedIn organic (company or personal post) | `linkedin` | `social` | `2026-12-drupal-10-eol` | `post-carousel` |
| LinkedIn ads | `linkedin` | `paid-social` (or `cpc`) | `2026-12-drupal-migration-assessment` | `ad-cto-variant-a` |
| Newsletter | `newsletter` | `email` | `2026-12-issue-03` | `cta-top` |
| drupal.org (profile, case study, marketplace listing) | `drupal.org` | `referral` | `marketplace-listing` | `profile-link` |
| WhatsApp (shared link) | `whatsapp` | `social` (or `messaging`) | `2026-12-direct-outreach` | `founder-share` |

Example: `https://thehigglers.com/drupal-migration?utm_source=linkedin&utm_medium=social&utm_campaign=2026-12-drupal-10-eol`.
Never tag internal links. Use GA4's Campaign URL Builder or a shared sheet so names stay consistent.

## 8. GA4 setup steps (owner, in the GA4 UI)

1. Admin > Data display > Custom definitions > Create custom dimension (scope **Event**):
   `service` (param `service`), `form` (param `form`), `resource_id` (param `resource_id`), `label` (param `label`), and optionally `lead_type`, `link_url`.
2. Key events: `generate_lead` (primary), `sign_up`, `book_call_click`. Unmark `ads_conversion_Contact_Us_1` (section 6).
3. Enhanced measurement: Form interactions off (section 6).
4. Data retention: Admin > Data collection and modification > Data retention: 14 months.
5. Internal traffic: Admin > Data streams > Configure tag settings > Define internal traffic (office/home IPs), then activate the filter.
6. Unwanted referrals: add `store.thehigglers.com` only if it runs its own GA4 property on a different domain and you see self-referrals.
7. Check: DebugView with Tag Assistant, submit each form once on production (mark the test submissions in the admin afterwards).

## 9. Search Console steps

1. Add a **Domain property** `thehigglers.com` (covers http/https, www and apex). Verify by DNS TXT record at the DNS host.
2. Sitemaps > submit `https://thehigglers.com/sitemap.xml` (live and listed in `robots.txt`, checked 6 December 2026).
3. GA4 > Admin > Product links > Search Console links > Link, choose the domain property and the web stream. Then publish the Search Console report collection in GA4 Reports > Library.
4. Optional: Bing Webmaster Tools, import from Search Console.

## 10. Weekly reporting template

Week of: (Monday to Sunday, dates in Europe/London or the agreed timezone)

| Metric | Source | This week | Last week | 4-week avg | Note |
|---|---|---|---|---|---|
| Qualified traffic (engaged sessions on service pages, excluding internal) | GA4 Explore, landing page in service slugs | | | | |
| Organic impressions | Search Console | | | | |
| Organic clicks / CTR / avg position | Search Console | | | | |
| Landing page performance (top 5 by engaged sessions: sessions, engagement rate, `generate_lead`) | GA4 Landing page report | | | | |
| Enquiry rate (`generate_lead` with `lead_type=enquiry` / sessions on service + contact pages) | GA4 | | | | |
| Lead source (enquiries by session source/medium and `utm_campaign`) | GA4 + `utm_*` fields in submissions | | | | |
| Service interest (enquiries by `service`; CTA clicks by `label`) | GA4 custom dimension + submissions | | | | |
| Newsletter sign-ups / resource requests (by `resource_id`) | GA4 | | | | |
| Spend by channel | Ads platforms | | | | |
| Cost per lead (spend / enquiries from that channel) | Calculated | | | | |
| Qualified opportunities (enquiries accepted after review: right service, budget, timeline) | Manual, from Forms > Submissions (star or note) | | | | |
| Opportunities to proposal / won | Manual | | | | |

Notes for the week: what changed on the site, campaigns launched, anomalies, next actions.

Tip: mark qualified submissions with the star in Forms > Submissions so "qualified opportunities" is a count, not a guess. Real outcomes (qualified opportunities, proposals) matter more than click counts.

## 11. What was and was not verified (6 December 2026)

Verified:

- `pnpm build` passes. `pnpm typecheck` reports 2 errors, both in files owned by the implementation work in progress (`src/utils/block-components.ts` missing new block renderers, `src/components/site/Button.astro`); none in the files changed here.
- Form definitions pass the plugin's own create schema; the plugin validator accepts valid submissions and rejects missing consent, bad email, invalid service, short requirements and overlong hidden values, and drops unknown fields (offline test against plugin source).
- `track.ts` in headless Chromium with a stub gtag: nothing sent without consent or after Decline; one `cta_click` for a double click; `mailto`/`tel`/calendar/marketplace classified correctly; plain links ignored; one `form_start` per form; duplicate success dispatch gives one `generate_lead` with `service`; resource success gives `file_download` + `generate_lead`; newsletter gives `sign_up`; hidden `source_page` and UTM fields filled, preset values kept.
- `/contact` 301 with query string, on the local dev server.
- Live site: no Ads or `ads_conversion` snippet; `/privacy` missing.

Not verified:

- Forms were **not** created on any running site: the local throwaway server on port 4322 had not completed setup, and completing it would have changed another engineer's test database. Run the local apply once setup is done.
- Email notifications, digests and autoresponders (no email provider configured locally).
- Real GA4 receipt of events (GA never loads in dev); do the DebugView check after deploy.
- The `higglers:form-success` dispatch and `data-track` attributes in the blocks (owned by the implementation engineer).
- GA4 and Google Ads admin settings (no access): section 6 cause is the likely explanation, to confirm with the steps given.
