# AI readiness assessment

A self-assessment for teams planning an AI pilot, a retrieval-augmented generation (RAG) system or an AI agent.

The Higglers Company. Version 1, December 2026.

## Who this is for

This assessment is for the people who will sign off an AI project: the technology lead, the product or service owner, the operations lead and whoever owns risk and compliance. It works best when they complete it together in one sitting of about 30 minutes.

It does not judge whether your organisation is "good at AI". It tells you whether one specific use case is ready to pilot, and what to fix first if it is not.

## How to use it

1. Pick **one** use case. Write it in one sentence: who uses it, what task it helps with, and what changes when it works.
2. Answer the 35 questions below for that use case only.
3. Score each question:
   - **0**: No, or we don't know.
   - **1**: Partly, or it exists but is informal.
   - **2**: Yes, and we could show evidence today.
4. Add up each section (maximum 10) and the total (maximum 70).
5. Read the guidance for your level, then check the red flags.

Be strict. A "1" you can defend is more useful than a "2" you hope is true.

---

## Section 1: Use case clarity

AI projects that start from a technology rather than a task struggle to show value. Gartner predicted in June 2025 that over 40% of agentic AI projects will be cancelled by the end of 2027, citing rising costs, unclear business value or inadequate risk controls.

| # | Question | Score |
|---|---|---|
| 1.1 | Can you describe the task in one sentence, naming the user and the outcome? | |
| 1.2 | Do you know how long the task takes today, how often it happens and what errors cost? | |
| 1.3 | Have you agreed one or two success measures (for example, time per task or accuracy) and a target? | |
| 1.4 | Is there a named business owner who will decide whether the pilot continues? | |
| 1.5 | Have you checked that a simpler option (better search, a form, a rule) would not solve it? | |

**Section total: __ / 10**

**If you scored low**: run a short discovery exercise before any build. Shadow the people who do the task, collect 30 to 50 real examples, and write down what a good result looks like.

## Section 2: Data readiness

A model can only answer from what it can see. Most of the work in RAG systems is preparing, structuring and permissioning content.

| # | Question | Score |
|---|---|---|
| 2.1 | Do you know which systems hold the information the use case needs? | |
| 2.2 | Is that content reasonably current, with an owner who keeps it up to date? | |
| 2.3 | Can you get programmatic access (API, export or database) without a long approval cycle? | |
| 2.4 | Are access permissions on the source content known, so the AI can respect them? | |
| 2.5 | Have you identified personal, confidential or regulated data in scope and how it must be handled? | |

**Section total: __ / 10**

**If you scored low**: pick a smaller, cleaner data set for the pilot. A well-maintained policy library or product catalogue beats an entire shared drive. Note that if your knowledge base is small (Anthropic suggests under about 200,000 tokens, roughly 500 pages), you may not need a retrieval system at all.

## Section 3: Risk and governance

Governance is easier to design in than to add later. Useful references are the NIST AI Risk Management Framework (voluntary, released January 2023, with a Generative AI Profile from July 2024), ISO/IEC 42001 (an AI management system standard published December 2023) and, if you operate in the EU, the EU AI Act.

| # | Question | Score |
|---|---|---|
| 3.1 | Have you written down what could go wrong for users, customers and the organisation if the AI is wrong? | |
| 3.2 | Do you know which decisions or actions must stay with a person? | |
| 3.3 | Has someone with legal or compliance responsibility checked whether the use case falls into a regulated or high-risk category? | |
| 3.4 | Do you know where data may be processed and stored (region, provider, retention, training use)? | |
| 3.5 | Will prompts, retrieved sources and actions be logged so you can explain what happened later? | |

**Section total: __ / 10**

**If you scored low**: hold a one-hour risk session with your risk or legal lead before the pilot. Agree the human review points, data residency rules and logging needs. For the EU AI Act, the general date of application was 2 August 2026, with later dates for some high-risk rules; confirm current dates on the European Commission site and take legal advice on classification.

## Section 4: Evaluation

Without an evaluation set, every change becomes an argument based on anecdotes. With one, you can compare prompts, models and retrieval settings on evidence.

| # | Question | Score |
|---|---|---|
| 4.1 | Do you have, or could you collect, at least 50 real questions or inputs with known good answers? | |
| 4.2 | Are subject experts available to review outputs during the pilot? | |
| 4.3 | Have you agreed what counts as a failure (wrong, unsupported, unsafe, off-topic)? | |
| 4.4 | Will the evaluation run automatically whenever prompts, models or data change? | |
| 4.5 | If you plan to use a model to grade outputs, will you check its grades against human judgement first? | |

**Section total: __ / 10**

**Why 4.5 matters**: research on "LLM-as-a-judge" found strong model judges can agree with human preferences at roughly the rate humans agree with each other, but also documented position, verbosity and self-enhancement biases (Zheng et al., 2023). Model grading is useful at scale, but it needs calibration against people.

**If you scored low**: start the evaluation set now, before any build. It is an asset you keep across the whole project, and it survives model changes.

## Section 5: Security and operations

A pilot runs on goodwill. Production needs monitoring, fallbacks and defences. The OWASP Top 10 for LLM Applications (2026 edition, published August 2026) lists prompt injection first, followed by sensitive information disclosure and excessive agency.

| # | Question | Score |
|---|---|---|
| 5.1 | Will the system be tested against prompt injection, including instructions hidden in retrieved documents? | |
| 5.2 | If the use case involves an agent, is each tool limited to the narrowest permissions it needs? | |
| 5.3 | Is there a plan for tracing requests, latency, errors and user feedback in production? | |
| 5.4 | Is there a fallback when the model provider is slow, down or changes a model version? | |
| 5.5 | Is it clear which team will own and support the system after launch? | |

**Section total: __ / 10**

**If you scored low**: treat the pilot as a learning exercise and plan a separate hardening phase. Agents should start with read-only tools, and any action that changes data, sends messages or spends money should wait for human approval.

## Section 6: Cost

Running cost scales with usage, context length and model choice. Without limits it grows faster than anyone expects; "unbounded consumption" appears in the OWASP list for this reason.

| # | Question | Score |
|---|---|---|
| 6.1 | Do you have a rough volume estimate (requests per day or documents per month)? | |
| 6.2 | Have you set a budget for the pilot's model and infrastructure costs? | |
| 6.3 | Will you measure cost per task or per outcome, not only the monthly bill? | |
| 6.4 | Have you considered caching repeated context and routing simple tasks to smaller models? | |
| 6.5 | Do you know what value per task would justify the running cost? | |

**Section total: __ / 10**

**If you scored low**: work out the break-even before the pilot. If a task takes ten minutes today and happens 2,000 times a month, you can estimate the value of saving half that time and compare it with projected model costs. Use your own figures; these are illustrative.

## Section 7: Team and ownership

AI systems need care after launch: models change, content changes and users find new edge cases.

| # | Question | Score |
|---|---|---|
| 7.1 | Is there an engineering team that will own the code after any external partner leaves? | |
| 7.2 | Will your data team be involved in pipelines, quality and access? | |
| 7.3 | Have the end users been involved in designing how the AI fits into their work? | |
| 7.4 | Will code, prompts, evaluation sets and provider accounts be owned by your organisation? | |
| 7.5 | Is there a plan to train users on what the system can and cannot do? | |

**Section total: __ / 10**

**If you scored low**: plan the handover from day one. Ask any partner to work in your repositories, document decisions as they go and pair with your engineers.

---

## Scoring summary

| Section | Score |
|---|---|
| 1. Use case clarity | / 10 |
| 2. Data readiness | / 10 |
| 3. Risk and governance | / 10 |
| 4. Evaluation | / 10 |
| 5. Security and operations | / 10 |
| 6. Cost | / 10 |
| 7. Team and ownership | / 10 |
| **Total** | **/ 70** |

## What your score means

The bands are a guide, not a verdict. A single weak section can matter more than a strong total.

### 0 to 20: Exploring

You have an idea, not yet a use case. That is a normal place to start.

**What to do next**
- Run a use-case discovery session with the four roles named above.
- Collect real examples of the task and the information it relies on.
- Agree one success measure and a baseline.
- Do not commit budget to a build yet.

### 21 to 40: Foundations needed

The use case is real, but data, risk or evaluation gaps would make a pilot hard to judge.

**What to do next**
- Fix your two lowest sections before building.
- Build a first evaluation set of 50 or more real questions with expert-approved answers.
- Narrow the data scope to one well-maintained source.
- Hold a risk session and write down human review points.

### 41 to 55: Ready to pilot

You can run a meaningful pilot on real data and decide with evidence.

**What to do next**
- Scope a fixed pilot of a few weeks with a small user group.
- Compare two or three models on your evaluation set for quality, cost and latency.
- Log everything from day one.
- Agree in advance what result means "go", "change" or "stop".

### 56 to 70: Ready to harden and scale

You have the foundations for production. The work now is operational discipline.

**What to do next**
- Add regression evaluation to your release pipeline.
- Set budgets, alerts and dashboards for cost and quality.
- Test fallbacks and model version upgrades before you need them.
- Review the evaluation set monthly and add new failure cases from real use.

## Red flags that should pause a project

Whatever your total, stop and resolve these first:

- **Score of 0 on 1.4**: nobody owns the decision to continue.
- **Score of 0 on 2.4 or 2.5**: you do not know who may see what, or where regulated data sits.
- **Score of 0 on 3.2**: no agreement on which actions stay with people, especially for agents.
- **Score of 0 on 3.3** for a use case touching employment, credit, education, health or public services.
- **Score of 0 on 4.1**: no way to tell whether the system works.
- **An agent that can write, send or pay without approval** in its first release.

## Common questions

**Do we need a perfect score before starting?**
No. A pilot is how you learn. The aim is to know your gaps and design the pilot around them.

**Should we build an agent or start with RAG?**
If the task is mainly finding and explaining information, start with RAG. Add tools and actions once retrieval quality is measured and trusted. Gartner's September 2025 survey found only 15% of IT application leaders were considering, piloting or deploying fully autonomous agents, so a supervised design is a common and sensible starting point.

**Which model should we choose?**
Choose after testing on your evaluation set, not before. Keep the provider behind an interface so you can change it later.

## Want a second opinion?

We run use-case discovery workshops and fixed-scope pilots built around the gaps this assessment exposes. Send us your scores and your one-sentence use case at https://thehigglers.com/ai-engineering#enquiry and a senior engineer will reply with questions and a suggested next step.

## Sources

- Gartner, "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027", 25 June 2025: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
- Gartner, "Gartner Survey Finds Just 15 Percent of IT Application Leaders Are Considering, Piloting or Deploying Fully Autonomous AI Agents", 30 September 2025: https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents
- OWASP GenAI Security Project, Top 10 for LLM Applications 2026: https://genai.owasp.org/llm-top-10/
- NIST AI Risk Management Framework and Generative AI Profile (NIST-AI-600-1): https://www.nist.gov/itl/ai-risk-management-framework
- ISO/IEC 42001:2023, Artificial intelligence management system: https://www.iso.org/standard/42001
- European Commission, AI Act regulatory framework and application dates: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- Anthropic, "Introducing Contextual Retrieval", 19 September 2024: https://www.anthropic.com/news/contextual-retrieval
- Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena", 2023: https://arxiv.org/abs/2306.05685

This assessment is general guidance, not legal advice.
