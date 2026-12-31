# Senior SDET / Architect Roadmap

What changes between mid-level and senior SDET interviews is not the tool list —
it is the *kind* of question. Mid-level rounds test whether you can write a test.
Senior/architect rounds test whether you can build and run a testing **system**:
strategy, framework design, CI economics, flakiness management, and influence on
engineering decisions.

## Skills matrix

| Area | Mid-level expectation | Senior / architect expectation |
|---|---|---|
| UI automation | Write stable tests in Selenium/Playwright | Choose the tool, design page-object/component architecture, locator strategy, migration plans |
| API testing | Call endpoints, assert status/body | Contract testing, schema evolution, auth strategies, test-data seeding via API |
| Language | Syntax, collections, OOP basics | Concurrency pitfalls, memory, design patterns applied to frameworks, code review quality |
| Framework design | Use an existing framework | Design from scratch: layers, config, parallelism, reporting, extensibility, onboarding |
| CI/CD | Run tests in a pipeline | Pipeline economics: sharding, caching, fail-fast vs. full signal, quality gates, flake quarantine |
| Test strategy | Test pyramid by name | Risk-based coverage, what *not* to automate, shift-left, production testing, release criteria |
| Debugging | Read a stack trace | Systematic flake triage, log/trace analysis, environment vs. product vs. test defect classification |
| Data | Query a table | Test-data strategy: factories, seeding, isolation, cleanup, PII-safe synthetic data |
| AI testing | Use an AI tool | Agent workflows, MCP integration, self-healing limits, evaluating LLM output, guardrails |
| Leadership | Status updates | Mentoring, standards, metrics that matter (escape rate, flake rate, MTTR), stakeholder trade-offs |

## The five interview archetypes

1. **Deep-dive technical** — "How does Playwright auto-waiting actually work?"
   Mechanism questions. Prepare from `qa/` files; answer in layers (short answer,
   mechanism, production implication).
2. **Framework design** — "Design an automation framework for a team of 30 across
   web, mobile, and API." Whiteboard: requirements first, then layers, then
   execution/reporting, then rollout. See `qa/framework-design.md`.
3. **Coding** — string/array problems plus test-flavoured exercises (build an
   assertion library, validate an API payload, parse logs). See `coding/`.
4. **Debugging / scenario** — "CI went red at 2 a.m., release at 9. Walk me
   through it." They score triage order and communication, not heroics.
5. **Behavioral / leadership** — conflict, influence without authority, a failure
   you owned. STAR with metrics. See `qa/behavioral-star.md`.

## Self-assessment

Rate yourself 1–5 per matrix row. Anything below 3 in framework design, CI/CD,
or test strategy is the highest-leverage gap for senior roles — those rows are
where panels separate "senior" from "experienced mid-level". Re-rate after each
mock interview using `mock/self-scoring-rubric.md`.

## Metrics worth being able to discuss

- **Flake rate** — % of runs failing without a product change; target <1% on merge gates.
- **Escaped defects** — production bugs a test *should* have caught; drives coverage decisions.
- **CI feedback time** — commit-to-signal; drives sharding/caching investment.
- **Test maintenance cost** — hours per release fixing tests vs. writing new ones;
  the honest ROI metric for self-healing and AI generation claims.
