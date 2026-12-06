import { defineMiddleware } from "astro:middleware";

const CANONICAL_HOST = "thehigglers.com";

/**
 * One hostname per page. https://www.thehigglers.com serves the same site as the
 * apex domain, so Google indexes both. Send www to the apex with a permanent
 * redirect. (The same rule should also live in the web server config; this is
 * the safety net.) Local dev and other hosts are untouched.
 */
export const onRequest = defineMiddleware((context, next) => {
	const host = (context.request.headers.get("x-forwarded-host") ?? context.request.headers.get("host") ?? "")
		.split(",")[0]
		.trim()
		.toLowerCase()
		.replace(/:\d+$/, "");
	if (host === `www.${CANONICAL_HOST}`) {
		const { pathname, search } = new URL(context.request.url);
		return new Response(null, {
			status: 301,
			headers: { Location: `https://${CANONICAL_HOST}${pathname}${search}` },
		});
	}
	return next();
});
