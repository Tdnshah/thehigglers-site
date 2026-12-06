# DevOps and cloud engineering: page brief

Slug: `devops-cloud-engineering` · Content: `devops-cloud-engineering.json` · Lead magnet: `../resources/devops-readiness-checklist.md` · Prepared 6 December 2026.

## Audience

- **CTOs and engineering heads**: want predictable releases, explainable cloud spend and less key-person risk. Buy outcomes and evidence, not tools.
- **Platform engineers and DevOps leads**: want a capable pair of hands that respects existing conventions, pairs rather than replaces, and leaves clean IaC.
- **Architects**: want sound trade-offs (Kubernetes or not, multi-cloud or not, Terraform or OpenTofu) argued with reasons.

Typical buyer: a product or SaaS company, or an in-house digital team, running on AWS (or another major cloud) with 5 to 100 engineers and no mature platform function.

## Problems the page is built around

1. Unreliable deployments that need babysitting.
2. Manual releases and change windows.
3. Infrastructure that doesn't scale with demand.
4. Cloud spend nobody can explain.
5. Poor observability (customers report incidents first).
6. Reliability that rests on heroics (recurring incidents, exhausting on-call).
7. Security and compliance gaps (long-lived keys, broad IAM, no SBOM or provenance).
8. Engineers buried in infrastructure (no golden paths or self-service).

## Differentiation

- **Assessment-led**: fixed-scope assessment with scored findings before any build. Most competitor pages lead with a tool list or "24/7 managed" promise.
- **No lock-in to us**: everything in the client's repositories and accounts; open tooling (OpenTofu, OpenTelemetry, Argo CD, Flux) where it fits; trade-offs of managed services named.
- **Honest technical positions**: "you may not need Kubernetes", "multi-cloud is rarely worth it for its own sake", Terraform/OpenTofu licence explained neutrally.
- **Evidence-based measurement**: DORA's five metrics (current definition, including rework rate), SLOs and cost allocation baselined during assessment; no promised numbers.
- **Supply-chain and access hygiene as default**: OIDC for CI, SBOMs, signing, SLSA-aligned provenance, read-only start.
- **Timely technical hook**: retirement of the community Ingress NGINX controller (March 2026) and migration to Gateway API.

Claims deliberately avoided: certifications, AWS/CNCF partner status, client names, metrics, testimonials, 24/7 cover.

## Search intent

- **Primary keyword**: devops consulting services (commercial investigation).
- **Secondary**: kubernetes consulting; ci/cd pipeline setup; infrastructure as code consulting; cloud cost optimisation services; aws devops services.
- Long-tail angles covered in copy: ingress nginx migration to gateway api, terraform vs opentofu, do we need kubernetes, dora metrics baseline, disaster recovery testing.
- Schema: Service, FAQPage (10 Q&As).
- Note: generic DevOps terms are dominated by large vendors (market-research.md). Expect long-tail and assessment-intent traffic first; confirm volumes in Semrush/GSC before final targeting.

## Conversion actions

- Primary: project enquiry (`project-enquiry`, `service: devops-cloud`) via "Request a DevOps assessment" CTAs to `#enquiry` (hero, featured engagement model, CTA band).
- Secondary: gated download of the DevOps readiness checklist (`resource-request`, `resource_id: devops-readiness-checklist`).
- Hero has no secondary CTA because no stable on-page anchor exists for the lead magnet; add `secondary_cta_*` if the implementation exposes one.

## Implementation notes

- Image placeholders: `art:devops-hero`, `art:devops-pipeline`, `art:resource-devops-checklist`.
- The offerings grid has 16 cards in 4 columns. The single related link (Kubernetes Bible review) is a one-card `link-row` grid; drop it if a `latest_writing` block filtered by tag is preferred.
- All durations are labelled as estimates. No prices are published.
- Verify the Ingress NGINX proof point status on kubernetes.io before publishing, since the retirement date has passed.

## Sources

- DORA metrics guide (five metrics, definitions, throughput vs instability): https://dora.dev/guides/dora-metrics/
- History of DORA metrics (MTTR renamed to failed deployment recovery time in 2023; rework rate added in 2024 report): https://dora.dev/insights/dora-metrics-history/
- 2025 DORA State of AI-assisted Software Development announcement, 24 September 2025 (nearly 5,000 respondents; 90% adopted at least one platform): https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- Flexera 2026 State of the Cloud press release, 18 March 2026 (85% managing cloud spend top challenge; 29% waste; 63% FinOps teams; 750+ respondents): https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows
- Flexera 2026 report blog (54% application dependencies as top migration barrier): https://www.flexera.com/blog/cloud/flexera-2026-state-of-the-cloud-report-the-convergence-of-cloud-and-value/
- AWS Well-Architected Framework (six pillars): https://aws.amazon.com/architecture/well-architected/
- AWS disaster recovery whitepaper (backup and restore, pilot light, warm standby, multi-site active/active; RPO/RTO): https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
- FinOps Framework (Inform, Optimize, Operate; Scopes added 2025): https://www.finops.org/framework/ and https://www.finops.org/wp-content/uploads/2025/05/English-FinOps-Framework-2025.pdf
- Google SRE book, Embracing Risk (error budgets): https://sre.google/sre-book/embracing-risk/
- SLSA Build track levels (current spec v1.2): https://slsa.dev/spec/v1.2/levels
- Ingress NGINX retirement, kubernetes.io, 11 November 2025: https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/
- Kubernetes Steering and SRC statement, 29 January 2026: https://kubernetes.io/blog/2026/01/29/ingress-nginx-statement/
- OpenTofu fork announcement and licence (MPL 2.0; Terraform moved to BSL August 2023): https://opentofu.org/blog/opentofu-announces-fork-of-terraform/ and https://opentofu.org/manifesto
- Market and competitor context: `docs/gtm/market-research.md`, `docs/gtm/competitor-research.md`
