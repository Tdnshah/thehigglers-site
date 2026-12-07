/**
 * Client helpers shared by the Form, Newsletter signup and Lead magnet blocks.
 * They sit on top of the EmDash forms plugin's own client (which posts the form
 * and writes the result into `[data-form-status]`); nothing here submits data.
 *
 * - prefill(): fills hidden fields the form defines (source_page, utm_*,
 *   resource_id), preselects a service and starts the requirements text from
 *   ?plan= (pricing plan CTAs). Only fields that exist on the form
 *   are touched; the server validates every value as usual.
 * - watch(): reports a confirmed success (status class ec-form-status--success),
 *   moves focus to the first invalid field after a failed attempt, and marks
 *   the form aria-busy while it is sending.
 * - announce(): dispatches `higglers:form-success` (analytics contract in
 *   docs/gtm/BLOCK_CONTRACT.md). Call it only after a confirmed success.
 */

export interface SuccessDetail {
	form: string;
	service: string | null;
	resource_id: string | null;
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const UTM_STORE = "higglers:utm";

/** UTM values from this URL, else the ones first seen earlier in this visit. */
function utmValues(): Record<string, string> {
	const params = new URLSearchParams(window.location.search);
	const fromUrl: Record<string, string> = {};
	for (const key of UTM_KEYS) {
		const v = params.get(key);
		if (v) fromUrl[key] = v.slice(0, 200);
	}
	try {
		if (Object.keys(fromUrl).length > 0) {
			sessionStorage.setItem(UTM_STORE, JSON.stringify(fromUrl));
			return fromUrl;
		}
		const stored = JSON.parse(sessionStorage.getItem(UTM_STORE) ?? "{}") as Record<string, string>;
		return stored && typeof stored === "object" ? stored : {};
	} catch {
		return fromUrl;
	}
}

function setField(form: HTMLFormElement, name: string, value: string) {
	const el = form.elements.namedItem(name);
	if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.value = value;
}

/** Choose an option in a select only if the form offers that value. */
function selectOption(form: HTMLFormElement, name: string, value: string): boolean {
	const el = form.elements.namedItem(name);
	if (!(el instanceof HTMLSelectElement)) return false;
	if (![...el.options].some((o) => o.value === value)) return false;
	el.value = value;
	el.dispatchEvent(new Event("change", { bubbles: true }));
	return true;
}

export function prefill(form: HTMLFormElement, opts: { service?: string | null; resourceId?: string | null } = {}) {
	const apply = () => {
		setField(form, "source_page", window.location.pathname);
		for (const [k, v] of Object.entries(utmValues())) setField(form, k, v);
		if (opts.resourceId) setField(form, "resource_id", opts.resourceId);

		// ?plan= (from a pricing plan CTA) starts the requirements text, only when
		// the visitor has not typed anything. Plain text, capped; it is just a
		// prefilled answer the visitor can edit, never used for anything else.
		const plan = (new URLSearchParams(window.location.search).get("plan") ?? "")
			.replace(/[\u0000-\u001f\u007f<>]/g, " ")
			.replace(/\s+/g, " ")
			.trim()
			.slice(0, 80);
		const requirements = form.elements.namedItem("requirements");
		if (plan && requirements instanceof HTMLTextAreaElement && !requirements.value.trim()) {
			requirements.value = `Interested in plan: ${plan}`;
		}

		// ?service= wins over the block's preset; neither overrides a choice the
		// visitor already made (the plugin restores in-progress answers).
		const fromQuery = new URLSearchParams(window.location.search).get("service");
		const select = form.elements.namedItem("service");
		const current = select instanceof HTMLSelectElement ? select.value : "";
		if (fromQuery && selectOption(form, "service", fromQuery)) return;
		if (!current && opts.service) selectOption(form, "service", opts.service);
	};
	// After the plugin's own init (which restores saved answers) has run.
	window.setTimeout(apply, 0);
	return apply;
}

/** Button text override that survives the plugin's "Submitting..." swap. */
export function setSubmitLabel(form: HTMLFormElement, label: string | null | undefined) {
	const text = (label ?? "").trim();
	if (!text) return;
	form.dataset.submitLabel = text;
	const btn = form.querySelector<HTMLButtonElement>(".ec-form-submit");
	if (btn && !btn.disabled) btn.textContent = text;
}

/** Move focus to the first field with an error (or the status) after a failed attempt. */
function focusFirstError(form: HTMLFormElement): boolean {
	const err = [...form.querySelectorAll<HTMLElement>("[data-error-for]")].find((e) => e.textContent?.trim());
	const field = err ? form.elements.namedItem(err.dataset.errorFor ?? "") : null;
	if (field instanceof HTMLElement) {
		field.focus();
		return true;
	}
	return false;
}

/**
 * aria-busy while sending, and focus on the first invalid field when the
 * plugin's (synchronous) client-side validation stops the submit.
 */
export function guardValidation(form: HTMLFormElement) {
	form.addEventListener(
		"submit",
		() => {
			form.setAttribute("aria-busy", "true");
			window.setTimeout(() => {
				if (focusFirstError(form)) form.removeAttribute("aria-busy");
			}, 0);
		},
		true,
	);
}

export function watch(
	form: HTMLFormElement,
	handlers: { onSuccess: (message: string, snapshot: { service: string | null; resourceId: string | null; firstName: string }) => void },
) {
	const status = form.querySelector<HTMLElement>("[data-form-status]");
	if (!status) return;

	// The plugin resets the form on success, so capture what we need first.
	let snapshot = { service: null as string | null, resourceId: null as string | null, firstName: "" };
	form.addEventListener(
		"submit",
		() => {
			const data = new FormData(form);
			const name = String(data.get("first_name") ?? data.get("firstName") ?? data.get("name") ?? "");
			snapshot = {
				service: (data.get("service") as string | null) || null,
				resourceId: (data.get("resource_id") as string | null) || null,
				firstName: name.trim().split(/\s+/)[0] ?? "",
			};
		},
		true,
	);
	guardValidation(form);

	new MutationObserver(() => {
		const text = status.textContent?.trim() ?? "";
		if (!text) return;
		form.removeAttribute("aria-busy");
		if (status.classList.contains("ec-form-status--success")) {
			status.textContent = "";
			status.className = "ec-form-status";
			handlers.onSuccess(text, snapshot);
		} else {
			// Server-side field errors are written next to the fields.
			focusFirstError(form);
		}
	}).observe(status, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["class"] });
}

/**
 * Consent help text written as "Privacy policy: https://.../privacy" becomes a
 * real "privacy policy" link inside the consent label. Only same-site paths
 * (or thehigglers.com URLs, shown as paths) are linked.
 */
export function linkifyConsent(form: HTMLFormElement) {
	form.querySelectorAll<HTMLElement>(".ec-form-field--checkbox").forEach((field) => {
		const help = field.querySelector<HTMLElement>(".ec-form-help");
		const label = field.querySelector<HTMLLabelElement>(".ec-form-checkbox-label");
		const m = help?.textContent?.match(/privacy policy:\s*(\S+)/i);
		if (!help || !label || !m) return;
		let path: string | null = null;
		try {
			const url = new URL(m[1], window.location.origin);
			if (url.origin === window.location.origin || /(^|\.)thehigglers\.com$/.test(url.hostname)) path = url.pathname;
		} catch {
			path = null;
		}
		if (!path) return;
		// Keep the label's text in one inline run (the label is a flex row).
		const text = document.createElement("span");
		[...label.childNodes].filter((n) => !(n instanceof HTMLInputElement)).forEach((n) => text.append(n));
		const link = document.createElement("a");
		link.href = path;
		link.textContent = "privacy policy";
		text.append(" See our ", link, ".");
		label.append(text);
		help.remove();
	});
}

export function announce(detail: SuccessDetail) {
	window.dispatchEvent(new CustomEvent<SuccessDetail>("higglers:form-success", { detail }));
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Swap two panels inside `stage`, animating its height so nothing jumps. */
export function swapPanels(stage: HTMLElement, from: HTMLElement, to: HTMLElement, after: () => void) {
	const animate = !reducedMotion();
	if (animate) stage.style.height = `${stage.offsetHeight}px`;
	from.classList.add("is-leaving");
	window.setTimeout(
		() => {
			from.hidden = true;
			from.classList.remove("is-leaving");
			to.hidden = false;
			to.classList.add("is-entering");
			if (animate) {
				const endH = to.offsetHeight;
				void stage.offsetHeight;
				stage.style.height = `${endH}px`;
				window.setTimeout(() => {
					stage.style.height = "";
				}, 450);
			}
			requestAnimationFrame(() => to.classList.remove("is-entering"));
			after();
		},
		animate ? 280 : 0,
	);
}
