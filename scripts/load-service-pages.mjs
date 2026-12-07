#!/usr/bin/env node
// Load the service pages in docs/gtm/pages/*.json into an EmDash site.
//
//   node scripts/load-service-pages.mjs [--url http://localhost:4322] [--apply] [--publish] [--replace-layout] [--only slug,slug]
//
// New pages are created in full. Existing pages only get their hierarchy fields
// (parent, path_segment, nav_label, summary, sort_order); add --replace-layout
// to also overwrite their layout and SEO with the JSON.
// Dry run by default: prints the plan. --apply writes. Pages are created or
// updated as drafts (an existing published page keeps its live version and gets
// a draft revision). --publish also publishes them, and is refused for any host
// other than localhost: publishing production is the site owner's step.
//
// Auth: EMDASH_TOKEN (Bearer) when set; otherwise the local dev bypass.
// Each page JSON has: title, path, parent (slug or null), summary, seo {title,
// description}, layout. "art:<name>" strings become media objects uploaded from
// design/art/out/<name>.webp with alt text from design/art/manifest.json.
// A missing asset is left empty and reported. Pages load parents first.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 ? args[i + 1] : fallback;
};
const base = opt("url", "http://localhost:4322").replace(/\/$/, "");
const apply = args.includes("--apply");
const publish = args.includes("--publish");
// Existing pages keep their layout and SEO unless this is set: editors may have changed them in the admin.
const replaceLayout = args.includes("--replace-layout");
const only = opt("only", "")?.split(",").filter(Boolean) ?? [];
const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base);
if (publish && !isLocal) {
	console.error("--publish is only allowed against localhost. Publish production pages from the admin.");
	process.exit(1);
}

// Short labels for menus and breadcrumbs (docs/gtm/SITE_STRUCTURE.md section 4).
const NAV_LABELS = {
	services: "Services",
	"services-cms": "CMS",
	"services-drupal": "Drupal",
	"drupal-development": "Development",
	"drupal-migration": "Migration",
	"drupal-support-maintenance": "Support",
	"drupal-white-label": "White-label",
	"payload-cms-development": "Payload CMS",
	"services-commerce": "Commerce",
	"commerce-vendure": "Vendure",
	"commerce-medusa": "Medusa",
	"commerce-magento": "Magento",
	"ai-engineering": "AI engineering",
	"devops-cloud-engineering": "DevOps and cloud",
	"services-data-analytics": "Data and analytics",
	"data-apache-superset": "Apache Superset",
	"data-metabase": "Metabase",
	"data-power-bi": "Power BI",
	"data-looker": "Looker",
	"data-tableau": "Tableau",
	"services-hosting": "Hosting",
	"hosting-managed": "Managed hosting",
};
// Sibling order (lower first), following SERVICES_ARCHITECTURE.md.
const ORDER = [
	"services-cms", "services-drupal", "drupal-development", "drupal-migration", "drupal-support-maintenance",
	"drupal-white-label", "payload-cms-development", "services-commerce", "commerce-vendure", "commerce-medusa",
	"commerce-magento", "ai-engineering", "devops-cloud-engineering", "services-data-analytics",
	"data-apache-superset", "data-metabase", "data-power-bi", "data-looker", "data-tableau", "services-hosting",
	"hosting-managed",
];
// Social preview image per practice (first matching path prefix wins).
const OG = [
	["/services/cms/drupal/white-label", "og-white-label"],
	["/services/cms/drupal", "og-drupal"],
	["/services/cms/payload", "og-payload"],
	["/services/cms", "og-default"],
	["/services/commerce", "og-commerce"],
	["/services/ai", "og-ai"],
	["/services/devops", "og-devops"],
	["/services/data-analytics", "og-data"],
	["/services/hosting", "og-hosting"],
	["/services", "og-services"],
];

const headers = { "x-emdash-request": "1" };
if (process.env.EMDASH_TOKEN) headers.authorization = `Bearer ${process.env.EMDASH_TOKEN}`;
else if (isLocal) {
	const res = await fetch(`${base}/_emdash/api/setup/dev-bypass`, { redirect: "manual" });
	const cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
	if (!cookie) throw new Error(`Dev bypass failed (${res.status}); is the dev server running at ${base}?`);
	headers.cookie = cookie;
} else {
	console.error("Set EMDASH_TOKEN for a non-local site.");
	process.exit(1);
}

async function api(method, path, body) {
	const isForm = body instanceof FormData;
	const res = await fetch(`${base}/_emdash/api${path}`, {
		method,
		headers: isForm || !body ? headers : { ...headers, "content-type": "application/json" },
		body: isForm ? body : body ? JSON.stringify(body) : undefined,
	});
	const json = await res.json().catch(() => null);
	return { ok: res.ok, status: res.status, json };
}
const must = async (method, path, body) => {
	const r = await api(method, path, body);
	if (!r.ok) throw new Error(`${method} ${path} failed (${r.status}): ${r.json?.error?.message ?? "no body"}`);
	return r.json?.data;
};

// ---- pages ---------------------------------------------------------------
const pagesDir = join(root, "docs/gtm/pages");
const pages = readdirSync(pagesDir)
	.filter((f) => f.endsWith(".json"))
	.map((f) => ({ slug: f.replace(/\.json$/, ""), ...JSON.parse(readFileSync(join(pagesDir, f), "utf8")) }))
	.filter((p) => typeof p.path === "string" && p.path.startsWith("/services"))
	.filter((p) => !only.length || only.includes(p.slug));
const bySlug = new Map(pages.map((p) => [p.slug, p]));
// Parents first.
const depth = (p) => (p.parent && bySlug.has(p.parent) ? 1 + depth(bySlug.get(p.parent)) : 0);
pages.sort((a, b) => depth(a) - depth(b) || ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

// ---- media ---------------------------------------------------------------
const manifest = JSON.parse(readFileSync(join(root, "design/art/manifest.json"), "utf8"));
const altOf = new Map(manifest.map((m) => [m.name, m.alt]));
const media = new Map();
const missingArt = new Set();

async function mediaFor(name) {
	if (media.has(name)) return media.get(name);
	const file = join(root, `design/art/out/${name}.webp`);
	if (!existsSync(file)) {
		missingArt.add(name);
		media.set(name, null);
		return null;
	}
	let item;
	const found = await api("GET", `/media?q=${encodeURIComponent(`${name}.webp`)}&limit=5`);
	item = (found.json?.data?.items ?? []).find((m) => m.filename === `${name}.webp`);
	if (!item && apply) {
		const form = new FormData();
		form.set("file", new Blob([readFileSync(file)], { type: "image/webp" }), `${name}.webp`);
		if (altOf.get(name)) form.set("alt", altOf.get(name));
		item = (await must("POST", "/media", form)).item;
	}
	const value = item
		? Object.fromEntries(Object.entries({
				id: item.id,
				provider: "local",
				filename: item.filename,
				mimeType: item.mimeType,
				width: item.width,
				height: item.height,
				alt: item.alt ?? altOf.get(name) ?? "",
				blurhash: item.blurhash,
				dominantColor: item.dominantColor,
				meta: { storageKey: item.storageKey },
			}).filter(([, v]) => v !== null && v !== undefined)) // the API rejects null blurhash/dominantColor
		: { pending: `${name}.webp` }; // dry run: would be uploaded
	media.set(name, value);
	return value;
}

async function resolveArt(value) {
	if (typeof value === "string" && value.startsWith("art:")) return mediaFor(value.slice(4));
	if (Array.isArray(value)) return Promise.all(value.map(resolveArt));
	if (value && typeof value === "object") {
		const out = {};
		for (const [k, v] of Object.entries(value)) out[k] = await resolveArt(v);
		return out;
	}
	return value;
}

// ---- load ----------------------------------------------------------------
const ids = new Map();
async function existing(slug) {
	const r = await api("GET", `/content/pages/${encodeURIComponent(slug)}`);
	return r.ok ? r.json.data : null;
}

console.log(`${apply ? "APPLY" : "DRY RUN"} against ${base}${publish ? " (and publish)" : " (drafts only)"}\n`);
for (const page of pages) {
	const segment = page.path.split("/").pop();
	const data = {
		title: page.title,
		path_segment: page.path === "/services" ? "services" : segment,
		nav_label: NAV_LABELS[page.slug] ?? null,
		summary: page.summary ?? null,
		sort_order: ORDER.includes(page.slug) ? (ORDER.indexOf(page.slug) + 1) * 10 : 0,
		layout: await resolveArt(page.layout ?? []),
	};
	const og = OG.find(([prefix]) => page.path === prefix || page.path.startsWith(`${prefix}/`))?.[1];
	const ogMedia = og ? await mediaFor(og) : null;
	const seo = { title: page.seo?.title ?? null, description: page.seo?.description ?? null, ...(ogMedia?.id ? { image: ogMedia.id } : {}) };

	let parentId = null;
	if (page.parent) {
		parentId = ids.get(page.parent) ?? (await existing(page.parent))?.item?.id ?? null;
		if (!parentId) console.warn(`  ! parent "${page.parent}" not found for ${page.slug}${apply ? "" : " (it may be created earlier in this run)"}`);
	}
	const references = { parent: parentId ? [parentId] : [] };

	const found = await existing(page.slug);
	const action = found ? `update ${replaceLayout ? "all" : "hierarchy only"} (${found.item.status})` : "create";
	console.log(`- ${page.slug.padEnd(28)} ${page.path.padEnd(44)} ${action}`);
	if (!apply) {
		ids.set(page.slug, found?.item?.id ?? `<new:${page.slug}>`);
		continue;
	}
	let id;
	if (found) {
		const { layout, ...hierarchy } = data;
		// SEO is not revisioned: on a published page it changes the live site at once, so it is only
		// sent for pages that are not live yet. Change a live page's SEO in the admin when you publish.
		const seoIfSafe = found.item.status === "published" ? {} : { seo };
		if (replaceLayout && found.item.status === "published") console.log(`  (SEO left unchanged on live page ${page.slug})`);
		const body = replaceLayout
			? { data, ...seoIfSafe, references, replaceBlocks: true, _rev: found._rev }
			: { data: { ...hierarchy, title: found.item.data?.title ?? data.title }, references, _rev: found._rev };
		await must("PUT", `/content/pages/${found.item.id}`, body);
		id = found.item.id;
	} else {
		const created = await must("POST", "/content/pages", { slug: page.slug, status: "draft", data, seo, references });
		id = created.item.id;
	}
	ids.set(page.slug, id);
	if (publish) await must("POST", `/content/pages/${id}/publish`);
}

if (missingArt.size) console.log(`\nMissing art (left empty): ${[...missingArt].sort().join(", ")}`);
console.log(`\n${pages.length} page(s) ${apply ? "written" : "planned"}.${apply && !publish ? " All changes are drafts: review and publish them in the admin." : ""}`);
