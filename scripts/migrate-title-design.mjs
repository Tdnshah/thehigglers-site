#!/usr/bin/env node
/**
 * Move the old flat title settings (show_title, title_align, title_width, title_size,
 * title_background, title_image_overlay, title_text_color, title_padding_top,
 * title_padding_bottom) of pages and posts into the single collapsible
 * "title_design" group field, then (optionally) drop the old fields.
 *
 * Run sync-schema.mjs first so the title_design field exists.
 *
 * DRY RUN by default. Nothing is written unless you pass --apply.
 *
 *   --apply          copy the values into title_design (saves a DRAFT, never publishes)
 *   --publish        with --apply: also publish entries that were published and had no
 *                    pending draft changes, so the live page keeps its title settings
 *   --drop-legacy    with --apply: delete the old flat fields. DESTRUCTIVE: it removes their
 *                    stored data. Refused unless every entry already has title_design
 *                    live (published) or in its draft (unpublished entries).
 *
 * Usage:
 *   node scripts/migrate-title-design.mjs                              # local, dry run
 *   node scripts/migrate-title-design.mjs --apply --publish            # local
 *   EMDASH_TOKEN=... node scripts/migrate-title-design.mjs --url https://thehigglers.com [--apply ...]
 *
 * Localhost needs no token (dev bypass). Anything else needs EMDASH_TOKEN
 * (content read/write and schema scope). Never paste the token into a file.
 */
import { parseArgs } from "node:util";

const { values: args } = parseArgs({
	options: {
		url: { type: "string", default: "http://localhost:4321" },
		apply: { type: "boolean", default: false },
		publish: { type: "boolean", default: false },
		"drop-legacy": { type: "boolean", default: false },
		token: { type: "string" },
	},
});

const base = args.url.replace(/\/$/, "");
const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(base);
const token = args.token ?? process.env.EMDASH_TOKEN;
const headers = { "content-type": "application/json", "x-emdash-request": "1" };
if (token) {
	headers.authorization = `Bearer ${token}`;
} else if (isLocal) {
	const res = await fetch(`${base}/_emdash/api/auth/dev-bypass`, { redirect: "manual" });
	const cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
	await res.text().catch(() => {});
	if (cookie) headers.cookie = cookie;
} else {
	console.error("Refusing to talk to a non-local site without EMDASH_TOKEN (or --token).");
	process.exit(1);
}

async function call(method, path, body) {
	const res = await fetch(`${base}/_emdash/api${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
	const json = await res.json().catch(() => null);
	return { ok: res.ok, status: res.status, json };
}

// The content API has no "liveData" on an item: `data` is the working copy. With no
// pending draft (draftRevisionId empty) that IS the live version; with one, the live
// version is the revision named by liveRevisionId.
async function liveData(item) {
	if (item.status !== "published") return null;
	if (!item.draftRevisionId || item.draftRevisionId === item.liveRevisionId) return item.data ?? {};
	const rev = await call("GET", `/revisions/${item.liveRevisionId}`);
	if (!rev.ok) throw new Error(`Cannot read live revision ${item.liveRevisionId} of ${item.slug}: ${rev.status}`);
	return rev.json?.data?.item?.data ?? {};
}

const COLLECTIONS = ["pages", "posts"];
const MAP = {
	show_title: "show_title",
	title_align: "align",
	title_width: "width",
	title_size: "size",
	title_background: "background",
	title_image_overlay: "image_overlay",
	title_text_color: "text_color",
	title_padding_top: "padding_top",
	title_padding_bottom: "padding_bottom",
};

console.log(`Site: ${base}\nMode: ${args.apply ? `APPLY${args.publish ? " + publish unchanged published entries" : " (drafts only)"}${args["drop-legacy"] ? " + DROP legacy fields" : ""}` : "dry run (add --apply to write)"}\n`);

let failed = 0;
const notReady = [];
for (const collection of COLLECTIONS) {
	let cursor;
	do {
		const qs = new URLSearchParams({ limit: "100", ...(cursor ? { cursor } : {}) });
		const list = await call("GET", `/content/${collection}?${qs}`);
		if (!list.ok) {
			console.log(`FAIL list ${collection}: ${list.status}`);
			process.exit(1);
		}
		for (const entry of list.json?.data?.items ?? []) {
			const full = await call("GET", `/content/${collection}/${entry.id}`);
			const item = full.json?.data?.item;
			if (!item) continue;
			const data = item.data ?? {};
			const live = await liveData(item);
			const hadPending = Boolean(item.draftRevisionId && item.draftRevisionId !== item.liveRevisionId);
			const label = `${collection}/${item.slug} (${item.status}${hadPending ? ", has draft changes" : ""})`;

			if (data.title_design && typeof data.title_design === "object") {
				// Draft already migrated; published entries may still need publishing.
				if (item.status === "published" && !live?.title_design) notReady.push(`${label}: migrated in draft, publish it`);
				continue;
			}

			const group = {};
			for (const [old, key] of Object.entries(MAP)) {
				const value = data[old];
				if (value !== null && value !== undefined && value !== "") group[key] = value;
			}
			console.log(`${label}: ${Object.keys(group).length ? JSON.stringify(group) : "(all defaults)"}`);
			if (!args.apply) continue;

			const res = await call("PUT", `/content/${collection}/${entry.id}`, { data: { title_design: group }, _rev: full.json?.data?._rev });
			if (!res.ok) {
				failed++;
				console.log(`  FAIL save ${res.status} ${JSON.stringify(res.json?.error ?? res.json).slice(0, 200)}`);
				continue;
			}
			console.log("  ok   saved to draft");
			if (item.status === "published") {
				if (args.publish && !hadPending) {
					const pub = await call("POST", `/content/${collection}/${entry.id}/publish`, {});
					console.log(pub.ok ? "  ok   published" : `  FAIL publish ${pub.status} ${JSON.stringify(pub.json?.error ?? pub.json).slice(0, 200)}`);
					if (!pub.ok) failed++;
				} else {
					notReady.push(`${label}: migrated in draft, review and publish it`);
				}
			}
		}
		cursor = list.json?.data?.nextCursor ?? undefined;
	} while (cursor);
}

if (notReady.length) console.log(`\nStill to publish (live pages keep using the old fields until then):\n  - ${notReady.join("\n  - ")}`);

if (args["drop-legacy"]) {
	if (!args.apply) {
		console.log("\n--drop-legacy needs --apply.");
	} else if (failed || notReady.length) {
		console.log("\nNot dropping legacy fields: some entries are not migrated and published yet. Fix those and run again.");
	} else {
		for (const collection of COLLECTIONS) {
			for (const old of Object.keys(MAP)) {
				const res = await call("DELETE", `/schema/collections/${collection}/fields/${old}`);
				console.log(`${res.ok || res.status === 404 ? "ok  " : "FAIL"} drop ${collection}.${old}${res.ok || res.status === 404 ? "" : ` -> ${res.status}`}`);
				if (!res.ok && res.status !== 404) failed++;
			}
		}
	}
}
process.exit(failed ? 1 : 0);
