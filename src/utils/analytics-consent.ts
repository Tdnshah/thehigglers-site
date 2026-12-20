/**
 * Browser-side consent store shared by the cookie banner and the event tracker.
 * The visitor's choice lives in localStorage for 12 months. When undecided (null),
 * Google Consent Mode v2 runs in cookieless mode; when "denied", all analytics
 * are disabled.
 */
export const CONSENT_KEY = "thg-consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
	try {
		const raw = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
		if (raw && (raw.v === "granted" || raw.v === "denied") && Date.now() - raw.t < MAX_AGE_MS) return raw.v;
	} catch {}
	return null;
}

export function writeConsent(v: ConsentChoice): void {
	try {
		localStorage.setItem(CONSENT_KEY, JSON.stringify({ v, t: Date.now() }));
	} catch {}
}
