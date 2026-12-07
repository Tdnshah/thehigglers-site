/**
 * Page hierarchy: turns each page's `parent` reference and `path_segment` into
 * its public, nested path (e.g. /services/cms/drupal/migration).
 *
 * One map serves every consumer, so they can never disagree: the page route
 * (render + flat-slug 301), breadcrumbs, JSON-LD, the pages sitemap, the
 * service directory block, the header menu and the search result links.
 *
 * Only published pages are in the tree (it is what visitors can reach). In a
 * preview or in visual editing the tree is still the published one; the page
 * being previewed resolves its own ancestors directly (see `ancestorsOf`).
 *
 * Cost: one collection read plus one reference read per page, and one entry
 * read per page without a summary (for its SEO description). These links are cached in memory and reused while no page's `updatedAt` or status
 * changes (publishing a page always bumps them), with a 60 second ceiling as a
 * safety net, so a normal request does a single collection read.
 */
import { getEmDashCollection, getEmDashEntry, getEmDashReferences, getRequestContext } from "emdash";

export interface PageNode {
	/** Database id (ULID). */
	id: string;
	/** Unique CMS slug (entry.id). */
	slug: string;
	title: string;
	/** Short label for menus, breadcrumbs and card labels: nav_label, else the title. */
	label: string;
	/** Last path segment: path_segment when valid, otherwise the slug. */
	segment: string;
	parentSlug: string | null;
	/** Public path, "/" for the home page. */
	path: string;
	/** Card text: summary, falling back to the SEO description. */
	summary: string;
	sortOrder: number;
	noIndex: boolean;
	updatedAt: Date | null;
}

export interface PageTree {
	nodes: Map<string, PageNode>;
	/** Public path -> slug. */
	byPath: Map<string, string>;
	/** Flat "/slug" -> nested path, for every page whose path is not "/slug". */
	flatToNested: Map<string, string>;
	children: (slug: string) => PageNode[];
	siblings: (slug: string) => PageNode[];
	/** Root first, the page itself last. */
	trail: (slug: string) => PageNode[];
}

const SEGMENT = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const HOME_SLUG = "home";
const MAX_DEPTH = 8;

interface RawPage {
	id: string;
	slug: string;
	title: string;
	label: string;
	segment: string;
	summary: string;
	sortOrder: number;
	noIndex: boolean;
	updatedAt: Date | null;
}

type PageData = {
	id: string;
	title?: string | null;
	nav_label?: string | null;
	path_segment?: string | null;
	summary?: string | null;
	sort_order?: number | null;
	status?: string;
	updatedAt?: Date | null;
	seo?: { description?: string | null; noIndex?: boolean | null } | null;
};

const toRaw = (slug: string, data: PageData): RawPage => {
	const seg = (data.path_segment ?? "").trim().toLowerCase();
	return {
		id: data.id,
		slug,
		title: data.title ?? slug,
		label: (data.nav_label ?? "").trim() || (data.title ?? slug),
		segment: SEGMENT.test(seg) ? seg : slug,
		summary: (data.summary ?? "").trim() || (data.seo?.description ?? "").trim(),
		sortOrder: Number.isFinite(data.sort_order) ? Number(data.sort_order) : 0,
		noIndex: Boolean(data.seo?.noIndex),
		updatedAt: data.updatedAt ?? null,
	};
};

interface Links {
	/** child id -> parent id */
	parents: Map<string, string | null>;
	/** id -> SEO description, for pages with no summary (collection reads do not include SEO). */
	seoSummaries: Map<string, string>;
}

/** Parent links and fallback summaries, shared across requests while pages are unchanged. */
let linkCache: ({ fingerprint: string; at: number } & Links) | null = null;
const PARENT_TTL_MS = 60_000;

async function readLinks(pages: RawPage[]): Promise<Links> {
	const fingerprint = pages
		.map((p) => `${p.id}:${p.updatedAt?.getTime() ?? 0}`)
		.sort()
		.join("|");
	const ctx = getRequestContext();
	const shared = !ctx?.editMode && !ctx?.preview;
	if (shared && linkCache && linkCache.fingerprint === fingerprint && Date.now() - linkCache.at < PARENT_TTL_MS) {
		return linkCache;
	}
	const pairs = await Promise.all(
		pages.map(async (p) => {
			const { entries } = await getEmDashReferences("pages", p.id, "parent", { limit: 1 });
			return [p.id, (entries[0]?.data.id as string | undefined) ?? null] as const;
		}),
	);
	const parents = new Map(pairs);
	const seoPairs = await Promise.all(
		pages
			.filter((p) => !p.summary)
			.map(async (p) => {
				const { entry } = await getEmDashEntry("pages", p.slug);
				type WithSeo = { seo?: { description?: string | null } | null };
				const seo = (entry?.data as WithSeo | undefined)?.seo ?? (entry as WithSeo | null | undefined)?.seo;
				return [p.id, (seo?.description ?? "").trim()] as const;
			}),
	);
	const seoSummaries = new Map(seoPairs.filter(([, d]) => d));
	if (shared) linkCache = { fingerprint, at: Date.now(), parents, seoSummaries };
	return { parents, seoSummaries };
}

function build(pages: RawPage[], { parents, seoSummaries }: Links): PageTree {
	for (const p of pages) if (!p.summary) p.summary = seoSummaries.get(p.id) ?? "";
	const byId = new Map(pages.map((p) => [p.id, p]));
	const nodes = new Map<string, PageNode>();

	const resolve = (page: RawPage, seen: Set<string>): PageNode => {
		const done = nodes.get(page.slug);
		if (done) return done;
		const parentId = parents.get(page.id) ?? null;
		const parent = parentId ? byId.get(parentId) : undefined;
		let node: PageNode;
		// A parent that is unpublished, missing, the page itself, part of a loop or
		// too deep is ignored: the page falls back to its flat path.
		if (!parent || parent.id === page.id || seen.has(parent.id) || seen.size >= MAX_DEPTH) {
			node = { ...page, parentSlug: null, path: page.slug === HOME_SLUG ? "/" : `/${page.segment}` };
		} else {
			const p = resolve(parent, new Set([...seen, page.id]));
			node = { ...page, parentSlug: p.slug, path: `${p.path === "/" ? "" : p.path}/${page.segment}` };
		}
		nodes.set(page.slug, node);
		return node;
	};
	for (const page of pages) resolve(page, new Set([page.id]));

	// One URL per page: if two pages resolve to the same path, the older page keeps it
	// and the other falls back to its flat /slug (still unique, slugs are unique).
	const byPath = new Map<string, string>();
	for (const node of [...nodes.values()].sort((a, b) => a.id.localeCompare(b.id))) {
		const taken = byPath.get(node.path);
		if (taken && taken !== node.slug) {
			console.warn(`[page-tree] "${node.slug}" and "${taken}" both resolve to ${node.path}; "${node.slug}" stays at /${node.slug}`);
			node.path = `/${node.slug}`;
		}
		byPath.set(node.path, node.slug);
	}

	const flatToNested = new Map<string, string>();
	for (const node of nodes.values()) {
		if (node.slug !== HOME_SLUG && node.path !== `/${node.slug}`) flatToNested.set(`/${node.slug}`, node.path);
	}

	const order = (a: PageNode, b: PageNode) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title);
	const childrenOf = new Map<string | null, PageNode[]>();
	for (const node of nodes.values()) {
		const list = childrenOf.get(node.parentSlug) ?? [];
		list.push(node);
		childrenOf.set(node.parentSlug, list);
	}
	for (const list of childrenOf.values()) list.sort(order);

	return {
		nodes,
		byPath,
		flatToNested,
		children: (slug) => childrenOf.get(slug) ?? [],
		siblings: (slug) => {
			const node = nodes.get(slug);
			if (!node?.parentSlug) return [];
			return (childrenOf.get(node.parentSlug) ?? []).filter((n) => n.slug !== slug);
		},
		trail: (slug) => {
			const out: PageNode[] = [];
			let node = nodes.get(slug);
			while (node && out.length <= MAX_DEPTH) {
				out.unshift(node);
				node = node.parentSlug ? nodes.get(node.parentSlug) : undefined;
			}
			return out;
		},
	};
}

async function loadTree(): Promise<PageTree> {
	const { entries, error } = await getEmDashCollection("pages", { status: "published", limit: 1000 });
	if (error) console.error("[page-tree] could not read pages:", error);
	const pages = entries.map((e) => toRaw(e.id, e.data as unknown as PageData));
	return build(pages, await readLinks(pages));
}

/** Per-request memo: the layout, the route and the blocks share one tree. */
const perRequest = new WeakMap<object, Promise<PageTree>>();

export function getPageTree(locals: object): Promise<PageTree> {
	let tree = perRequest.get(locals);
	if (!tree) {
		tree = loadTree();
		perRequest.set(locals, tree);
	}
	return tree;
}

/**
 * Ancestors of a page that may not be in the published tree (a draft in
 * preview): walks the parent references directly. Root first, page excluded.
 */
export async function ancestorsOf(pageId: string, tree: PageTree): Promise<PageNode[]> {
	const out: PageNode[] = [];
	const seen = new Set([pageId]);
	let currentId = pageId;
	while (out.length < MAX_DEPTH) {
		const { entries } = await getEmDashReferences("pages", currentId, "parent", { limit: 1 });
		const parent = entries[0];
		const parentId = parent?.data.id as string | undefined;
		if (!parent || !parentId || seen.has(parentId)) break;
		seen.add(parentId);
		const known = tree.nodes.get(parent.id);
		if (known) return [...tree.trail(known.slug), ...out];
		const raw = toRaw(parent.id, parent.data as unknown as PageData);
		out.unshift({ ...raw, parentSlug: null, path: `/${raw.slug}` });
		currentId = parentId;
	}
	return out;
}

/** The page a request is rendering (set by the page route, read by blocks). */
export const currentPageSlug = new WeakMap<Request, string>();

/**
 * Visible breadcrumbs for the request, when the page shows them. The first
 * service hero renders them inside itself (so they sit on the hero's own
 * surface); otherwise the page route renders them above the content.
 */
export const pageCrumbs = new WeakMap<Request, { name: string; path: string }[]>();

/** Rewrites a flat page URL ("/drupal-migration", with optional query/hash) to its nested path. */
export function nestedHref(url: string, tree: PageTree): string {
	const m = url.match(/^(\/[^/?#]+?)\/?([?#].*)?$/);
	if (!m) return url;
	const nested = tree.flatToNested.get(m[1]!);
	return nested ? `${nested}${m[2] ?? ""}` : url;
}
