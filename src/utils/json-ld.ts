/**
 * Structured data helpers. Only facts that are already public on the site go in
 * here; nothing is invented (no ratings, prices, awards or client names).
 */
export const ORG_SAME_AS = [
	"https://linkedin.com/company/tdnshah",
	"https://github.com/tdnshah",
	"https://x.com/tdnshah",
	"https://instagram.com/tdnshah",
];

export function organizationJsonLd(origin: string, name: string) {
	return {
		"@context": "https://schema.org",
		"@type": ["Organization", "ProfessionalService"],
		"@id": `${origin}/#organization`,
		name,
		url: origin,
		description:
			"Global digital technology consultancy: Drupal and open-source development, migration, support, headless CMS, AI agents and cloud engineering.",
		areaServed: "Worldwide",
		sameAs: ORG_SAME_AS,
	};
}

export function serviceJsonLd(opts: { origin: string; name: string; description: string; path: string }) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		name: opts.name,
		description: opts.description,
		url: `${opts.origin}${opts.path}`,
		provider: { "@id": `${opts.origin}/#organization` },
		areaServed: "Worldwide",
	};
}

export function faqJsonLd(items: { question?: string | null; answer?: string | null }[]) {
	const entities = items
		.filter((i) => i.question && i.answer)
		.map((i) => ({
			"@type": "Question",
			name: i.question,
			acceptedAnswer: { "@type": "Answer", text: i.answer },
		}));
	if (entities.length === 0) return null;
	return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: entities };
}

export function breadcrumbJsonLd(origin: string, crumbs: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: crumbs.map((c, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: c.name,
			item: `${origin}${c.path}`,
		})),
	};
}

/** Safe for inline <script type="application/ld+json">. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
