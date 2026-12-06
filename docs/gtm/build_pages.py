import json, uuid, os
OUT = os.environ.get("OUT", "./tmp-pages")
os.makedirs(OUT, exist_ok=True)
CONTACT = "/contact-us"
k = lambda: str(uuid.uuid4())

def hero(eyebrow, headline, sub, cta, side):
    return {"_type": "hero_section", "_version": 1, "_key": k(), "eyebrow": eyebrow, "headline": headline,
            "subheadline": sub, "cta_label": cta, "cta_href": CONTACT, "side_text": side}

def cards(eyebrow, heading, desc, items, variant="icon", columns="3", bg="default"):
    return {"_type": "card_grid", "_version": 2, "_key": k(), "eyebrow": eyebrow, "heading": heading,
            "description": desc, "columns": columns, "variant": variant, "gap": "medium", "hover": "lift",
            "reveal": "fade-up", "background": bg, "cards": items}

def card(title, desc, icon=None, href=None, cta=None, bg=None):
    c = {"new_tab": False, "title": title, "description": desc}
    if icon: c["icon"] = icon
    if href: c["href"] = href
    if cta: c["cta_label"] = cta
    if bg: c["card_background"] = bg
    return c

def pt(style, text):
    return {"_type": "block", "_key": k(), "style": style, "children": [{"_type": "span", "_key": k(), "text": text}]}

def bullets(items):
    return [{"_type": "block", "_key": k(), "style": "normal", "listItem": "bullet", "level": 1,
             "children": [{"_type": "span", "_key": k(), "text": t}]} for t in items]

def rich(paras):
    content = []
    for p in paras:
        if isinstance(p, tuple):
            content.append(pt(p[0], p[1]))
        elif isinstance(p, list):
            content += bullets(p)
        else:
            content.append(pt("normal", p))
    return {"_type": "rich_text", "_version": 1, "_key": k(), "content": content, "background": "soft"}

def faq(heading, items):
    return {"_type": "faq_section", "_version": 1, "_key": k(), "heading": heading,
            "cta_label": "Ask us something else", "cta_href": CONTACT,
            "items": [{"question": q, "answer": a} for q, a in items]}

def form(eyebrow, heading, desc):
    return {"_type": "form_section", "_version": 1, "_key": k(), "form": "contact-us", "eyebrow": eyebrow,
            "heading": heading, "description": desc, "success_heading": "Thank you, {name}."}

WHY = lambda extra: ("normal", extra)

def why_block(title, paras):
    return rich([("h2", title)] + paras)

PROCESS_NOTE = "Timelines depend on scope, integrations and how quickly decisions are made on your side. We confirm them in writing after discovery."

PAGES = {}

# ---------------------------------------------------------------- Drupal development
PAGES["drupal-development"] = dict(
    title="Drupal Development Services",
    seo_title="Drupal Development Company | Enterprise Drupal 11 Builds",
    seo_desc="Senior Drupal engineers for enterprise builds, custom modules, integrations and Drupal 11 platforms. Maintainable code, open source, no lock-in. Talk to The Higglers.",
    layout=[
        hero("Drupal development",
             "Drupal platforms your team can run, extend and trust.",
             "We design and build enterprise Drupal 11 sites and applications: content platforms, multisite, integrations and custom modules. Core and maintained contrib first, custom code only where it earns its place.",
             "Talk to a Drupal engineer",
             "Open-source engineering for enterprise, government, education, nonprofit and media organisations worldwide."),
        cards("When teams call us", "Typical starting points",
              "Most engagements begin with one of these situations.",
              [card("A new platform", "A new site, portal or multisite built on Drupal 11 with a clear content model and editor experience.", "build"),
               card("A platform that has outgrown itself", "Slow releases, fragile custom code or editors working around the system. We stabilise and modernise.", "evolve"),
               card("Integrations that need to just work", "CRM, identity, search, payments, data services and APIs connected with proper error handling and monitoring.", "integrate"),
               card("A second pair of senior hands", "Architecture review, code review or a team extension alongside your in-house developers.", "develop")]),
        cards("What we build", "Drupal work we do well", None,
              [card("Content platforms and editorial sites", "Structured content, flexible layouts, workflows and permissions that editors actually like using."),
               card("Custom modules and themes", "Written to Drupal coding standards, tested, documented and handed over cleanly."),
               card("Multisite and multilingual", "Shared codebases, shared components and right-to-left and multilingual support."),
               card("Decoupled and headless Drupal", "Drupal as the content and API layer behind modern front ends, where that fits the problem."),
               card("Search, SEO and accessibility", "Technical SEO, structured data and WCAG-minded builds from the first sprint."),
               card("Drupal CMS and Canvas", "Using Drupal CMS recipes and Canvas where they shorten the path to a good editing experience.")],
              variant="numbered"),
        cards("How we work", "A delivery rhythm you can follow", PROCESS_NOTE,
              [card("Discover", "Goals, users, constraints and the systems already in place.", "discover"),
               card("Architect", "Content model, integrations, hosting and a build plan agreed before development.", "architect"),
               card("Build", "Short iterations with working software you can review each cycle.", "build"),
               card("Launch and support", "A planned rollout with monitoring, then support that keeps it healthy.", "launch")],
              variant="icon", columns="4"),
        why_block("Why The Higglers", [
            "We are a senior-led, global engineering team that builds with Claude, agents and modern AI tooling, so routine work moves quickly and engineers spend their time on architecture, review and the decisions that matter.",
            ["Core and maintained contrib before custom code, so you inherit less to maintain.",
             "Open source and no lock-in: you own the code, the content and the roadmap.",
             "Code review and automated testing on every change.",
             "Clear communication across time zones, with a named lead on every engagement."]]),
        faq("Drupal development questions", [
            ("How much does Drupal development cost?", "It depends on scope: content model, integrations, design complexity, languages and hosting. We give a written estimate with assumptions after a short discovery, so you can compare it with other options on equal terms."),
            ("Is Drupal still a good choice in 2026?", "For content-rich, multi-role, multilingual or integration-heavy platforms, yes. Drupal 11 is supported until early December 2028 and Drupal CMS adds ready-made starting points. For a simple brochure site, a lighter tool may serve you better, and we will say so."),
            ("Drupal or WordPress for an enterprise site?", "Drupal usually fits when you need granular permissions, structured content, workflows or complex integrations. WordPress can be right for simpler editorial needs. We compare both against your requirements, not our preference."),
            ("Can Drupal be used headless?", "Yes. Drupal exposes content through JSON:API and GraphQL, and works well behind a React or Next.js front end. It adds complexity, so we only recommend it when the benefits are clear."),
            ("Can you work with our in-house team?", "Yes. We can lead a build, extend your team, or review architecture and code. Engagements are scoped to what you need."),
            ("Who owns the code?", "You do. We build in the open-source ecosystem, document what we write, and hand over a repository your team or another agency can continue."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Drupal migration and upgrades", "Move to Drupal 11 from Drupal 7, 9, 10 or another CMS.", href="/drupal-migration", cta="View service"),
               card("Drupal support and maintenance", "Security updates, monitoring and a team on call.", href="/drupal-support-maintenance", cta="View service"),
               card("Headless CMS development", "When decoupled architecture makes sense.", href="/headless-cms-development", cta="View service")],
              variant="link-row", columns="1"),
        form("Start a conversation", "Tell us what you are building.", "A short note is enough. A senior engineer will reply with questions or next steps."),
    ])

# ---------------------------------------------------------------- Drupal migration
PAGES["drupal-migration"] = dict(
    title="Drupal Migration and Upgrade Services",
    seo_title="Drupal Migration Services | Drupal 7, 9, 10 to Drupal 11",
    seo_desc="Plan and deliver a Drupal 7, 9 or 10 migration to Drupal 11, or move from another CMS. Audit first, protect SEO and content, no surprises. The Higglers.",
    layout=[
        hero("Drupal migration and upgrades",
             "Move to Drupal 11 without losing content, SEO or sleep.",
             "Whether you are on Drupal 7, 9 or 10, or moving from another CMS, we start with an audit of what you have, then agree a plan that keeps your content, URLs and editors intact.",
             "Request a migration review",
             "Fixed-scope audit first. Delivery plan and estimate second."),
        cards("Find your path", "Which kind of migration is it?", "The right approach depends on where you are starting.",
              [card("Drupal 10 to 11", "Usually an upgrade, not a rebuild: update contrib and custom code, move PHP and Composer as needed, and test. Drupal 10 reaches end of life on 9 December 2026.", "evolve", href="/drupal-10-end-of-life", cta="Drupal 10 end of life guide"),
               card("Drupal 7 to 11", "A rebuild with a migration of content and configuration. Drupal 7 community support ended on 5 January 2025, so every month on it adds risk.", "architect"),
               card("Drupal 8 or 9 to 11", "Often a staged upgrade through supported versions. We map the path and the contrib that has to change.", "deploy"),
               card("Another CMS to Drupal", "WordPress, Sitecore, AEM or custom platforms: content mapping, redirects and editor training.", "integrate")],
              columns="2"),
        cards("What a migration really involves", "More than moving a database", "A migration is a set of decisions about content, design, integrations and risk.",
              [card("Audit and inventory", "Content types, volumes, custom code, contrib readiness, integrations and hosting."),
               card("Content and URL mapping", "Redirects, metadata and structured data carried over so organic traffic is protected."),
               card("Custom code strategy", "What to keep, rewrite or replace with core or contrib."),
               card("Editor experience", "A content model and authoring tools your editors will prefer to the old ones."),
               card("Testing and rollout", "Automated checks, content freeze planning and a rollback plan."),
               card("Handover and support", "Documentation, training and optional ongoing maintenance.")],
              variant="numbered"),
        cards("How we work", "A phased path with decision points", PROCESS_NOTE,
              [card("1. Readiness review", "A written assessment of your current platform and the options, with risks and an indicative range.", "discover"),
               card("2. Plan", "Scope, sequence, team, timeline and the assumptions behind them.", "define"),
               card("3. Migrate", "Iterative migration with content checks at each stage.", "build"),
               card("4. Launch and stabilise", "Cut-over, monitoring and a post-launch support window.", "launch")],
              variant="icon", columns="4"),
        why_block("Stay, upgrade, rebuild or extend support?", [
            "Not every site needs a rebuild. We compare the four routes honestly: stay and accept the risk, upgrade, rebuild, or buy paid extended support where it exists. For Drupal 7, paid extended security support is offered by a small number of vendors listed by the Drupal Association. It buys time but does not remove the migration.",
            "We recommend what fits your risk, budget and roadmap, including when the answer is a smaller piece of work than you expected."]),
        faq("Drupal migration questions", [
            ("Can I upgrade from Drupal 7 directly to Drupal 11?", "Not as an in-place upgrade. Drupal 7 to 11 is a rebuild on a new codebase with content and configuration migrated using the Migrate API. Themes cannot be reused as they are, because Twig replaced PHPTemplate."),
            ("How long does a Drupal migration take?", "A Drupal 10 to 11 upgrade of a well-maintained site can be short. A Drupal 7 rebuild typically takes months. We give a written range after the readiness review, with the assumptions stated."),
            ("How much does it cost?", "Cost is driven by content volume, custom code, integrations, design change and testing. Published figures online vary widely and are marketing estimates, so we prefer to scope your site and give you a range based on it."),
            ("Will we keep our SEO rankings and URLs?", "That is a design goal of every migration plan: URL mapping, 301 redirects, metadata and structured data are carried over and checked before launch. No one can guarantee rankings, but we reduce the avoidable losses."),
            ("What happens to our custom modules?", "We review each one. Some are replaced by core or maintained contrib, some are updated, and some are rewritten. The review shows the true effort before you commit."),
            ("Can you migrate from WordPress or another CMS?", "Yes. We map content types and fields, migrate content and media, set up redirects and train editors on the new workflow."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Drupal 10 end of life", "What to do before and after 9 December 2026.", href="/drupal-10-end-of-life", cta="Read the guide"),
               card("Drupal support and maintenance", "Keep the new platform secure and current.", href="/drupal-support-maintenance", cta="View service"),
               card("Drupal 7 to 11: migrate or rebuild?", "A practical guide from our blog.", href="/posts/drupal-7-to-11-migrate-or-rebuild", cta="Read the article")],
              variant="link-row", columns="1"),
        form("Start with a review", "Tell us about your current site.", "Share your Drupal version, rough size and any deadline. We will reply with the questions we would ask first."),
    ])

# ---------------------------------------------------------------- Drupal 10 EOL
PAGES["drupal-10-end-of-life"] = dict(
    title="Drupal 10 End of Life: Your Upgrade Plan",
    seo_title="Drupal 10 End of Life (9 December 2026): What To Do Next",
    seo_desc="Drupal 10 reaches end of life on 9 December 2026. See what it means, your options, and book a Drupal 10 to 11 readiness review with The Higglers.",
    layout=[
        hero("Drupal 10 end of life",
             "Drupal 10 reaches end of life on 9 December 2026.",
             "After that date it no longer receives security fixes from the Drupal Security Team. Here is what it means for your site and a calm plan for what to do next.",
             "Book a readiness review",
             "Source: the official drupal.org core release schedule. Dates checked 6 December 2026."),
        cards("What changes", "What end of life means in practice", None,
              [card("No more core security fixes", "New vulnerabilities in Drupal 10 core will not get official patches.", "security"),
               card("Your host may act", "Some platforms, including Acquia, end Drupal 10 support on 9 December 2026. Check your host's policy.", "cloud"),
               card("Compliance questions", "Security reviews and procurement often require supported software.", "test"),
               card("Contrib follows core", "Module maintainers gradually stop supporting Drupal 10.", "integrate")],
              columns="2"),
        cards("Pick your target", "Which Drupal 11 release?", "Drupal 11 is supported until early December 2028.",
              [card("Aim for 11.4 or later", "11.3 security support also ends the week of 7 December 2026. Drupal 11.4 is supported to 21 April 2027, with later minors continuing from there.", "deploy"),
               card("Check PHP and Composer", "Drupal 11 raises the PHP requirement. We check your hosting and Composer setup first.", "cloud"),
               card("Audit contrib and custom code", "Upgrade Status, Rector and a contrib readiness check show what blocks you.", "test")],
              columns="3"),
        cards("Your options", "Four routes, honest trade-offs", None,
              [card("Upgrade to Drupal 11", "Best for maintained sites with modest custom code. Often the shortest path.", bg="accent"),
               card("Rebuild or re-platform", "Worth considering if the design, content model or architecture is also due for change."),
               card("Buy time", "A short delay may be possible with the right controls in place, but we are not aware of a named paid extended-support vendor for Drupal 10. Verify directly before relying on it."),
               card("Stay as is", "Possible for low-risk internal sites with other controls in place. Document the decision and revisit it.")],
              variant="numbered", columns="2"),
        cards("What we do", "A Drupal 10 to 11 readiness review", "A written assessment you can use with or without us.",
              [card("Inventory", "Core, contrib, custom code, PHP version, hosting and integrations."),
               card("Risk and effort", "What blocks the upgrade, and what it will take to unblock it."),
               card("Recommendation", "Upgrade, rebuild or wait, with the reasoning and an indicative range."),
               card("Plan", "A sequenced path with owners and dates, ready for budgeting.")],
              variant="highlight", columns="2"),
        faq("Drupal 10 end of life questions", [
            ("When does Drupal 10 end of life?", "On 9 December 2026, according to the drupal.org core release schedule. Drupal 10.6.x is the final minor release."),
            ("What happens if I stay on Drupal 10?", "Your site keeps running, but new core vulnerabilities will not receive official fixes. Over time, contrib modules and hosts also move on."),
            ("Can I upgrade straight from Drupal 10 to Drupal 12?", "Drupal upgrades go through supported minor releases, so we recommend moving to a current Drupal 11 release and then planning Drupal 12 against the official upgrade documentation. Check the drupal.org schedule for the exact Drupal 12 date."),
            ("How long does a 10 to 11 upgrade take?", "For a well-maintained site it can be fast. Heavy custom code or unmaintained contrib extends it. The readiness review gives you a written estimate."),
            ("Will my custom modules and contrib work on Drupal 11?", "Many will with small changes, some need updates, and a few have no Drupal 11 release. The audit lists them with the effort for each."),
            ("Do you offer this on weekends or short notice?", "Contact us with your deadline and we will confirm what is possible. We do not promise what we cannot deliver."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Read: Drupal 10 end of life, what to do", "Our full guide with commands and dates.", href="/posts/drupal-10-end-of-life-what-to-do", cta="Read the article"),
               card("Read: Drupal 10 to 11 upgrade checklist", "Commands and fixes, step by step.", href="/posts/drupal-10-to-11-upgrade-checklist", cta="Read the checklist"),
               card("Drupal migration services", "Plan and deliver the move.", href="/drupal-migration", cta="View service")],
              variant="link-row", columns="1"),
        form("Book a readiness review", "Tell us about your Drupal 10 site.", "Share your hosting, roughly how many custom modules you have and any deadline."),
    ])

# ---------------------------------------------------------------- Support
PAGES["drupal-support-maintenance"] = dict(
    title="Drupal Support and Maintenance",
    seo_title="Drupal Support and Maintenance Services | Security & Updates",
    seo_desc="Drupal support and maintenance by senior engineers: security updates, monitoring, performance and a team on call. Take over from any agency. The Higglers.",
    layout=[
        hero("Drupal support and maintenance",
             "Keep your Drupal site secure, fast and current.",
             "Security updates, monitoring, fixes and small improvements, handled by engineers who know Drupal. We can also take over a site built by another team.",
             "Talk about support",
             "Support plans scoped to your risk, hosting and release rhythm."),
        cards("What is included", "Maintenance is more than updates", None,
              [card("Security updates", "Core and contrib security releases reviewed, tested and deployed.", "security"),
               card("Monitoring and backups", "Uptime, error and performance monitoring, with restore tests.", "test"),
               card("Bug fixes and small changes", "A steady queue of fixes and improvements, prioritised with you.", "support"),
               card("Upgrades and roadmap", "Minor upgrades, deprecation clean-up and planning for the next major version.", "evolve"),
               card("Performance and accessibility", "Caching, Core Web Vitals and accessibility issues tracked and reduced.", "cloud"),
               card("Hosting and DevOps", "Acquia, Pantheon, Platform.sh, cloud or self-hosted, we work with your setup.", "deploy")],
              columns="3"),
        cards("Taking over a site", "Switching from another agency?", PROCESS_NOTE,
              [card("1. Review", "We check code, hosting, backups and documentation.", "discover"),
               card("2. Stabilise", "Fix urgent risks first: updates, access and backups.", "security"),
               card("3. Document", "Runbooks, environments and release process written down.", "define"),
               card("4. Run", "A steady support rhythm with clear reporting.", "support")],
              variant="icon", columns="4"),
        why_block("Plans that fit", [
            "Support needs differ. A busy public platform needs fast response and on-call cover. An internal site may only need monthly updates. We scope response times, hours and reporting to your risk, then confirm them in a written agreement.",
            "Because we also build and migrate Drupal platforms, support is not a separate team learning your code from scratch."]),
        faq("Drupal support questions", [
            ("What does Drupal support include?", "Security updates, monitoring, bug fixes and small changes, and planning for upgrades. The exact scope is written into your plan."),
            ("How much does Drupal maintenance cost per month?", "It depends on site size, hosting, response times and hours. Public pricing online varies widely, so we scope your site and give a written monthly figure with assumptions."),
            ("How fast do you apply security updates?", "Response targets depend on your plan. For critical advisories, we assess and communicate quickly, then test before deploying."),
            ("Can you take over a site built by another agency?", "Yes. We start with a review and stabilise urgent risks before settling into regular support."),
            ("Do you support Acquia, Pantheon and self-hosted sites?", "Yes. We work with managed Drupal hosts, cloud platforms and self-hosted environments."),
            ("What about end of life versions?", "If you are on Drupal 7 or 10, support can include a migration plan so the maintenance work leads somewhere."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Drupal migration and upgrades", "Plan the move to Drupal 11.", href="/drupal-migration", cta="View service"),
               card("Cloud and DevOps consulting", "Pipelines, hosting and reliability.", href="/cloud-devops-consulting", cta="View service")],
              variant="link-row", columns="1"),
        form("Talk about support", "Tell us about your site.", "Share your Drupal version, hosting and what you need covered."),
    ])

# ---------------------------------------------------------------- Headless
PAGES["headless-cms-development"] = dict(
    title="Headless CMS Development",
    seo_title="Headless CMS Development Services | Drupal, Payload & More",
    seo_desc="Headless and decoupled CMS development: architecture, API design, front ends and migration. Drupal, Payload CMS and more, chosen for your needs. The Higglers.",
    layout=[
        hero("Headless CMS development",
             "Headless when it helps. Not because it is fashionable.",
             "We design headless and decoupled content platforms: the CMS, the APIs and the front ends. We also tell you when a traditional CMS is the better answer.",
             "Discuss your architecture",
             "Drupal, Payload CMS and other open-source options, chosen against your requirements."),
        cards("When it fits", "Good reasons to go headless", None,
              [card("Many channels, one content source", "Web, apps, kiosks and partner feeds served from one structured repository.", "integrate"),
               card("A custom front-end experience", "Teams that need a React or Next.js front end with full control.", "develop"),
               card("Performance and scale", "Static and edge delivery with content from a managed back end.", "cloud"),
               card("Modernising a legacy CMS", "Move gradually, section by section, instead of a big-bang replacement.", "evolve")],
              columns="2"),
        cards("When it does not", "When we will advise against it", "Honest advice is part of the service.",
              [card("Small editorial sites", "A traditional CMS is simpler, cheaper and easier for editors."),
               card("Heavy on-page editing needs", "Preview and layout tools take more work on headless builds."),
               card("Small teams without front-end capacity", "You will need both back-end and front-end skills to run it.")],
              variant="text", columns="3"),
        cards("What we deliver", "End to end", None,
              [card("Content modelling", "Structured content designed for reuse across channels."),
               card("CMS selection and set-up", "Drupal, Payload or another option, compared against your requirements."),
               card("API design", "REST, JSON:API or GraphQL with caching and security in mind."),
               card("Front-end build", "Next.js and similar frameworks, built for accessibility and SEO."),
               card("Editor experience", "Preview, workflows and training so editors stay productive."),
               card("Migration", "Content moved with redirects and metadata preserved.")],
              variant="numbered"),
        faq("Headless CMS questions", [
            ("What is a headless CMS?", "A CMS that manages content and exposes it through APIs, leaving the front end to a separate application."),
            ("Headless, decoupled or traditional?", "Traditional systems render pages themselves. Headless sends content only through APIs. Decoupled keeps a CMS front end and also publishes to other channels. The right choice depends on your channels and team."),
            ("Does headless hurt SEO?", "It does not have to. Server-side or static rendering, clean URLs, metadata and structured data matter more than the architecture."),
            ("Which headless CMS is best?", "There is no single best. Drupal suits complex, multi-role platforms. Payload suits developer-led, TypeScript and Next.js projects. We compare options against your needs."),
            ("Is headless more expensive?", "It often costs more up front because you build and run two layers. The benefit shows when you serve multiple channels or need custom experiences."),
            ("When should I not go headless?", "When a traditional CMS meets your needs with less cost and complexity, which is common for smaller editorial sites."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Payload CMS development", "Developer-first, TypeScript-native CMS.", href="/payload-cms-development", cta="View service"),
               card("Read: When does a headless CMS make sense?", "Our guide.", href="/posts/when-does-a-headless-cms-make-sense", cta="Read the article"),
               card("Read: Drupal CMS vs Payload CMS", "Choosing the right foundation.", href="/posts/drupal-cms-vs-payload-cms-choosing-the-right-foundation", cta="Read the article")],
              variant="link-row", columns="1"),
        form("Discuss your architecture", "Tell us what you are building.", "Describe your channels, team and timeline, and we will reply with a view on the right approach."),
    ])

# ---------------------------------------------------------------- Payload
PAGES["payload-cms-development"] = dict(
    title="Payload CMS Development",
    seo_title="Payload CMS Development Services | Next.js & TypeScript",
    seo_desc="Payload CMS development for Next.js and TypeScript teams: build, migrate from Drupal or WordPress, and integrate. Open source, no lock-in. The Higglers.",
    layout=[
        hero("Payload CMS development",
             "A developer-first CMS, built into your Next.js stack.",
             "Payload is an open-source, TypeScript-native headless CMS. We build with it, migrate to it, and tell you honestly when Drupal or another platform fits better.",
             "Talk about Payload",
             "We build with Payload and Drupal, so our advice is not tied to one platform."),
        cards("Where Payload fits", "Good matches for Payload", None,
              [card("Next.js and TypeScript products", "Admin, API and front end in one codebase your developers already understand.", "develop"),
               card("Custom content applications", "Collections, access control and hooks written as code and kept in version control.", "architect"),
               card("Marketing sites with developer control", "Fast, flexible sites with editors working in a clean admin.", "launch"),
               card("Moving off a legacy CMS", "Leaving Drupal or WordPress for a lighter stack, when it genuinely suits.", "evolve")],
              columns="2"),
        cards("What we do", "Payload services", None,
              [card("New builds", "Collections, access control, rich text, media and previews."),
               card("Migrations to Payload", "Content mapping, scripted imports, redirects and metadata."),
               card("Integrations", "Search, email, payments, identity and external APIs."),
               card("Hosting and DevOps", "Deployment, CI/CD and monitoring on your cloud."),
               card("Rescue and review", "Architecture and code review for existing Payload projects.")],
              variant="numbered"),
        why_block("Payload or Drupal?", [
            "Payload suits developer-led teams on Next.js who want content modelling as code. Drupal suits complex, multi-role platforms with granular permissions, workflows and a large ecosystem. We work with both and compare them against your needs.",
            "For a detailed comparison, read our article on Drupal CMS vs Payload CMS."]),
        faq("Payload CMS questions", [
            ("What is Payload CMS?", "An open-source headless CMS and application framework written in TypeScript, commonly used with Next.js."),
            ("How does Payload compare with Strapi or Drupal?", "Payload is code-first and TypeScript-native. Strapi is more admin-configured. Drupal is a mature, full-featured platform with a large ecosystem. The right choice depends on your team and requirements."),
            ("Is Payload CMS free?", "Payload is open source. Hosting, development and any paid services you add have their own costs. Check the current Payload licence terms before deciding."),
            ("Is Payload suitable for enterprise?", "It can be, depending on your requirements for governance, workflow and support. We assess that in discovery."),
            ("Can you migrate us from Drupal or WordPress to Payload?", "Yes. We map your content model, script the migration, preserve URLs and metadata, and plan editor training."),
            ("Which databases does Payload support?", "Payload supports several databases through adapters. Check the current Payload documentation, and we will confirm the right fit for your project."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Headless CMS development", "Architecture and front ends.", href="/headless-cms-development", cta="View service"),
               card("Read: Drupal CMS vs Payload CMS", "Choosing the right foundation.", href="/posts/drupal-cms-vs-payload-cms-choosing-the-right-foundation", cta="Read the article")],
              variant="link-row", columns="1"),
        form("Talk about Payload", "Tell us about your project.", "Share your stack, team and timeline."),
    ])

# ---------------------------------------------------------------- AI
PAGES["ai-agents-automation"] = dict(
    title="AI Agents and Automation",
    seo_title="AI Agent Development & Automation Services | Drupal AI, RAG",
    seo_desc="AI agents, RAG and automation built around real workflows: content operations, search, support and Drupal AI. Governed, measurable, no hype. The Higglers.",
    layout=[
        hero("AI agents and automation",
             "AI that does a defined job, with a human in the loop.",
             "We build scoped, governed AI workflows: content operations, retrieval over your own knowledge, and agents connected to your systems. Each starts with a measurable outcome.",
             "Scope an AI pilot",
             "Practical AI for content, discoverability and operations."),
        cards("Where it helps", "Workflows we automate", None,
              [card("Content operations", "Drafting support, tagging, summaries, translation checks and metadata, with editor review.", "design"),
               card("Search and answers over your content", "Retrieval-augmented generation (RAG) so answers cite your own documents.", "data"),
               card("Agents connected to your systems", "Agents that read and act through your APIs with permissions and logging.", "integrate"),
               card("Discoverability for AI search", "Structured content and markup so answer engines can understand and cite you.", "discover"),
               card("Drupal AI", "Using the Drupal AI ecosystem inside editorial workflows.", "build"),
               card("Internal automation", "Repetitive reporting, reformatting and data work turned into reliable workflows.", "evolve")],
              columns="3"),
        cards("How we keep it safe", "Guardrails by design", "Many agent projects stall on cost, unclear value or weak controls, so we address those first.",
              [card("A clear job", "One workflow, one owner, one measure of success.", "define"),
               card("Human review", "Approval steps where accuracy matters.", "uat"),
               card("Access control", "Least-privilege access and an audit trail.", "security"),
               card("Evaluation", "Test sets and review of outputs before and after launch.", "test")],
              variant="icon", columns="4"),
        why_block("Start small, measure, then scale", [
            "We run AI work as short pilots: define the workflow, build it, measure it against a baseline, then decide whether to extend it. If the numbers do not justify it, we say so.",
            "Gartner has predicted that over 40% of agentic AI projects will be cancelled by the end of 2027 because of cost, unclear value or inadequate risk controls. Scoping and governance are how you avoid being one of them."]),
        faq("AI agent questions", [
            ("What is the difference between an AI agent and a chatbot?", "A chatbot answers questions. An agent can also take actions through connected tools, which is why it needs permissions, limits and logging."),
            ("How much does an AI agent cost?", "It depends on the workflow, integrations and review needs. We scope a pilot first and give a written estimate with assumptions."),
            ("What is RAG and do I need it?", "Retrieval-augmented generation looks up relevant passages from your own content before the model answers. It suits knowledge-heavy use cases where answers must trace back to sources."),
            ("How do you keep outputs accurate and safe?", "Narrow scope, human review for important steps, access controls, logging and evaluation against test cases."),
            ("Can AI work inside Drupal?", "Yes. The Drupal AI ecosystem supports editorial and search use cases. We assess what fits your content and governance needs."),
            ("How do you measure ROI?", "We agree a baseline before building, such as time per task or response quality, and measure against it after launch."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Drupal development", "AI inside Drupal editorial workflows.", href="/drupal-development", cta="View service"),
               card("Cloud and DevOps consulting", "Reliable infrastructure for AI workloads.", href="/cloud-devops-consulting", cta="View service")],
              variant="link-row", columns="1"),
        form("Scope an AI pilot", "Tell us about the workflow.", "Describe the task, the systems involved and how you measure it today."),
    ])

# ---------------------------------------------------------------- DevOps
PAGES["cloud-devops-consulting"] = dict(
    title="Cloud and DevOps Consulting",
    seo_title="DevOps & Cloud Consulting Services | CI/CD, Kubernetes, Drupal Hosting",
    seo_desc="DevOps and cloud consulting: CI/CD, Kubernetes, infrastructure as code, hosting and migration for Drupal and modern applications. The Higglers.",
    layout=[
        hero("Cloud and DevOps",
             "Reliable delivery pipelines and infrastructure you can understand.",
             "We design CI/CD, containers, infrastructure as code and hosting for Drupal platforms and modern applications, with monitoring and rollback built in.",
             "Talk to a DevOps engineer",
             "Cloud, containers and automation for teams that want fewer manual releases."),
        cards("What we do", "DevOps services", None,
              [card("CI/CD pipelines", "Automated build, test and deploy with approvals where you need them.", "deploy"),
               card("Containers and Kubernetes", "Docker, Kubernetes and managed container platforms.", "cloud"),
               card("Infrastructure as code", "Terraform and similar tools so environments are reproducible.", "architect"),
               card("Drupal hosting and performance", "Hosting design, caching and scaling for Drupal sites.", "build"),
               card("Cloud migration", "Move workloads in stages with dependency mapping first.", "evolve"),
               card("Monitoring and security", "Observability, backups, patching and access control.", "security")],
              columns="3"),
        cards("How we work", "From audit to automation", PROCESS_NOTE,
              [card("1. Assess", "Current infrastructure, release process, costs and risks.", "discover"),
               card("2. Design", "A target architecture and migration path.", "define"),
               card("3. Automate", "Pipelines, environments and monitoring.", "build"),
               card("4. Operate", "Handover or ongoing support.", "support")],
              variant="icon", columns="4"),
        why_block("Dependencies first", [
            "In the Flexera 2026 State of the Cloud report, understanding application dependencies was the most-cited obstacle to cloud migration. We map dependencies before moving anything, so the plan reflects how your systems really connect."]),
        faq("DevOps questions", [
            ("What does a DevOps consultant do?", "Designs and automates how software is built, tested, deployed and monitored, and improves reliability and release speed."),
            ("How much does DevOps consulting cost?", "It depends on scope. We scope an assessment first and give a written estimate with assumptions."),
            ("Which hosting is best for Drupal?", "It depends on traffic, compliance and your team. Managed Drupal hosts, cloud platforms and self-hosted all work. We compare them for your case."),
            ("How do you set up CI/CD for Drupal?", "Composer-based builds, automated tests and static analysis, environment promotion and rollback, with configuration managed in code."),
            ("What are the risks of cloud migration?", "Hidden dependencies, downtime and cost surprises. Dependency mapping, staged moves and rollback plans reduce them."),
            ("Do you offer managed hosting or only consulting?", "We focus on consulting, build and support. Tell us what you need and we will say what we can cover."),
        ]),
        cards("Related", "Keep exploring", None,
              [card("Drupal support and maintenance", "Keep the platform healthy.", href="/drupal-support-maintenance", cta="View service"),
               card("AI agents and automation", "Automation beyond the pipeline.", href="/ai-agents-automation", cta="View service")],
              variant="link-row", columns="1"),
        form("Talk to a DevOps engineer", "Tell us about your setup.", "Share your hosting, release process and what hurts today."),
    ])

# ---------------------------------------------------------------- Services hub (draft revision)
HUB = [
    ("drupal-development", "Drupal development", "Enterprise Drupal 11 builds, custom modules and integrations.", "build"),
    ("drupal-migration", "Drupal migration and upgrades", "Drupal 7, 9 or 10 to Drupal 11, and other CMS to Drupal.", "evolve"),
    ("drupal-10-end-of-life", "Drupal 10 end of life", "9 December 2026: your options and a readiness review.", "security"),
    ("drupal-support-maintenance", "Drupal support and maintenance", "Security updates, monitoring and a team on call.", "support"),
    ("headless-cms-development", "Headless CMS development", "Architecture, APIs and front ends, when headless fits.", "integrate"),
    ("payload-cms-development", "Payload CMS development", "Developer-first, TypeScript-native CMS on Next.js.", "develop"),
    ("ai-agents-automation", "AI agents and automation", "Scoped, governed AI workflows with human review.", "data"),
    ("cloud-devops-consulting", "Cloud and DevOps consulting", "CI/CD, containers, hosting and reliability.", "cloud"),
]
HUB_LAYOUT = [
    cards("Services", "What we do",
          "Open-source engineering for organisations that want platforms they can own and run.",
          [card(t, d, ic, href=f"/{s}", cta="Learn more") for s, t, d, ic in HUB], variant="icon", columns="3"),
    cards("Not sure where to start?", "Start with a conversation", None,
          [card("Tell us what you are working on", "A short note is enough. A senior engineer will reply with questions or next steps.", href=CONTACT, cta="Get in touch", bg="accent")],
          variant="highlight", columns="1"),
]
PAGES["__services_hub__"] = dict(title="Services", seo_title="Drupal, Headless CMS, AI and DevOps Services | The Higglers",
    seo_desc="Drupal development, migration and support, headless and Payload CMS, AI agents and cloud DevOps from The Higglers, a global open-source engineering consultancy.",
    layout=HUB_LAYOUT)

for slug, p in PAGES.items():
    json.dump({"title": p["title"], "layout": p["layout"], "show_title": False}, open(f"{OUT}/{slug}.json", "w"), ensure_ascii=False, indent=1)
    json.dump({"title": p["seo_title"], "description": p["seo_desc"]}, open(f"{OUT}/{slug}.seo.json", "w"))
print(sorted(PAGES))
