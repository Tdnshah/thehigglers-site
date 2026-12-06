import BlockLabel from "../components/dev/BlockLabel.astro";
import { blockComponents } from "./block-components";

/**
 * DEV-ONLY: same block types as `blockComponents`, but every block is wrapped in
 * <BlockLabel>, which prints the block type and its design settings on top of it.
 * The wrapper keeps the original `index`, so hero/overlay behaviour is unchanged.
 */
export const labeledBlockComponents = Object.fromEntries(
	Object.keys(blockComponents).map((type) => [type, BlockLabel]),
) as unknown as typeof blockComponents;

/** Labels are on for the block gallery, or any page with `?labels`, and only in dev. */
export const showBlockLabels = (url: URL, slug?: string) =>
	import.meta.env.DEV && (slug === "block-gallery" || url.searchParams.has("labels"));
