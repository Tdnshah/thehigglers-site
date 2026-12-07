import type { APIRoute } from "astro";
import { getSiteSettings } from "emdash";
import { getPageTree } from "../utils/page-tree";

// Replaces EmDash's generated pages sitemap. EmDash builds page URLs from the
// collection urlPattern (/{slug}), which knows nothing of the page hierarchy, so
// it would list flat URLs that only 301. This lists each published page once, at
// its real path from the page tree (nested under its parent; the "home" page at
// "/"), and leaves out pages hidden from search engines. EmDash's /sitemap.xml
// index links here; posts keep EmDash's own /sitemap-posts.xml.
export const prerender = false;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async ({ url, locals }) => {
	const settings = await getSiteSettings();
	const site = (settings.url || url.origin).replace(/\/$/, "");
	const tree = await getPageTree(locals);

	const urls = [...tree.nodes.values()]
		.filter((n) => !n.noIndex)
		.sort((a, b) => a.path.localeCompare(b.path))
		.map((n) => {
			const updated = n.updatedAt ? new Date(n.updatedAt).toISOString() : null;
			return `  <url>\n    <loc>${esc(site + n.path)}</loc>${updated ? `\n    <lastmod>${updated}</lastmod>` : ""}\n  </url>`;
		});

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
	return new Response(body, {
		headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
};
