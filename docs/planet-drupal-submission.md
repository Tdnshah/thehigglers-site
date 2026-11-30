# Planet Drupal feed submission

Planet Drupal aggregates Drupal-related blog posts. Source: the Drupal.org
guide ["Planet Drupal | Content guidelines"](https://www.drupal.org/drupalorg/docs/content/planet-drupal)
(last updated 17 October 2026, read 30 November 2026). Re-read it before submitting, because rules change.

## Our feed

`https://thehigglers.com/tag/drupal-planet/rss.xml`

It lists the 20 newest **published** posts that carry the `drupal-planet` tag. Only tag a post
once it meets the Planet's content rules below. Other feeds (not for Planet Drupal):
`/rss.xml` (all posts) and `/category/<slug>/rss.xml`.

## One-time setup (editors, production)

1. In the EmDash admin, create the tag **Drupal Planet** with slug `drupal-planet`.
2. Add the tag to qualifying posts only. Untagged posts never enter the feed.
3. Confirm at least two tagged, published posts exist (the guide requires at least two, preferably
   from the past 30 days or three months and three weeks).

## Content rules (from the guide)

- Only content appropriate for Planet Drupal, written in English.
- Good fit: how-to guides and tutorials, module/theme/distribution announcements, case studies,
  talk slides, community news.
- Not a fit: press releases, job or hiring posts, posts that only mention Drupal in passing,
  "I love Drupal" posts without actionable content.
- Follow the Drupal Code of Conduct. Avoid relative image URLs inside posts.
- Posts older than three months and three weeks are not shown.
- The guide recommends 600 to 1000 character summaries. Our feed builds one from the opening paragraphs.

## Before you submit

- [ ] Deployed to production (merged PR, see DEPLOYMENT.md), and the feed URL above returns XML.
- [ ] Feed passes the W3C validator: https://validator.w3.org/feed/ (the guide requires it).
- [ ] At least two on-topic, tagged, published posts.
- [ ] Feed links are absolute `https://thehigglers.com/...` URLs.

## Submit

Create an issue in the Drupal.org **Content** project issue queue (component "Planet Drupal", category task):

- Title: `Add thehigglers.com to Planet Drupal`
- Body: `Blog name:` the name you want listed, and `Drupal-Planet tagged feed URL:` the feed URL above.

To change the feed later, open an issue titled `Update thehigglers.com on Planet Drupal` and link the original issue.
Submitting is a manual step by the site owner, on a Drupal.org account.
