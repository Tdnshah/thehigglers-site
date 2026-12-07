# Service pages: production deployment checklist (7 December 2026)

Branch: `feature/service-pages-gtm`. Nothing here is published automatically: pages go to production as **drafts** only, and you publish each one after review.

Who runs what: **You** = the site owner. **Claude** = done in a session, only after you say go.

## 1. Merge and deploy (You)

1. Review the staged diff: `git diff --cached --stat`.
2. Commit with the message below, then `git push -u origin feature/service-pages-gtm`.
3. Open a PR `feature/service-pages-gtm → dev`. CI runs typecheck and build. Merge it.
4. Open a PR `dev → master`. Merge it. `deploy.yml` builds and deploys.
5. Smoke test after the deploy:
   - `https://thehigglers.com/` returns 200
   - `https://www.thehigglers.com/` returns 301 to the apex
   - `https://thehigglers.com/contact` returns 301 to `/contact-us`
   - `https://thehigglers.com/no-such-page` returns 404

## 2. Schema sync (You, admin token in `.env`)

Adds 12 block types and the `service` field on `form_section`. Redeploying alone does not change the live schema.

```bash
export EMDASH_TOKEN="$(grep '^EMDASH_TOKEN=' .env | cut -d= -f2-)"
node scripts/sync-schema.mjs --url https://thehigglers.com --seed seed/seed.prod.json          # dry run: read the plan
node scripts/sync-schema.mjs --url https://thehigglers.com --seed seed/seed.prod.json --apply  # write
node scripts/sync-schema.mjs --url https://thehigglers.com --seed seed/seed.prod.json          # should report no changes
```

## 3. Forms (You)

Creates `project-enquiry`, `newsletter` and `resource-request`. Recipients stay server-side, never in the page.

```bash
node scripts/create-forms.mjs --print                                                   # review the definitions
FORMS_NOTIFY_EMAILS=<your inbox> node scripts/create-forms.mjs --url https://thehigglers.com          # dry run
FORMS_NOTIFY_EMAILS=<your inbox> node scripts/create-forms.mjs --url https://thehigglers.com --apply
```

Then submit one real test enquiry yourself and delete it from the admin.

## 4. Media and page drafts (Claude, after steps 1 to 3): done 7 December 2026

- Upload the 22 WebP assets from `design/art/out/` with alt text from `design/art/manifest.json`.
- Create as **drafts**: `drupal-development`, `drupal-migration`, `drupal-support-maintenance`, `payload-cms-development`, `devops-cloud-engineering`, `ai-engineering`, `privacy`.
- Create **draft revisions** (live pages untouched) for `services` (hub) and `home` (fix the broken `/services/*`, `/testimonials` and `/contact` links).
- Nothing is published. Claude reports the admin preview link for each page.

## 5. Review and publish (You)

Publish order: `privacy` first (forms link to it), then the six service pages, then the hub and home revisions. Resolve the open decisions (section 8) before publishing.

## 6. Server (You, Virtualmin/Apache)

- One 301 hop for `http://` and `www`: redirect straight to `https://thehigglers.com$REQUEST_URI` (today it is 302 then 301).
- `store.thehigglers.com`: force https, add `robots.txt`, a sitemap and canonical tags.

## 7. Analytics and search (You)

- GA4: mark `generate_lead` as a key event; keep `sign_up` and `file_download` as events.
- Google Ads: replace the URL-based `ads_conversion_Contact_Us_1` with an import of the GA4 `generate_lead` key event.
- Search Console: resubmit `sitemap.xml`; request indexing for the six service pages after they are published.
- Details: `docs/gtm/ANALYTICS.md`.

## 8. Decisions needed before publishing

- Readiness audit offer: scope (about 5 working days, fixed) and fee.
- Estimate ranges shown on engagement models.
- "We use AI daily" claim, clouds listed, newsletter cadence (twice a month).
- `/privacy`: retention period and every `[bracketed]` item (legal review).
- Spam protection (Turnstile) and UTM capture before consent.
- "Based in India" on the service pages; long DevOps and AI headlines; trimming the Drupal development page.
- `/work`: remove demo case studies and the placeholder testimonial.
- Old 6 Dec drafts (all 8) and the old `services` draft revision: done 7 Dec 2026 (moved to Trash, draft discarded). Empty the Trash once the new drafts are approved.
- Date-sensitive facts to recheck at publish: Drupal 12 timing, Payload 4.0, EU AI Act dates, Ingress NGINX retirement.
