import type { ImageValue } from "emdash";

/** Static fallback used when a post has no featured image or a page has no og:image. */
export const DEFAULT_IMAGE_ID = "default-og-image";
export const DEFAULT_IMAGE_PATH = "/og-default.webp";
export const DEFAULT_IMAGE_WIDTH = 2400;
export const DEFAULT_IMAGE_HEIGHT = 1260;
export const DEFAULT_IMAGE_ALT = "The Higglers Company: Drupal, Payload CMS, DevOps and AI engineering.";

/** The fallback image as a CMS-compatible image value. */
export const DEFAULT_IMAGE_VALUE: ImageValue = {
	id: DEFAULT_IMAGE_ID,
	provider: "local",
	src: DEFAULT_IMAGE_PATH,
	width: DEFAULT_IMAGE_WIDTH,
	height: DEFAULT_IMAGE_HEIGHT,
	alt: DEFAULT_IMAGE_ALT,
};

/** True when an image field has a URL or media-library id we can render. */
export function hasRenderableImage(image?: ImageValue | null): image is ImageValue {
	return Boolean(image && (image.src?.trim() || image.id));
}

/** True when the resolved image is the static site-wide default artwork. */
export function isDefaultImage(image?: ImageValue | null): boolean {
	return Boolean(image && (image.id === DEFAULT_IMAGE_ID || image.src?.trim() === DEFAULT_IMAGE_PATH));
}

/** The supplied image when present, otherwise the site-wide default. */
export function imageOrFallback(image?: ImageValue | null): ImageValue {
	return hasRenderableImage(image) ? image : DEFAULT_IMAGE_VALUE;
}

/** Absolute URL of the default image, suitable for og:image / twitter:image. */
export function defaultImageUrl(origin: string): string {
	return new URL(DEFAULT_IMAGE_PATH, origin).toString();
}

/** Absolute URL for a CMS media image value, or null when it has no usable source. */
export function mediaImageUrl(image?: ImageValue | null, origin = ""): string | null {
	if (!hasRenderableImage(image)) return null;
	const src = image.src?.trim();
	if (src) {
		if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:image/")) return src;
		try {
			return new URL(src, origin || undefined).toString();
		} catch {
			return null;
		}
	}
	const metaKey = image.meta && typeof image.meta.storageKey === "string" ? image.meta.storageKey : null;
	const key = metaKey?.trim() || image.id;
	if (!key) return null;
	const path = `/_emdash/api/media/file/${key.split("/").map(encodeURIComponent).join("/")}`;
	try {
		return new URL(path, origin || undefined).toString();
	} catch {
		return null;
	}
}

/** Absolute social-card image URL: the supplied image, or the default. */
export function resolveSocialImageUrl(image: string | null | undefined, origin: string): string {
	const candidate = image?.trim();
	if (!candidate) return defaultImageUrl(origin);
	if (/^https?:\/\//i.test(candidate) || candidate.startsWith("data:image/")) return candidate;
	try {
		return new URL(candidate, origin).toString();
	} catch {
		return defaultImageUrl(origin);
	}
}
