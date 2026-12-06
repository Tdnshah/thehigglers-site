# DevOps readiness checklist

*A self-assessment for CTOs, platform engineers and DevOps leads. The Higglers Company, December 2026.*

## How to use this checklist

This checklist covers nine areas of delivery and cloud operations. Work through it with one or two people who know your systems well. It takes about an hour.

Score each statement honestly against what is true today, not what is planned:

- **0**: not in place, or only in someone's head.
- **1**: partly in place, manual, or true for some services only.
- **2**: in place, automated where it should be, and true for all production services.

Each section has five statements, so each section scores out of 10. Add the nine section scores for a total out of 90. The scoring guide at the end explains what your totals mean and where to start.

A low score is not a failure. It tells you where effort will pay back first. The most useful output is usually your lowest-scoring section, not your total.

---

## 1. Delivery pipeline

A dependable pipeline makes the safe path the easy path. DORA measures delivery performance with five metrics: change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate. Your pipeline is where all five are won or lost.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 1.1 | Every change to production goes through version control and an automated pipeline. Nobody deploys from a laptop or by SSH. | |
| 1.2 | We build one immutable artefact per commit and promote that same artefact through every environment. | |
| 1.3 | Automated tests run on every pull request, and a failing test blocks the merge. | |
| 1.4 | Rollback is a single, documented action that someone has rehearsed in the last quarter. | |
| 1.5 | We track at least deployment frequency and change lead time, and review them as a team. | |

**What good looks like**: small changes, merged often, deployed during working hours without a meeting. A failed deploy is reverted in minutes and nobody is surprised.

**Quick wins**: cache dependencies to cut pipeline time; add a required status check on the main branch; write down the rollback steps and run them once on staging.

---

## 2. Infrastructure as code

If your infrastructure can't be rebuilt from code, it can't be reviewed, reproduced or recovered with confidence.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 2.1 | All production infrastructure (networking, compute, databases, DNS, IAM) is defined in code, such as Terraform, OpenTofu, Pulumi or CloudFormation. | |
| 2.2 | State is stored remotely with locking, encryption and restricted access. | |
| 2.3 | Infrastructure changes go through pull requests, and reviewers see the plan output before approval. | |
| 2.4 | We detect drift between code and the live environment on a schedule, and resolve it. | |
| 2.5 | Shared patterns are packaged as versioned modules rather than copied between repositories. | |

**What good looks like**: a new environment comes from the same modules as production, with different inputs. Console changes are rare, logged and reconciled back into code.

**A licence note**: HashiCorp moved Terraform to the Business Source Licence in August 2023. OpenTofu, a fork under the Linux Foundation, uses MPL 2.0. Check whether the licence affects your use, and record the decision either way.

---

## 3. Environments and configuration

| # | Statement | Score (0 to 2) |
|---|---|---|
| 3.1 | Development, staging and production are built from the same code and differ only in documented parameters. | |
| 3.2 | Configuration is kept separate from code and versioned, and secrets are never stored in either. | |
| 3.3 | Developers can get a working environment in under a day without asking another team. | |
| 3.4 | Pull requests can create short-lived preview environments, or we have a deliberate reason not to. | |
| 3.5 | Test data in non-production environments is synthetic or anonymised, never a raw copy of production personal data. | |

**What good looks like**: "it works on staging" is a meaningful statement, because staging is production at smaller scale.

---

## 4. Observability

Observability is the ability to ask new questions about your system without shipping new code. OpenTelemetry provides a vendor-neutral standard for traces, metrics and logs, so instrumentation is not tied to one backend.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 4.1 | We collect metrics, logs and traces for every production service, and can correlate them for a single request. | |
| 4.2 | Alerts fire on symptoms users feel, such as error rate and latency, not on every resource threshold. | |
| 4.3 | Every alert has an owner and a linked runbook. Alerts that nobody acts on are removed. | |
| 4.4 | We usually learn about incidents from monitoring before customers report them. | |
| 4.5 | Dashboards show deployments alongside service health, so we can see whether a release caused a change. | |

**Quick wins**: add deployment markers to your main dashboard; delete or downgrade alerts nobody acted on last month; instrument your busiest service with OpenTelemetry first.

---

## 5. Reliability and incident response

Site reliability engineering gives you a shared language for "reliable enough". A service level objective (SLO) sets the target. The error budget is the unreliability you can tolerate, which is 100% minus the SLO. When the budget is spent, reliability work takes priority over features.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 5.1 | Our most important user journeys have written SLOs, agreed with product owners. | |
| 5.2 | We track error budget consumption, and it changes what we prioritise when it runs low. | |
| 5.3 | We have a clear incident process: who leads, how we communicate and where we record decisions. | |
| 5.4 | We hold blameless post-incident reviews, and their actions are tracked to completion. | |
| 5.5 | On-call is shared across enough people to be sustainable, and pages outside working hours are rare and genuine. | |

**What good looks like**: the same incident rarely happens twice. On-call engineers sleep most nights.

---

## 6. Security and supply chain

| # | Statement | Score (0 to 2) |
|---|---|---|
| 6.1 | CI/CD authenticates to the cloud with short-lived credentials (for example OIDC federation), not long-lived access keys. | |
| 6.2 | Human and service access follows least privilege, uses named identities with MFA and is reviewed at least quarterly. | |
| 6.3 | Secrets live in a dedicated manager (such as AWS Secrets Manager, Vault or OpenBao), are rotated, and are scanned for in every commit. | |
| 6.4 | Container images and dependencies are scanned in the pipeline, and critical findings block release by policy. | |
| 6.5 | We produce an SBOM and build provenance for each release, and can trace a running image back to its source commit. | |

**On supply chain**: the SLSA framework describes Build track levels from L0 (no guarantees) to L3 (hardened builds). Most teams can reach L2 by building on a hosted platform that generates and signs provenance. Start there.

**Quick wins**: replace CI access keys with OIDC roles; turn on secret scanning for every repository; add an image scanner such as Trivy as a non-blocking step, then make it blocking once the backlog is cleared.

---

## 7. Backup and disaster recovery

A backup you have never restored is a hope, not a control. Two numbers anchor recovery planning. Recovery point objective (RPO) is how much data you can afford to lose. Recovery time objective (RTO) is how long you can afford to be down.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 7.1 | Each production service has an agreed RPO and RTO, signed off by the business owner. | |
| 7.2 | Backups are automated, defined in code and copied to a separate account or region. | |
| 7.3 | We have restored from backup end to end in the last six months and recorded how long it took. | |
| 7.4 | Backups are protected against deletion by a compromised account, for example with immutability or cross-account copies. | |
| 7.5 | Recovery steps are written as a runbook that someone other than the author has followed. | |

**Choosing a strategy**: AWS describes four disaster recovery approaches, in rising order of cost and complexity: backup and restore, pilot light, warm standby and multi-site active/active. Match the strategy to each service's RPO and RTO, not to the most critical service in the estate.

**Remember**: replication protects against losing a site, not against corruption or deletion. You still need point-in-time backups.

---

## 8. Cloud cost optimisation

Flexera's 2026 State of the Cloud Report found that 85% of respondents see managing cloud spend as a top challenge. It also estimated wasted cloud spend at 29%, rising for the first time in five years. The FinOps Framework organises cost work into three repeating phases: Inform, Optimize and Operate.

### 8a. Visibility (Inform)

| # | Statement | Score (0 to 2) |
|---|---|---|
| 8.1 | Every resource carries enforced tags (owner, environment, product or cost centre), and untagged spend is reported. | |
| 8.2 | Each team can see its own cloud cost, broken down by service, at least monthly. | |

### 8b. Optimisation (Optimize)

| # | Statement | Score (0 to 2) |
|---|---|---|
| 8.3 | We review rightsizing, idle resources and storage lifecycle at least quarterly, and act on the results. | |
| 8.4 | Commitments (Savings Plans, reserved capacity or committed-use discounts) are planned against measured baseline usage. | |

### 8c. Operations (Operate)

| # | Statement | Score (0 to 2) |
|---|---|---|
| 8.5 | Budgets and anomaly alerts are in place, and someone owns the response when they fire. | |

**Cost optimisation checklist**: use these as prompts during your quarterly review.

- [ ] Non-production environments shut down outside working hours, or scale to zero.
- [ ] Unattached volumes, old snapshots, idle load balancers and unused elastic IPs removed.
- [ ] Instance families reviewed; current-generation and ARM-based instances considered where your software supports them.
- [ ] Kubernetes resource requests compared with actual usage; over-requested pods resized.
- [ ] Spot or preemptible capacity used for fault-tolerant and batch workloads.
- [ ] Object storage lifecycle rules move old data to cheaper tiers or delete it.
- [ ] Log retention set per log type, not left at "never expire".
- [ ] Data transfer reviewed: cross-zone, cross-region and NAT gateway traffic are common surprises.
- [ ] Cost per unit of value (per customer, per transaction, per environment) tracked, not only total spend.
- [ ] Commitment coverage and utilisation reviewed before renewals.

**What good looks like**: engineers see the cost of what they run, the bill has no unexplained lines, and savings decisions are made by the people who own the workloads.

---

## 9. Team practices and platform

The 2025 DORA report found that 90% of organisations have adopted at least one internal platform. A platform helps only when it is treated as a product, with developers as its users.

| # | Statement | Score (0 to 2) |
|---|---|---|
| 9.1 | Infrastructure knowledge is shared. No single person is required to deploy, recover or change production. | |
| 9.2 | Teams can create a new service from a template or golden path, with pipeline, monitoring and security included. | |
| 9.3 | Architecture decisions are recorded with their context and trade-offs (for example as ADRs). | |
| 9.4 | Product developers spend most of their time on product work, not on infrastructure tickets or waiting for environments. | |
| 9.5 | We set aside regular time for operational improvement, not only when something breaks. | |

---

## Scoring guide

Record your section scores here.

| Section | Score (out of 10) |
|---|---|
| 1. Delivery pipeline | |
| 2. Infrastructure as code | |
| 3. Environments and configuration | |
| 4. Observability | |
| 5. Reliability and incident response | |
| 6. Security and supply chain | |
| 7. Backup and disaster recovery | |
| 8. Cloud cost optimisation | |
| 9. Team practices and platform | |
| **Total** | **/ 90** |

### What your total suggests

- **0 to 30: Foundations needed.** Releases and recovery depend on individuals. Start with sections 1, 2 and 7: an automated pipeline, core infrastructure in code and one tested restore. These reduce risk fastest.
- **31 to 55: Working, but fragile.** The basics exist but are uneven across services. Close gaps in observability and security, then introduce SLOs for your most important journeys.
- **56 to 75: Established.** Most practices are in place. Focus on consistency through golden paths, cost allocation per team and regular recovery exercises.
- **76 to 90: Mature.** Keep measuring. Review DORA metrics and SLOs as a team, and treat your platform as a product with its own roadmap.

### Read your sections, not just the total

- Any section scoring **4 or below** is a priority, whatever your total. A strong pipeline does not compensate for untested backups.
- Any **0 in section 6 or 7** deserves attention this quarter. Those gaps tend to surface at the worst moment.
- If section 9 is low, fixes elsewhere won't last. Improvements that depend on one person usually fade when that person moves on.

### Turning scores into a plan

1. Pick your two lowest sections.
2. For each, choose the one statement that would be cheapest to move from 0 to 1.
3. Give each an owner and a date, and re-score in 90 days.

---

## Want a second opinion?

Our DevOps assessment uses this structure, with evidence gathered from your pipelines, accounts and monitoring rather than self-scoring. It runs as a fixed-scope engagement of two to three weeks (estimate) and ends with scored findings and a prioritised roadmap.

Request an assessment at thehigglers.com/devops-cloud-engineering.

---

## Sources

- DORA, software delivery performance metrics: https://dora.dev/guides/dora-metrics/
- DORA, history of the metrics (rework rate added in 2024): https://dora.dev/insights/dora-metrics-history/
- Google Cloud, Announcing the 2025 DORA report, 24 September 2025: https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- Flexera, 2026 State of the Cloud press release, 18 March 2026: https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows
- FinOps Foundation, FinOps Framework: https://www.finops.org/framework/
- Google, Site Reliability Engineering, "Embracing Risk": https://sre.google/sre-book/embracing-risk/
- SLSA, security levels (v1.2): https://slsa.dev/spec/v1.2/levels
- AWS, Disaster recovery options in the cloud: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
- AWS Well-Architected Framework: https://aws.amazon.com/architecture/well-architected/
- OpenTelemetry, What is OpenTelemetry: https://opentelemetry.io/docs/what-is-opentelemetry/
- OpenTofu, fork announcement: https://opentofu.org/blog/opentofu-announces-fork-of-terraform/
