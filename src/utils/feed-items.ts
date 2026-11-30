import { getEmDashCollection, getSiteSettings } from "emdash";
import { plainSummary, type FeedItem } from "./rss";

type PostWhere = { category?: string; tag?: string };

/** Absolute site origin: the CMS site URL if set, else the request origin. */
export async function siteOrigin(requestOrigin: string): Promise<string> {
	const settings = await getSiteSettings();
	return (settings.url || requestOrigin).replace(/\/$/, "");
}

/** Newest published posts (optionally filtered by category or tag) as feed items. */
export async function loadFeedItems(origin: string, where: PostWhere = {}, limit = 20): Promise<FeedItem[]> {
	const { entries } = await getEmDashCollection("posts", {
		where,
		orderBy: { published_at: "desc" },
		limit,
	});
	return entries.map((post) => ({
		title: post.data.title,
		link: `${origin}/posts/${post.id}`,
		pubDate: post.data.publishedAt ? new Date(post.data.publishedAt) : null,
		summary: plainSummary(post.data.content) || post.data.excerpt || "",
		categories: (post.data.terms?.category ?? []).map((t: { label: string }) => t.label),
	}));
}
