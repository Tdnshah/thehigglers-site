import type { APIRoute } from "astro";
import { getSiteSettings, getTerm, decodeSlug } from "emdash";
import { buildRss, rssResponse } from "../../../utils/rss";
import { loadFeedItems, siteOrigin } from "../../../utils/feed-items";
import { resolveStarterSiteIdentity } from "../../../utils/site-identity";

// /category/<slug>/rss.xml
export const prerender = false;

export const GET: APIRoute = async ({ params, url }) => {
	const slug = decodeSlug(params.slug);
	const term = slug ? await getTerm("category", slug, { includeCounts: false }) : null;
	if (!term) return new Response("Feed not found", { status: 404 });

	const origin = await siteOrigin(url.origin);
	const { siteTitle } = resolveStarterSiteIdentity(await getSiteSettings());
	const items = await loadFeedItems(origin, { category: term.slug });
	return rssResponse(
		buildRss({
			title: `${term.label} | ${siteTitle}`,
			description: `Posts in ${term.label} on ${siteTitle}`,
			link: `${origin}/category/${term.slug}`,
			selfUrl: `${origin}/category/${term.slug}/rss.xml`,
			items,
		}),
	);
};
