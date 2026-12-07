// Render design/art/src/<name>.html to design/art/out/<name>.webp at 2x.
// Usage: node design/art/render.mjs [name ...]
// Each source declares its 1x box as <meta name="art-size" content="1200x900">
// and its alt text as <meta name="art-alt" content="...">.
import { createRequire } from "node:module";
import { readFileSync, readdirSync, writeFileSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
// ART_MODULES_ROOT lets a worktree without node_modules borrow another checkout's (for sharp).
const require = createRequire(join(process.env.ART_MODULES_ROOT || root, "package.json"));
const sharp = require("sharp");
const pwPath = process.env.PLAYWRIGHT_CORE || "playwright-core";
const { chromium } = await import(pwPath.startsWith("/") ? pathToFileURL(join(pwPath, "index.mjs")).href : pwPath);

const srcDir = join(here, "src");
const outDir = join(here, "out");
const want = process.argv.slice(2);
const files = readdirSync(srcDir).filter((f) => f.endsWith(".html") && !f.startsWith("_"))
  .filter((f) => !want.length || want.includes(f.replace(/\.html$/, "")))
  .map((f) => join(srcDir, f));
// The contact sheet lives next to this script and is rendered only when asked for by name.
// Contact sheets (contact-sheet, contact-sheet-services, ...) live next to this script.
for (const w of want) if (/^contact-sheet[\w-]*$/.test(w) && existsSync(join(here, `${w}.html`))) files.push(join(here, `${w}.html`));

const browser = await chromium.launch();
const results = [];
for (const f of files) {
  const name = f.split("/").pop().replace(/\.html$/, "");
  const html = readFileSync(f, "utf8");
  const size = /name="art-size" content="(\d+)x(\d+)"/.exec(html);
  if (!size) { console.warn("skip (no art-size):", f); continue; }
  const [w, h] = [Number(size[1]), Number(size[2])];
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(f).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: w, height: h } });
  await ctx.close();
  const out = join(outDir, `${name}.webp`);
  let q = 82;
  let buf = await sharp(png).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
  while (buf.length > 250 * 1024 && q > 66) {
    q -= 4;
    buf = await sharp(png).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
  }
  writeFileSync(out, buf);
  const meta = await sharp(buf).metadata();
  results.push({ name, w: meta.width, h: meta.height, kb: Math.round(buf.length / 102.4) / 10, q });
  console.log(`${name}: ${meta.width}x${meta.height} ${(buf.length / 1024).toFixed(1)} KB q${q}`);
}
await browser.close();

// Manifest: rebuild from every source + its rendered output.
const manifest = [];
for (const f of readdirSync(srcDir).filter((f) => f.endsWith(".html") && !f.startsWith("_")).sort()) {
  const name = f.replace(/\.html$/, "");
  if (name === "contact-sheet") continue;
  const out = join(outDir, `${name}.webp`);
  if (!existsSync(out)) continue;
  const html = readFileSync(join(srcDir, f), "utf8");
  const alt = (/name="art-alt" content="([^"]*)"/.exec(html) || [])[1] || "";
  const meta = await sharp(readFileSync(out)).metadata();
  manifest.push({ name, file: `design/art/out/${name}.webp`, width: meta.width, height: meta.height, alt });
}
writeFileSync(join(here, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
