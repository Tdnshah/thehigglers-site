# AI engineering: page brief

Slug: `ai-engineering`. Content: `docs/gtm/pages/ai-engineering.json` (about 2,600 words of visible copy). Lead magnet: `docs/gtm/resources/ai-readiness-assessment.md`.

## Audience

- **CTO or head of engineering**: architecture fit, security, maintainability, vendor lock-in, budget.
- **Product owner**: answer quality, user trust, proof of value against running cost.
- **Operations lead**: real workload reduction, control over risky decisions.
- **Compliance, legal or risk**: data flows, access, auditability, EU AI Act and framework mapping.

Buyers are mid-sized to enterprise organisations, globally, with a specific workflow or knowledge problem and some internal data. Many have a prototype or a stalled pilot.

## Problems the page addresses

1. No agreed definition of quality, so changes cannot be judged.
2. Hallucinated or unsupported answers that erode trust.
3. Data exposure through retrieval that ignores permissions, and prompt injection.
4. Agents with excessive agency (OWASP LLM03:2026).
5. Unpredictable token spend with no measured value.

## Differentiation (stated within verified facts)

- **Governed by default**: evaluation set, guardrails, budgets, audit log and human review gates are part of every build, not extras. Matches the Gartner findings that cancellations cite cost, unclear value and weak risk controls.
- **Model-neutral**: providers tested on the client's data; provider behind an interface. No partnership claims made.
- **Evidence-gated stages**: discovery, pilot, evaluate, harden, scale, each ending in a decision.
- **Client ownership**: code, prompts, evaluation sets and accounts in the client's name.
- **Practitioner angle**: engineers use AI models and agents daily in their own delivery (owner-confirmed), stated plainly once in the hero and once in the FAQ.
- Competitor scan (`competitor-research.md`): agencies claim AI broadly; concrete workflows with governance are open ground.

## Search intent

Commercial investigation: buyers comparing AI development partners and checking how risk is handled. Generic AI terms are crowded with large vendors (see `market-research.md`), so the page targets specific, governance-led long-tail phrases.

- **Primary keyword**: AI agent development services
- **Secondary keywords**:
  1. RAG development services
  2. AI engineering consultancy
  3. LLM integration services
  4. AI pilot to production
  5. LLM evaluation and guardrails

Keyword volumes are not measured (no keyword tool available); validate in Search Console or Semrush. Suggested schema: `Service` plus `FAQPage`.

## Conversion actions

- **Primary**: project enquiry form (`form: project-enquiry`, `service: ai-engineering`) via `#enquiry`. CTA label: "Scope an AI pilot".
- **Secondary**: gated AI readiness assessment (`resource-request`, `resource_id: ai-readiness-assessment`).
- **Tertiary**: related reading, `/posts/what-is-a-software-factory`.

## Implementation notes

- Hero secondary CTA links to `#ai-readiness`. The `lead_magnet` block needs `id="ai-readiness"` on its section, or change this href to wherever the lead magnet renders.
- Offerings use the existing `card_grid` (`numbered` variant, no icons).
- Capability examples are all `capability_example`, with "measured on" outcomes rather than results.
- Proof points are third-party, dated facts only. Re-check the EU AI Act dates before each republish, since the AI Omnibus changed the high-risk timeline.
- The 67% retrieval figure in the architecture callout is Anthropic's own benchmark, attributed in the copy.

## Sources

- Gartner, "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027", 25 June 2025: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 (reasons: escalating costs, unclear business value, inadequate risk controls; "agent washing"; about 130 genuine agentic vendors; 15% of day-to-day work decisions made autonomously by 2028. Fetched via secondary coverage as gartner.com returned 403; wording consistent across SD Times, RCR Wireless, IT Brief.)
- Gartner, "Gartner Survey Finds Just 15 Percent of IT Application Leaders Are Considering, Piloting or Deploying Fully Autonomous AI Agents", 30 September 2025, 360 respondents surveyed May to June 2025; 75% piloting or deploying some form of AI agents: https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents
- OWASP GenAI Security Project, Top 10 for LLM Applications 2026 (published 4 August 2026 per the GitHub README; the resource page says 3 August 2026): https://genai.owasp.org/llm-top-10/ and https://github.com/GenAI-Security-Project/GenAI-LLM-Top10. 2026 list: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, LLM04 Supply Chain, LLM05 Data and Model Poisoning, LLM06 Unbounded Consumption, LLM07 Misinformation, LLM08 Hidden Context Exposure, LLM09 Vector and Embedding Weaknesses, LLM10 Improper Output Handling.
- European Commission, AI Act regulatory framework: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai. Entry into force 1 August 2024; prohibitions and AI literacy 2 February 2025; GPAI obligations 2 August 2025; general application 2 August 2026; Annex III high-risk rules 2 December 2027 and Annex I 2 August 2028 (as extended by the AI Omnibus, in force 27 July 2026).
- NIST AI Risk Management Framework 1.0, 26 January 2023 (Govern, Map, Measure, Manage; voluntary); Generative AI Profile NIST-AI-600-1, 26 July 2024: https://www.nist.gov/itl/ai-risk-management-framework
- ISO/IEC 42001:2023, AI management system standard, published December 2023, certifiable at organisation level: https://www.iso.org/standard/42001 and https://blog.ansi.org/anab/iso-iec-42001-ai-management-systems/
- Model Context Protocol: https://modelcontextprotocol.io ; donated to the Linux Foundation's Agentic AI Foundation, announced 9 December 2025: https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation ; specification revision 2026-07-28 reported by The Register, 29 July 2026: https://www.theregister.com/a/5280027
- Anthropic, "Introducing Contextual Retrieval", 19 September 2024 (failed retrievals down 49% with contextual embeddings plus BM25, 67% with reranking; knowledge bases under about 200,000 tokens can skip RAG): https://www.anthropic.com/news/contextual-retrieval
- Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena", 2023 (position, verbosity and self-enhancement bias; over 80% agreement with human preferences for strong judges): https://arxiv.org/abs/2306.05685
- pgvector (Postgres vector search, HNSW and IVFFlat indexes, hybrid with full-text search): https://github.com/pgvector/pgvector
- Internal: `docs/gtm/market-research.md`, `docs/gtm/competitor-research.md`.
