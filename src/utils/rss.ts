// Shared RSS 2.0 helpers for /rss.xml, /category/<slug>/rss.xml and /tag/<slug>/rss.xml.
// Planet Drupal needs valid RSS, English posts, absolute URLs and (recommended)
// 600 to 1000 character summaries. Posts are included only if published.

export const esc = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface PtSpan {
	text?: string;
}
interface PtBlock {
	_type?: string;
	style?: string;
	children?: PtSpan[];
}

/**
 * Plain-text summary from Portable Text: paragraphs and list items only (no
 * headings, code or tables), cut at a word boundary between min and max characters.
 */
export function plainSummary(content: unknown, min = 600, max = 1000): string {
	if (!Array.isArray(content)) return "";
	const parts: string[] = [];
	let length = 0;
	for (const block of content as PtBlock[]) {
		if (block._type !== "block" || block.style !== "normal") continue;
		const text = (block.children ?? [])
			.map((c) => c.text ?? "")
			.join("")
			.trim();
		if (!text) continue;
		parts.push(text);
		length += text.length + 1;
		if (length >= min) break;
	}
	const joined = parts.join(" ");
	if (joined.length <= max) return joined;
	const cut = joined.slice(0, max);
	return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export interface FeedItem {
	title: string;
	link: string;
	pubDate: Date | null;
	summary: string;
	categories: string[];
	/** Featured image with an absolute URL, shown above the summary. */
	image?: { url: string; alt: string; width?: number; height?: number } | null;
}

/** Wraps HTML in CDATA, splitting any "]]>" so it cannot end the section early. */
const cdata = (html: string) => `<![CDATA[${html.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

/**
 * Item description as HTML: the featured image (absolute URL, as Planet Drupal asks)
 * followed by the plain-text summary.
 */
function itemDescription(item: FeedItem): string {
	if (!item.image) return `<description>${esc(item.summary)}</description>`;
	const { url, alt, width, height } = item.image;
	const size = width && height ? ` width="${width}" height="${height}"` : "";
	const html = `<p><img src="${esc(url)}" alt="${esc(alt)}"${size} /></p>\n<p>${esc(item.summary)}</p>`;
	return `<description>${cdata(html)}</description>`;
}

export interface FeedInput {
	title: string;
	description: string;
	/** Absolute URL of the page this feed describes. */
	link: string;
	/** Absolute URL of the feed itself. */
	selfUrl: string;
	items: FeedItem[];
}

export function buildRss(feed: FeedInput): string {
	const items = feed.items
		.map((item) => {
			const date = item.pubDate ? `\n      <pubDate>${item.pubDate.toUTCString()}</pubDate>` : "";
			const cats = item.categories.map((c) => `\n      <category>${esc(c)}</category>`).join("");
			return `    <item>
      <title>${esc(item.title)}</title>
      <link>${esc(item.link)}</link>
      <guid isPermaLink="true">${esc(item.link)}</guid>${date}${cats}
      ${itemDescription(item)}
    </item>`;
		})
		.join("\n");

	const newest = feed.items.find((i) => i.pubDate)?.pubDate;
	const built = newest ? `\n    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>` : "";

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(feed.title)}</title>
    <link>${esc(feed.link)}</link>
    <description>${esc(feed.description)}</description>
    <language>en</language>${built}
    <atom:link href="${esc(feed.selfUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

export function rssResponse(xml: string): Response {
	return new Response(xml, {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8",
			"Cache-Control": "public, max-age=900",
		},
	});
}
