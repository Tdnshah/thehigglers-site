/**
 * GA4 conversion events for The Higglers (contract: docs/gtm/BLOCK_CONTRACT.md,
 * "Analytics contract"; full taxonomy in docs/gtm/ANALYTICS.md).
 *
 * - One delegated listener per event type, registered once.
 * - Events run under Google Consent Mode v2 whenever consent is not "denied"
 *   (cookieless pings while undecided; full cookies once accepted). "Decline"
 *   stops all events immediately.
 * - One event per real action: each click maps to exactly one event, and
 *   repeats of the same action within a short window are dropped.
 * - On the dev server events are logged to the console instead (GA is never
 *   loaded in dev), so the wiring can be checked locally.
 *
 * It also fills the forms' hidden attribution fields (source_page, utm_*).
 * Those values travel only with a form the visitor chooses to submit and are
 * kept in sessionStorage (cleared when the tab closes), not in cookies.
 */
import { readConsent } from "../utils/analytics-consent";

type Params = Record<string, string | number | undefined | null>;
type Gtag = (...args: unknown[]) => void;

const DEV = import.meta.env.DEV;
const UTM_KEY = "thg-utm";
const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const LINK_EVENTS = new Set(["cta_click", "email_click", "phone_click", "book_call_click", "marketplace_click"]);
const CALENDAR_HOST = /(^|\.)(calendly\.com|cal\.com|savvycal\.com|tidycal\.com|zcal\.co|calendar\.app\.google|meetings\.hubspot\.com)$/i;
const MARKETPLACE_HOST = "store.thehigglers.com";

// ---- sending -----------------------------------------------------------------

const lastSent = new Map<string, number>();

/** True the first time a key is seen within `windowMs` (drops double clicks and double dispatches). */
function firstWithin(key: string, windowMs: number): boolean {
	const now = Date.now();
	const prev = lastSent.get(key);
	if (prev !== undefined && now - prev < windowMs) return false;
	lastSent.set(key, now);
	return true;
}

/** Send one GA4 event. `dedupeKey` drops a repeat of the same action within `dedupeMs`. */
function send(name: string, params: Params = {}, dedupeKey?: string, dedupeMs = 1000): void {
	const clean: Record<string, string | number> = { page: location.pathname };
	for (const [k, v] of Object.entries(params)) {
		if (v !== undefined && v !== null && v !== "") clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
	}
	const choice = readConsent();
	const allowed = choice !== "denied";
	if (DEV) {
		const status =
			choice === "granted"
				? "(consent granted)"
				: choice === null
					? "(cookieless ping)"
					: "(declined: not sent)";
		console.info(`[analytics] ${name}`, clean, status);
	}
	if (!allowed) return;
	if (dedupeKey && !firstWithin(dedupeKey, dedupeMs)) return;
	const gtag = (window as unknown as { gtag?: Gtag }).gtag;
	if (typeof gtag === "function") gtag("event", name, clean);
}

// ---- links and CTAs ------------------------------------------------------------

function labelOf(el: Element): string {
	const tracked = el.closest<HTMLElement>("[data-track-label]");
	return (tracked?.dataset.trackLabel ?? el.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** Decide the single event for a click on `el`, or null when it is not tracked. */
function classify(el: Element): [string, Params] | null {
	const label = labelOf(el);
	const explicit = el.closest<HTMLElement>("[data-track]")?.dataset.track ?? "";
	const anchor = el.closest<HTMLAnchorElement>("a[href]");
	const href = anchor?.getAttribute("href") ?? "";

	if (/^mailto:/i.test(href)) return ["email_click", { label }];
	if (/^tel:/i.test(href)) return ["phone_click", { label }];

	if (anchor) {
		let url: URL | null = null;
		try {
			url = new URL(anchor.href, location.href);
		} catch {}
		if (url) {
			const link = `${url.hostname}${url.pathname}`;
			const isCalendar =
				CALENDAR_HOST.test(url.hostname) ||
				(url.hostname === "calendar.google.com" && url.pathname.includes("/appointments"));
			if (isCalendar || explicit === "book_call_click") return ["book_call_click", { label, link_url: link }];
			const isMarketplace =
				url.hostname === MARKETPLACE_HOST ||
				(url.origin === location.origin && /^\/marketplace(\/|$)/.test(url.pathname));
			if (isMarketplace || explicit === "marketplace_click") return ["marketplace_click", { label, link_url: link }];
			if (LINK_EVENTS.has(explicit)) return [explicit, { label, link_url: link }];
		}
		return null;
	}

	return LINK_EVENTS.has(explicit) ? [explicit, { label }] : null;
}

function onClick(e: MouseEvent): void {
	if (e.type === "auxclick" && e.button !== 1) return; // middle click only
	const target = e.target instanceof Element ? e.target.closest("a[href], [data-track]") : null;
	if (!target) return;
	const result = classify(target);
	if (!result) return;
	const [name, params] = result;
	send(name, params, `${name}|${params.label}|${params.link_url ?? ""}`);
}

// ---- forms ---------------------------------------------------------------------

const started = new WeakSet<HTMLFormElement>();

function onFirstInput(e: Event): void {
	const t = e.target;
	if (!(t instanceof HTMLElement) || (t as HTMLInputElement).type === "hidden") return;
	const form = t.closest<HTMLFormElement>("form[data-ec-form]");
	if (!form || started.has(form)) return;
	started.add(form);
	send("form_start", { form: form.dataset.formId });
}

const lastSuccess = new Map<string, number>();

interface FormSuccessDetail {
	form?: string;
	service?: string;
	resource_id?: string;
}

function onFormSuccess(e: Event): void {
	const d = ((e as CustomEvent<FormSuccessDetail>).detail ?? {}) as FormSuccessDetail;
	const form = d.form ?? "";
	if (!form) return;
	// Guard against the same success being dispatched twice (two listeners, double handlers).
	const now = Date.now();
	const key = `success|${form}|${d.resource_id ?? ""}`;
	if (now - (lastSuccess.get(key) ?? 0) < 3000) return;
	lastSuccess.set(key, now);

	if (form === "newsletter") {
		send("sign_up", { method: "newsletter", form });
	} else if (form === "resource-request") {
		send("file_download", { form, resource_id: d.resource_id });
		send("generate_lead", { form, resource_id: d.resource_id, lead_type: "resource" });
	} else {
		// project-enquiry and any other enquiry form (e.g. the legacy contact-us form)
		send("generate_lead", { form, service: d.service, lead_type: "enquiry" });
	}
	// A new submission of the same form after "send another" counts as a new start.
	document.querySelectorAll<HTMLFormElement>(`form[data-ec-form][data-form-id="${CSS.escape(form)}"]`).forEach((f) => started.delete(f));
}

// ---- attribution fields --------------------------------------------------------

function currentUtm(): Partial<Record<(typeof UTM_FIELDS)[number], string>> {
	const q = new URLSearchParams(location.search);
	const fromUrl = Object.fromEntries(
		UTM_FIELDS.map((k) => [k, (q.get(k) ?? "").trim().slice(0, 200)]).filter(([, v]) => v),
	);
	try {
		if (Object.keys(fromUrl).length > 0) {
			// First touch in this session wins; a later untagged page keeps it.
			if (!sessionStorage.getItem(UTM_KEY)) sessionStorage.setItem(UTM_KEY, JSON.stringify(fromUrl));
		}
		const stored = JSON.parse(sessionStorage.getItem(UTM_KEY) ?? "null");
		if (stored && typeof stored === "object") return stored;
	} catch {}
	return fromUrl;
}

function fillHiddenFields(): void {
	const utm = currentUtm();
	document.querySelectorAll<HTMLFormElement>("form[data-ec-form]").forEach((form) => {
		const set = (name: string, value: string | undefined) => {
			const input = form.querySelector<HTMLInputElement>(`input[type="hidden"][name="${name}"]`);
			if (input && !input.value && value) input.value = value;
		};
		set("source_page", location.pathname);
		for (const k of UTM_FIELDS) set(k, utm[k]);
	});
}

// ---- init ----------------------------------------------------------------------

export function initTracking(): void {
	const w = window as unknown as { __thgTrackInit?: boolean };
	if (w.__thgTrackInit) return;
	w.__thgTrackInit = true;

	document.addEventListener("click", onClick, true);
	document.addEventListener("auxclick", onClick, true);
	document.addEventListener("input", onFirstInput, true);
	document.addEventListener("change", onFirstInput, true);
	window.addEventListener("higglers:form-success", onFormSuccess);

	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fillHiddenFields);
	else fillHiddenFields();
	document.addEventListener("astro:page-load", fillHiddenFields);
}
