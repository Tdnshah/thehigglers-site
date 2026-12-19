import { getEmDashCollection, getSiteSettings } from "emdash";
import { plainSummary, type FeedItem } from "./rss";
import {
	DEFAULT_IMAGE_ALT,
	DEFAULT_IMAGE_HEIGHT,
	DEFAULT_IMAGE_WIDTH,
	defaultImageUrl,
} from "./default-image";

interface PostImage {
	src?: string | null;
	alt?: string | null;
	width?: number | null;
	height?: number | null;
	meta?: { storageKey?: string | null } | null;
}

/** Absolute image URL: a stored src (made absolute) or the media-library file path. */
function featuredImage(image: PostImage | null | undefined, origin: string): FeedItem["image"] {
	if (!image) return null;
	const path = image.src || (image.meta?.storageKey ? `/_emdash/api/media/file/${image.meta.storageKey}` : null);
	if (!path) return null;
	return {
		url: /^https?:\/\//i.test(path) ? path : `${origin}${path.startsWith("/") ? "" : "/"}${path}`,
		alt: image.alt ?? "",
		width: image.width ?? undefined,
		height: image.height ?? undefined,
	};
}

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
		image: featuredImage(post.data.featured_image as PostImage | null, origin) ?? {
			url: defaultImageUrl(origin),
			alt: DEFAULT_IMAGE_ALT,
			width: DEFAULT_IMAGE_WIDTH,
			height: DEFAULT_IMAGE_HEIGHT,
		},
	}));
}
