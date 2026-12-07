// Pointer-following glow for card lists with data-hover="glow" (Card Grid and
// Card Slider). Sets --mx / --my on the hovered card; Card.astro draws the light.
export function initCardGlow() {
	document.querySelectorAll<HTMLElement>('[data-card-glow][data-hover="glow"]').forEach((list) => {
		if (list.dataset.glow) return;
		list.dataset.glow = "1";
		list.addEventListener("pointermove", (e) => {
			const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
			if (!card) return;
			const r = card.getBoundingClientRect();
			card.style.setProperty("--mx", `${e.clientX - r.left}px`);
			card.style.setProperty("--my", `${e.clientY - r.top}px`);
		});
	});
}
