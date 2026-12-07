import { defineBlockComponents } from "emdash/ui";
import type { PageLayoutBlock } from "../../emdash-env";
import FormSectionBlock from "../components/blocks/FormSectionBlock.astro";
import CardGridBlock from "../components/blocks/CardGridBlock.astro";
import FaqSectionBlock from "../components/blocks/FaqSectionBlock.astro";
import GoalsSectionBlock from "../components/blocks/GoalsSectionBlock.astro";
import HeroSectionBlock from "../components/blocks/HeroSectionBlock.astro";
import LatestWritingBlock from "../components/blocks/LatestWritingBlock.astro";
import LogoWallBlock from "../components/blocks/LogoWallBlock.astro";
import SocialLinksBlock from "../components/blocks/SocialLinksBlock.astro";
import RichTextBlock from "../components/blocks/RichTextBlock.astro";
import TextImageBlock from "../components/blocks/TextImageBlock.astro";
import TestimonialsSection from "../components/blocks/TestimonialsSection.astro";
import WorkSectionBlock from "../components/blocks/WorkSectionBlock.astro";
import ServiceHeroBlock from "../components/blocks/ServiceHeroBlock.astro";
import AudienceSectionBlock from "../components/blocks/AudienceSectionBlock.astro";
import ProblemSolutionBlock from "../components/blocks/ProblemSolutionBlock.astro";
import ArchitectureSectionBlock from "../components/blocks/ArchitectureSectionBlock.astro";
import ProcessStepsBlock from "../components/blocks/ProcessStepsBlock.astro";
import TechStackBlock from "../components/blocks/TechStackBlock.astro";
import EngagementModelsBlock from "../components/blocks/EngagementModelsBlock.astro";
import CaseStudiesBlock from "../components/blocks/CaseStudiesBlock.astro";
import ProofPointsBlock from "../components/blocks/ProofPointsBlock.astro";
import CtaBandBlock from "../components/blocks/CtaBandBlock.astro";
import NewsletterSignupBlock from "../components/blocks/NewsletterSignupBlock.astro";
import LeadMagnetBlock from "../components/blocks/LeadMagnetBlock.astro";
import PricingPlansBlock from "../components/blocks/PricingPlansBlock.astro";
import ServiceDirectoryBlock from "../components/blocks/ServiceDirectoryBlock.astro";

/** Page-layout block type -> renderer. Shared by `/` and `/[...path]`. */
export const blockComponents = defineBlockComponents<PageLayoutBlock>({
	hero_section: HeroSectionBlock,
	logo_wall: LogoWallBlock,
	goals_section: GoalsSectionBlock,
	work_section: WorkSectionBlock,
	testimonials_section: TestimonialsSection,
	faq_section: FaqSectionBlock,
	latest_writing: LatestWritingBlock,
	rich_text: RichTextBlock,
	text_image: TextImageBlock,
	form_section: FormSectionBlock,
	card_grid: CardGridBlock,
	social_links: SocialLinksBlock,
	service_hero: ServiceHeroBlock,
	audience_section: AudienceSectionBlock,
	problem_solution: ProblemSolutionBlock,
	architecture_section: ArchitectureSectionBlock,
	process_steps: ProcessStepsBlock,
	tech_stack: TechStackBlock,
	engagement_models: EngagementModelsBlock,
	case_studies: CaseStudiesBlock,
	proof_points: ProofPointsBlock,
	cta_band: CtaBandBlock,
	newsletter_signup: NewsletterSignupBlock,
	lead_magnet: LeadMagnetBlock,
	pricing_plans: PricingPlansBlock,
	service_directory: ServiceDirectoryBlock,
});

const HERO_TYPES = new Set(["hero_section", "service_hero"]);

/** A page whose first block is a hero gets the full-bleed hero + overlay header. */
export const startsWithHero = (layout: readonly { _type: string }[] | null | undefined) =>
	HERO_TYPES.has(layout?.[0]?._type ?? "");

/** Practice accent of the page's first service hero (for --service-accent on the page wrapper). */
export const pageAccent = (layout: readonly { _type: string }[] | null | undefined): string | undefined => {
	const hero = layout?.find((b) => b._type === "service_hero") as { accent?: string | null } | undefined;
	return hero?.accent && hero.accent !== "brand" ? hero.accent : undefined;
};
