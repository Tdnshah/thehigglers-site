import type { APIRoute } from "astro";
import { getSiteSettings, getTerm, decodeSlug } from "emdash";
import { buildRss, rssResponse } from "../../../utils/rss";
import { loadFeedItems, siteOrigin } from "../../../utils/feed-items";
import { resolveStarterSiteIdentity } from "../../../utils/site-identity";

// /tag/<slug>/rss.xml. The "drupal-planet" tag is the feed submitted to Planet Drupal.
export const prerender = false;

export const GET: APIRoute = async ({ params, url }) => {
	const slug = decodeSlug(params.slug);
	const term = slug ? await getTerm("tag", slug, { includeCounts: false }) : null;
	if (!term) return new Response("Feed not found", { status: 404 });

	const origin = await siteOrigin(url.origin);
	const { siteTitle } = resolveStarterSiteIdentity(await getSiteSettings());
	const items = await loadFeedItems(origin, { tag: term.slug });
	return rssResponse(
		buildRss({
			title: `${term.label} | ${siteTitle}`,
			description: `Posts tagged ${term.label} on ${siteTitle}`,
			link: `${origin}/tag/${term.slug}`,
			selfUrl: `${origin}/tag/${term.slug}/rss.xml`,
			items,
		}),
	);
};
