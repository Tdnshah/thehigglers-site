import type { APIRoute } from "astro";
import { getSiteSettings } from "emdash";
import { buildRss, rssResponse } from "../utils/rss";
import { loadFeedItems, siteOrigin } from "../utils/feed-items";
import { resolveStarterSiteIdentity } from "../utils/site-identity";

// Every published post, newest first. For Planet Drupal use the dedicated
// /tag/drupal-planet/rss.xml feed instead, so only on-topic posts are syndicated.
export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
	const origin = await siteOrigin(url.origin);
	const { siteTitle, siteTagline } = resolveStarterSiteIdentity(await getSiteSettings());
	const items = await loadFeedItems(origin);
	return rssResponse(
		buildRss({
			title: siteTitle,
			description: siteTagline ?? siteTitle,
			link: origin,
			selfUrl: `${origin}/rss.xml`,
			items,
		}),
	);
};
