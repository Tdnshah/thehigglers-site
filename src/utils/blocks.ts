/** Small helpers shared by the service-page blocks (see docs/gtm/BLOCK_CONTRACT.md). */
import { normalizeHref } from "./href";

/** "lines" text fields: one item per line, blanks dropped. */
export const lines = (value: string | null | undefined): string[] =>
	(value ?? "")
		.split(/\r?\n/)
		.map((l) => l.replace(/^\s*[-*•]\s*/, "").trim())
		.filter(Boolean);

/** Comma separated string fields (tags, stack items). */
export const csv = (value: string | null | undefined): string[] =>
	(value ?? "")
		.split(",")
		.map((t) => t.trim())
		.filter(Boolean);

/** Select values: fall back when the stored value is missing or unknown. */
export const pick = <T extends string>(value: string | null | undefined, allowed: readonly T[], fallback: T): T =>
	allowed.includes(value as T) ? (value as T) : fallback;

/** A CTA is rendered only when it has both a label and a usable link. */
export function cta(label: string | null | undefined, href: string | null | undefined, block: string) {
	const text = (label ?? "").trim();
	const url = normalizeHref(href);
	if (!text || !url) return null;
	return {
		label: text,
		href: url,
		external: /^https?:/i.test(url),
		track: { "data-track": "cta_click", "data-track-label": `${block}:${text}` },
	};
}

/** The Appearance fields every section block hands to SectionShell. */
export interface AppearanceValue {
	background?: string | null;
	padding_top?: string | null;
	padding_bottom?: string | null;
	background_image?: import("emdash").ImageValue | null;
	image_overlay?: string | null;
	image_position?: string | null;
	text_color?: string | null;
	width?: string | null;
	heading_align?: string | null;
}

export const shellProps = (v: AppearanceValue) => ({
	background: v.background,
	paddingTop: v.padding_top,
	paddingBottom: v.padding_bottom,
	image: v.background_image,
	overlay: v.image_overlay,
	imagePosition: v.image_position,
	textColor: v.text_color,
	width: v.width,
	headingAlign: v.heading_align,
});

/** An image field with something to show. */
export const hasImage = (img: { id?: string; src?: string } | null | undefined): boolean => Boolean(img && (img.src || img.id));

/** Per-request count of rendered form sections (the first gets id="enquiry"). */
export const formSectionCount = new WeakMap<Request, number>();
