#!/usr/bin/env node
// Render the lead-magnet resources (docs/gtm/resources/<id>.md) to branded,
// printable PDFs at public/resources/<id>.pdf. The cover artwork comes from
// design/art/out/resource-<cover>.webp.
//
// Usage: PLAYWRIGHT_CORE=<path to playwright-core> node scripts/render-resources.mjs [id...]
// Needs a Chromium that playwright-core can launch (e.g. ~/.cache/ms-playwright).
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { marked } from "marked";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const RESOURCES = {
	"drupal-11-upgrade-checklist": { cover: "resource-drupal-checklist", accent: "#0d4f8b" },
	"drupal-maintenance-checklist": { cover: "resource-drupal-maintenance", accent: "#2e7d5b" },
	"payload-implementation-guide": { cover: "resource-payload-guide", accent: "#c2410c" },
	"devops-readiness-checklist": { cover: "resource-devops-checklist", accent: "#0f766e" },
	"ai-readiness-assessment": { cover: "resource-ai-readiness", accent: "#6b46e5" },
	"commerce-replatforming-checklist": { cover: "resource-commerce", accent: "#9a4a00" },
	"bi-dashboard-requirements-template": { cover: "resource-data", accent: "#0b6b8f" },
	"white-label-partner-guide": { cover: "resource-white-label", accent: "#0d4f8b" },
};

const pw = await import(process.env.PLAYWRIGHT_CORE ? pathToFileURL(path.join(process.env.PLAYWRIGHT_CORE, "index.mjs")).href : "playwright-core");
const chromium = pw.chromium ?? pw.default.chromium;

// Fonts are inlined as data URLs: a page created with setContent() cannot load file:// fonts.
const fontData = {};
for (const f of ["geist-var.woff2", "space-mono-400.woff2"]) {
	fontData[f] = `data:font/woff2;base64,${(await readFile(path.join(root, "design/art/fonts", f))).toString("base64")}`;
}
const fontUrl = (f) => fontData[f];
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(RESOURCES);
await mkdir(path.join(root, "public/resources"), { recursive: true });
const browser = await chromium.launch();

for (const id of ids) {
	const cfg = RESOURCES[id];
	if (!cfg) throw new Error(`Unknown resource ${id}`);
	const md = await readFile(path.join(root, "docs/gtm/resources", `${id}.md`), "utf8");
	const body = marked.parse(md);
	const cover = `data:image/webp;base64,${(await readFile(path.join(root, "design/art/out", `${cfg.cover}.webp`))).toString("base64")}`;
	const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(${fontUrl("geist-var.woff2")}) format("woff2");font-weight:100 900}
@font-face{font-family:"Space Mono";src:url(${fontUrl("space-mono-400.woff2")}) format("woff2");font-weight:400}
@page{size:A4;margin:20mm 18mm 22mm}
@page:first{margin:0}
*{box-sizing:border-box}
body{font-family:Geist,system-ui,sans-serif;color:#14161a;font-size:10.5pt;line-height:1.55;margin:0}
.cover{height:297mm;display:flex;align-items:center;justify-content:center;background:#f5f4f2;page-break-after:always}
.cover img{max-height:257mm;max-width:180mm;box-shadow:0 10px 40px rgba(0,0,0,.12)}
main{padding:0}
h1,h2,h3{font-weight:650}
h1{font-size:24pt;line-height:1.1;letter-spacing:-.01em;margin:0 0 10pt}
h2{font-size:15pt;margin:22pt 0 6pt;padding-top:8pt;border-top:2px solid ${cfg.accent};page-break-after:avoid}
h3{font-size:12pt;margin:14pt 0 4pt;page-break-after:avoid}
p,li{orphans:3;widows:3}
a{color:${cfg.accent}}
code,pre{font-family:"Space Mono",monospace;font-size:8.5pt}
code{background:#f0efec;padding:1px 4px;border-radius:3px}
pre{background:#0b0b0c;color:#f2f1ee;padding:10pt;border-radius:6px;white-space:pre-wrap;page-break-inside:avoid}
pre code{background:none;padding:0;color:inherit}
table{border-collapse:collapse;width:100%;margin:8pt 0;font-size:9pt;page-break-inside:auto}
th,td{border:1px solid #e4e2dd;padding:5pt 6pt;text-align:left;vertical-align:top}
th{background:#f5f4f2;font-family:"Space Mono",monospace;font-size:7.5pt;text-transform:uppercase;letter-spacing:.08em}
tr{page-break-inside:avoid}
blockquote{margin:8pt 0;padding:6pt 10pt;border-left:3px solid ${cfg.accent};background:#f5f4f2}
ul,ol{padding-left:16pt}
li:has(> input[type=checkbox]){list-style:none;margin-left:-14pt}
li input[type=checkbox]{margin-right:6pt;accent-color:${cfg.accent}}
hr{border:0;border-top:1px solid #e4e2dd;margin:16pt 0}
</style></head><body>
<section class="cover"><img src="${cover}" alt=""></section>
<main>${body}</main></body></html>`;
	const page = await browser.newPage();
	await page.setContent(html, { waitUntil: "load" });
	await page.evaluate(() => document.fonts.ready);
	if (process.env.PREVIEW) {
		await page.emulateMedia({ media: "print" });
		await page.setViewportSize({ width: 794, height: 1123 });
		await page.screenshot({ path: path.join(process.env.PREVIEW, `${id}.png`), fullPage: true, clip: { x: 0, y: 1123, width: 794, height: 1400 } });
	}
	const out = path.join(root, "public/resources", `${id}.pdf`);
	await page.pdf({
		path: out,
		format: "A4",
		printBackground: true,
		displayHeaderFooter: true,
		headerTemplate: "<span></span>",
		footerTemplate: `<div style="width:100%;font-family:monospace;font-size:7pt;color:#5a5d66;padding:0 18mm;display:flex;justify-content:space-between"><span>The Higglers Company · thehigglers.com</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
	});
	await page.close();
	console.log("wrote", path.relative(root, out));
}
await browser.close();
