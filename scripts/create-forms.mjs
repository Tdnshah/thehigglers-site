#!/usr/bin/env node
/**
 * Create or update the GTM forms in the EmDash forms plugin
 * (@emdash-cms/plugin-forms): `project-enquiry`, `newsletter`, `resource-request`.
 * Field names follow docs/gtm/BLOCK_CONTRACT.md ("Forms" section) exactly.
 *
 * Idempotent: a form is matched by slug. Missing forms are created; existing
 * forms are updated only when their fields or settings differ from the
 * definition below. Submissions are never touched.
 *
 * DRY RUN by default. Nothing is written unless you pass --apply.
 *
 * Notification recipients are NEVER hardcoded or taken from the browser: pass
 * them here (--notify or FORMS_NOTIFY_EMAILS). They are stored server-side in
 * the form settings and are not exposed by the public definition endpoint.
 * Without --notify, an existing form keeps its current recipients and a new
 * form is created without notifications (set them later in the admin under
 * Forms > [form] > Settings).
 *
 * Usage:
 *   node scripts/create-forms.mjs                                   # local dev (4321), dry run
 *   node scripts/create-forms.mjs --url http://localhost:4322 --apply
 *   FORMS_NOTIFY_EMAILS=owner@example.com node scripts/create-forms.mjs --apply
 *   node scripts/create-forms.mjs --print                          # definitions as JSON, no network
 *   node scripts/create-forms.mjs --only newsletter                # limit to some slugs
 *
 *   # Production: run by the site owner only, dry run first.
 *   EMDASH_TOKEN=... node scripts/create-forms.mjs --url https://thehigglers.com
 *   EMDASH_TOKEN=... node scripts/create-forms.mjs --url https://thehigglers.com --apply
 *
 * Localhost uses the dev bypass (no token). Anything else needs EMDASH_TOKEN
 * (an API token with the `admin` scope: plugin write routes are admin-only).
 * Never paste the token into a file or chat.
 */
import { parseArgs } from "node:util";

const { values: args } = parseArgs({
	options: {
		url: { type: "string", default: "http://localhost:4321" },
		apply: { type: "boolean", default: false },
		token: { type: "string" },
		notify: { type: "string" },
		only: { type: "string" },
		print: { type: "boolean", default: false },
	},
});

const base = args.url.replace(/\/$/, "");
const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(base);
const token = args.token ?? process.env.EMDASH_TOKEN;
const notifyRaw = args.notify ?? process.env.FORMS_NOTIFY_EMAILS ?? "";
const notifyEmails = notifyRaw
	.split(",")
	.map((s) => s.trim())
	.filter(Boolean);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
for (const e of notifyEmails) {
	if (!EMAIL_RE.test(e)) {
		console.error(`Not a valid email in --notify: ${e}`);
		process.exit(1);
	}
}

// ---- form definitions (keep in sync with docs/gtm/BLOCK_CONTRACT.md) --------

const PRIVACY_URL = "https://thehigglers.com/privacy";

const SERVICE_OPTIONS = [
	{ value: "drupal-development", label: "Drupal development" },
	{ value: "drupal-migration", label: "Drupal migration or upgrade" },
	{ value: "drupal-support", label: "Drupal support and maintenance" },
	{ value: "drupal-white-label", label: "White-label Drupal for agencies" },
	{ value: "payload-cms", label: "Payload CMS" },
	{ value: "commerce", label: "Commerce (Vendure, Medusa, Magento)" },
	{ value: "data-analytics", label: "Data and analytics" },
	{ value: "hosting", label: "Web hosting" },
	{ value: "devops-cloud", label: "DevOps and cloud" },
	{ value: "ai-engineering", label: "AI engineering" },
	{ value: "other", label: "Something else" },
];

// Optional selects: the forms plugin only adds an empty first option to REQUIRED
// selects, so the first option is what an untouched optional select submits.
// Put the neutral answer first so a skipped question records "not sure".
const BUDGET_OPTIONS = [
	{ value: "not-sure", label: "Not sure yet" },
	{ value: "under-10k", label: "Under USD 10k" },
	{ value: "10k-25k", label: "USD 10k to 25k" },
	{ value: "25k-75k", label: "USD 25k to 75k" },
	{ value: "75k-plus", label: "USD 75k+" },
];

const TIMELINE_OPTIONS = [
	{ value: "exploring", label: "Exploring options" },
	{ value: "asap", label: "As soon as possible" },
	{ value: "1-3-months", label: "Within 1 to 3 months" },
	{ value: "3-6-months", label: "3 to 6 months" },
];

/** Field helper: id = name, sensible defaults, server-side length caps. */
const field = (type, name, label, extra = {}) => ({
	id: name,
	type,
	name,
	label,
	required: false,
	width: "full",
	...extra,
});

const hidden = (name, label) => field("hidden", name, label, { validation: { maxLength: 300 } });

const consent = (label) =>
	field("checkbox", "consent", label, {
		required: true,
		helpText: `Privacy policy: ${PRIVACY_URL}`,
	});

const name = (width = "half") => field("text", "name", "Name", { required: true, width, validation: { maxLength: 120 } });
const email = (label, width = "half") =>
	field("email", "email", label, { required: true, width, validation: { maxLength: 200 } });
const role = () =>
	field("text", "role", "Role", { width: "half", placeholder: "e.g. CTO, product owner", validation: { maxLength: 120 } });

const FORMS = [
	{
		name: "Project enquiry",
		slug: "project-enquiry",
		pages: [
			{
				fields: [
					name(),
					email("Work email"),
					field("text", "company", "Company", { required: true, width: "half", validation: { maxLength: 160 } }),
					role(),
					field("select", "service", "Service", {
						required: true,
						placeholder: "Choose a service",
						options: SERVICE_OPTIONS,
					}),
					field("textarea", "requirements", "What do you need?", {
						required: true,
						placeholder: "The goal, the current setup and what is not working.",
						validation: { minLength: 10, maxLength: 5000 },
					}),
					field("select", "budget", "Budget (optional)", {
						width: "half",
						placeholder: "Choose a range",
						options: BUDGET_OPTIONS,
					}),
					field("select", "timeline", "Timeline", {
						width: "half",
						placeholder: "Choose a timeline",
						options: TIMELINE_OPTIONS,
					}),
					field("textarea", "context", "Anything else? (optional)", {
						placeholder: "Links, deadlines or constraints.",
						validation: { maxLength: 5000 },
					}),
					consent("I agree to The Higglers Company using these details to reply to my enquiry."),
					hidden("source_page", "Source page"),
					hidden("utm_source", "UTM source"),
					hidden("utm_medium", "UTM medium"),
					hidden("utm_campaign", "UTM campaign"),
				],
			},
		],
		settings: {
			submitLabel: "Send enquiry",
			confirmationMessage:
				"We have your enquiry. A senior engineer will read it and reply to you personally by email.",
			spamProtection: "honeypot",
			digestEnabled: false,
			digestHour: 8,
			retentionDays: 0,
			autoresponder: {
				subject: "We have your enquiry",
				body: [
					"Hello,",
					"",
					"Thanks for getting in touch with The Higglers Company. We have your enquiry and a senior engineer will reply to you personally by email.",
					"",
					"If anything changes in the meantime, just reply to this email.",
					"",
					"The Higglers Company",
					"https://thehigglers.com",
					"",
					`How we handle your details: ${PRIVACY_URL}`,
				].join("\n"),
			},
		},
	},
	{
		name: "Newsletter",
		slug: "newsletter",
		pages: [
			{
				fields: [
					email("Email", "full"),
					field("text", "first_name", "First name", { width: "half", validation: { maxLength: 80 } }),
					role(),
					consent("Send me the newsletter. I can unsubscribe at any time."),
					hidden("source_page", "Source page"),
				],
			},
		],
		settings: {
			submitLabel: "Subscribe",
			confirmationMessage: "You are subscribed. We have sent a welcome email to the address you gave.",
			spamProtection: "honeypot",
			// One summary email a day rather than one per signup.
			digestEnabled: true,
			digestHour: 8,
			retentionDays: 0,
			autoresponder: {
				subject: "You are on The Higglers Company list",
				body: [
					"Hello,",
					"",
					"Thanks for subscribing to The Higglers Company newsletter: practical notes on Drupal, Payload CMS, DevOps and AI engineering. The Higglers Engineering Brief arrives at most twice a month, and you can unsubscribe at any time.",
					"",
					"Did not sign up, or changed your mind? Reply with \"unsubscribe\" and we will remove you.",
					"",
					"The Higglers Company",
					`Privacy policy: ${PRIVACY_URL}`,
				].join("\n"),
			},
		},
	},
	{
		name: "Resource request",
		slug: "resource-request",
		pages: [
			{
				fields: [
					name(),
					email("Work email"),
					field("text", "company", "Company", { width: "half", validation: { maxLength: 160 } }),
					role(),
					consent("I agree to The Higglers Company using these details to send this resource and follow up about it."),
					hidden("resource_id", "Resource"),
					hidden("source_page", "Source page"),
				],
			},
		],
		settings: {
			submitLabel: "Get the resource",
			confirmationMessage: "Thanks. Your download is ready below.",
			spamProtection: "honeypot",
			digestEnabled: true,
			digestHour: 8,
			retentionDays: 0,
			autoresponder: {
				subject: "Your resource from The Higglers Company",
				body: [
					"Hello,",
					"",
					"Thanks for requesting a resource from The Higglers Company. Your download link is on the page where you asked for it.",
					"",
					"Questions about it, or want a second pair of eyes on your project? Reply to this email.",
					"",
					"The Higglers Company",
					`Privacy policy: ${PRIVACY_URL}`,
				].join("\n"),
			},
		},
	},
];

if (args.print) {
	// Definitions only, no network: for review or offline validation.
	console.log(JSON.stringify(FORMS, null, 2));
	process.exit(0);
}

// ---- auth + request helper ---------------------------------------------------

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

async function route(name, body) {
	const res = await fetch(`${base}/_emdash/api/plugins/emdash-forms/${name}`, {
		method: "POST",
		headers,
		body: JSON.stringify(body ?? {}),
	});
	const json = await res.json().catch(() => null);
	const data = json && typeof json === "object" && "data" in json ? json.data : json;
	if (!res.ok) {
		const msg = json?.error?.message ?? json?.message ?? JSON.stringify(json)?.slice(0, 300);
		throw new Error(`${name} failed (${res.status}): ${msg}`);
	}
	return data;
}

// Canonical JSON so key order and absent-vs-undefined do not look like drift.
const canon = (v) => {
	if (Array.isArray(v)) return v.map(canon);
	if (v && typeof v === "object") {
		return Object.fromEntries(
			Object.keys(v)
				.filter((k) => v[k] !== undefined)
				.sort()
				.map((k) => [k, canon(v[k])]),
		);
	}
	return v;
};
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

// ---- run -----------------------------------------------------------------------

console.log(`${args.apply ? "APPLY" : "DRY RUN"} against ${base}`);
if (notifyEmails.length === 0) {
	console.log("No --notify given: new forms get no notification recipients; existing recipients are kept.");
} else {
	console.log(`Notification recipients: ${notifyEmails.length} address(es) (not printed).`);
}

const list = await route("forms/list");
const existing = new Map((list?.items ?? []).map((f) => [f.slug, f]));
const only = args.only ? new Set(args.only.split(",").map((s) => s.trim())) : null;

let changes = 0;
for (const def of FORMS) {
	if (only && !only.has(def.slug)) continue;
	const current = existing.get(def.slug);
	const settings = { ...def.settings, ...(notifyEmails.length ? { notifyEmails } : {}) };

	if (!current) {
		changes++;
		console.log(`+ create ${def.slug} (${def.pages[0].fields.length} fields)`);
		if (args.apply) {
			const created = await route("forms/create", {
				name: def.name,
				slug: def.slug,
				pages: def.pages,
				settings: { notifyEmails: [], ...settings },
			});
			console.log(`  created id ${created?.id}`);
		}
		continue;
	}

	const diff = [];
	if (current.name !== def.name) diff.push("name");
	if (!same(current.pages, def.pages)) diff.push("fields");
	const settingKeys = Object.keys(settings).filter((k) => !same(current.settings?.[k], settings[k]));
	if (settingKeys.length) diff.push(`settings (${settingKeys.join(", ")})`);

	if (diff.length === 0) {
		console.log(`= ${def.slug} in sync`);
		continue;
	}
	changes++;
	console.log(`~ update ${def.slug}: ${diff.join(", ")}`);
	if (args.apply) {
		await route("forms/update", { id: current.id, name: def.name, pages: def.pages, settings });
		console.log("  updated");
	}
}

if (changes === 0) console.log("Nothing to do.");
else if (!args.apply) console.log(`${changes} change(s) pending. Re-run with --apply to write them.`);
