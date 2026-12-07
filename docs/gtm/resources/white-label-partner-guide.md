# The white-label Drupal partner guide

How to evaluate, contract, onboard and, if needed, leave a white-label Drupal partner without putting your clients or your margin at risk. Use it to assess any partner, including us.

Resource ID: `white-label-partner-guide`. Prepared by The Higglers Company, 7 December 2026. This guide is practical guidance, not legal advice. Have your own lawyer review any agreement before you sign it.

## Key takeaways

- Decide what you are buying first: extra hands in your sprints, a delivered project, or someone to run support. Each needs different terms.
- Ask for evidence you can check yourself: public drupal.org contributions, code samples, a reviewer you can talk to.
- Sign the NDA before you share client names or repositories, and put non-solicitation and IP assignment in the main agreement.
- Run a paid pilot task from your real backlog before any long commitment.
- Plan the exit on day one: access removal, handover documents and notice periods.

## 1. Decide what you need

- [ ] **Which model fits this work?**
  - *Dedicated developers*: engineers in your sprints, managed by your leads. Best for a steady flow of work.
  - *Fixed-scope delivery*: the partner owns delivery of a defined outcome. Best for a clear build, upgrade or feature set.
  - *Support on your behalf*: security updates, monitoring and small changes on live sites. Best for recurring client contracts.
- [ ] **Which skills are missing?** For example site building, custom modules, theming from designs, migrations, upgrades, performance, DevOps or accessibility.
- [ ] **Who stays in charge?** Write down who owns scope, client communication, code review and release decisions.
- [ ] **What does your client contract require?** Check for subcontracting clauses, data location rules, security vetting, accessibility standards and any restrictions on AI tools.
- [ ] **What margin do you need?** Work out the partner rate you can afford before you ask for prices.

## 2. Questions to ask before you shortlist

### Drupal depth

- [ ] Which Drupal versions have you worked on in the last 12 months? Who on the team did that work?
- [ ] Can we see public contributions on drupal.org: maintained projects, issue credits, patches or merge requests? Ask for profile links and check them yourself.
- [ ] How do you decide between core, contributed modules and custom code?
- [ ] How do you handle security advisories, and how fast do you apply critical ones?
- [ ] Walk us through a Drupal 10 to 11 upgrade (or a Drupal 7 rebuild). What tools do you use, and what usually goes wrong?

### Team and continuity

- [ ] Who exactly will work on our account? Can we interview them?
- [ ] Who is our single point of contact, and how senior are they?
- [ ] What happens if a developer leaves or is not a fit? How long does a replacement take, and is there a handover period?
- [ ] Do engineers work on other clients' projects at the same time? (Fine for fixed-scope work; for dedicated capacity, agree it in writing.)

### Ways of working

- [ ] Will you work in our tools (tracker, repository, chat) and follow our branching and review rules?
- [ ] What are your working hours and time zone? Which hours overlap with ours on a normal day?
- [ ] How do you report progress? Ask for a sample status update.
- [ ] How do you estimate, and what happens when an estimate turns out wrong?

### Confidentiality and conduct

- [ ] Will you sign our NDA before we share client details?
- [ ] Do you ever contact agency clients directly? Under what circumstances?
- [ ] Will you put your name or logo anywhere in the deliverables, code comments, commit messages or documentation?
- [ ] Do you list agency partners or their clients in your marketing?

### Security and AI

- [ ] How do you manage access and credentials? (Look for: individual accounts, least privilege, credentials in your password manager, nothing in the repository.)
- [ ] Do you copy production databases? If so, how are they sanitised and stored?
- [ ] Do engineers use AI coding tools? What is never put into them? Who reviews AI-assisted code?
- [ ] What happens to our access and data when the engagement ends?

### Commercials

- [ ] How are rates structured: per engineer per month, fixed price per scope, retainer per site?
- [ ] What is included in a rate (project management, QA, code review) and what costs extra?
- [ ] What are the minimum commitment and notice periods for scaling up and down?
- [ ] How do invoices show what was delivered? Can they map to tickets?
- [ ] Is there a warranty period for defects in delivered work?

## 3. Red flags

- No named engineers until after you sign.
- Claims of partner tiers or certifications you cannot verify on the issuer's own site.
- Unwillingness to sign your NDA or to include non-solicitation.
- Code delivered by email or zip file instead of into your repository.
- Estimates without assumptions, or "unlimited revisions" type promises.
- No answer about AI-tool use, production data or access removal.
- Pressure to commit to months of capacity before any trial.

## 4. Contracts: NDA, IP and non-solicitation checklist

### NDA

- [ ] Signed before client names, requirements, credentials or repositories are shared.
- [ ] Mutual or one-way, as you prefer; covers employees and any subcontractors of the partner.
- [ ] Defines confidential information to include client identities, code, data, designs and commercial terms.
- [ ] States how long confidentiality lasts after the engagement ends.

### Main agreement (master services agreement plus a statement of work per engagement)

- [ ] **IP assignment**: work product and intellectual property assigned to your agency (or directly to your client) on payment. Pre-existing tools and open-source licences listed and excluded.
- [ ] **Open source**: Drupal and contributed modules are GPL-licensed; the agreement should not pretend otherwise. Custom code licensing follows your client contract.
- [ ] **Non-solicitation of clients**: the partner does not approach or accept work directly from your clients during the engagement and for an agreed period after it.
- [ ] **Non-solicitation of staff**: mutual, if you want it.
- [ ] **White-label conduct**: no partner branding in deliverables; client contact only at your request; disclosure only where your client contract requires it.
- [ ] **Data protection**: what personal data the partner may access, where it is processed, and a data processing agreement if your client contract or law requires one.
- [ ] **Security obligations**: access controls, credential handling, incident notification time, return or deletion of data at the end.
- [ ] **Quality and acceptance**: definition of done, acceptance process and warranty period for defects.
- [ ] **Replacement**: how quickly a developer is replaced and who pays for the handover period.
- [ ] **Scaling and notice**: notice periods for adding or releasing engineers; minimum terms.
- [ ] **Rates, invoicing and payment terms**: currency, taxes, invoice detail, rate review dates.
- [ ] **Liability and insurance**: caps and cover proportionate to your client exposure.
- [ ] **Termination and exit**: notice, handover deliverables and access removal.

## 5. Onboarding

- [ ] **Kick-off call**: introduce your delivery process, standards, release rules and client context.
- [ ] **Accounts**: create individual accounts in your tracker, repository, chat and hosting, with the least access needed. Log what was granted.
- [ ] **Local environment**: the partner builds the site from your repository and a sanitised database. Note anything that only exists on a server.
- [ ] **Standards pack**: share your coding standards, branching model, definition of done, accessibility target and documentation templates.
- [ ] **Communication plan**: overlap hours, standing meetings, response times for chat and email, and escalation contacts on both sides.
- [ ] **Pilot task** (see below).

## 6. Run a pilot task that tells you something

- [ ] Choose a **real task from your backlog**: big enough to show judgement (a custom module change, a component, an integration), small enough to finish in one or two weeks.
- [ ] Pay for it. A paid pilot gets the same attention as real work.
- [ ] Write the acceptance criteria before work starts.
- [ ] Assess more than the result:
  - Did they ask good questions early?
  - Is the code readable, tested and to Drupal coding standards?
  - Was configuration exported to code?
  - Were estimates and status updates accurate?
  - How did they respond to review comments?
- [ ] Hold a short retrospective with the partner, then decide.

## 7. Communication model

- [ ] **One accountable lead on each side.** Your project lead and their senior engineer.
- [ ] **Overlap window** agreed in writing, with time zones stated (for example: 14:30 to 18:00 IST is 09:00 to 12:30 GMT).
- [ ] **Daily written update** in your channel: done, next, blocked.
- [ ] **Weekly review** of progress, risks and estimates.
- [ ] **Client-ready reporting**: status written so you can forward it without editing.
- [ ] **Escalation path**: who to contact if the lead is unavailable, and expected response times.
- [ ] **Decisions in writing**: every scope or approach change recorded in the ticket.

## 8. Quality gates to put in writing

- [ ] Every change reviewed by a second engineer before it reaches your review.
- [ ] PHP_CodeSniffer with the Drupal and DrupalPractice standards, and PHPStan, passing in CI.
- [ ] Automated tests for custom logic (PHPUnit) and key user journeys (browser tests), scope agreed per project.
- [ ] Configuration exported and deployed through Git; nothing changed by hand on production.
- [ ] Core and maintained contributed modules preferred, with the reason recorded when custom code is written.
- [ ] Modules without security advisory coverage flagged before they are added.
- [ ] Accessibility checks (automated plus a keyboard pass) on changed components, against your agreed WCAG level.
- [ ] Cache metadata reviewed on new features; no performance regressions on key pages.
- [ ] Release notes and documentation for every delivery, unbranded.

## 9. Support on your behalf

If the partner runs support for your client sites, also agree:

- [ ] Who monitors drupal.org security advisories, and the response time for critical and highly critical releases.
- [ ] The update routine: core and contrib updates through staging, tested before production.
- [ ] Monitoring, backups and restore testing: who checks, how often, and where the evidence lives.
- [ ] Ticket routing: clients contact your agency; you pass tickets to the partner in your tracker.
- [ ] A monthly report in your template.

## 10. Offboarding and handover

- [ ] Notice period honoured, with a handover plan for in-flight work.
- [ ] All code merged to your repository, with no unpushed branches.
- [ ] Documentation updated: runbook, architecture notes, known issues.
- [ ] All partner accounts removed from your tracker, repository, chat, hosting, DNS and monitoring. Shared secrets rotated.
- [ ] Copies of client data returned or deleted, confirmed in writing.
- [ ] A final call to capture lessons on both sides.

## About The Higglers Company

We are an open-source engineering company based in India, working with clients globally. Drupal is the core of our practice, and our founder maintains projects on drupal.org. We deliver Drupal builds, upgrades and support for agencies under their brand. To talk about a pilot task, visit https://thehigglers.com/services/cms/drupal/white-label.
