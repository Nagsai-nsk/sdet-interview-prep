# 30-Day Interview Plan

Assumes ~90 minutes/day on weekdays, one longer session on weekends. Adjust the
order to your interview dates — the structure (learn → code → mock → review) matters
more than the exact day.

## Week 1 — Foundations refresh

| Day | Focus | Material |
|---|---|---|
| 1 | Self-assessment against the skills matrix; pick top 3 gaps | `roadmap/senior-sdet-roadmap.md` |
| 2 | Selenium internals: waits, staleness, Grid | `qa/selenium-java.md` |
| 3 | Java: collections, streams, exceptions, concurrency basics | `qa/java-for-sdet.md` |
| 4 | Coding: strings (cold, timed 45 min) | `coding/strings.ts` |
| 5 | SQL: joins, aggregation, window functions | `qa/sql.md` |
| 6 | Coding: arrays + review solutions | `coding/arrays.ts` |
| 7 | Rest / light review of notes | — |

## Week 2 — Modern stack

| Day | Focus | Material |
|---|---|---|
| 8 | Playwright: auto-wait, fixtures, traces | `qa/playwright-typescript.md` |
| 9 | API testing: Rest Assured + Playwright API, contracts | `qa/api-testing.md` |
| 10 | Coding: API validation exercise | `coding/api-validation.ts` |
| 11 | CI/CD: pipelines, Docker, sharding, gates | `qa/cicd-devops.md` |
| 12 | Coding: log parsing | `coding/log-parsing.ts` |
| 13 | Mock #1 (technical deep-dive) + score | `mock/` |
| 14 | Fix the two weakest areas from mock #1 | relevant `qa/` file |

## Week 3 — Senior differentiators

| Day | Focus | Material |
|---|---|---|
| 15 | Framework design from scratch (whiteboard aloud) | `qa/framework-design.md` |
| 16 | Flaky-test strategy, test data, reporting | `qa/framework-design.md` |
| 17 | Coding: build a mini test framework | `coding/mini-framework.ts` |
| 18 | AI testing: agents, MCP, self-healing, LLM eval | `qa/ai-testing.md` |
| 19 | Migration story: legacy tool → Playwright (cost, risks, rollout) | your own project notes |
| 20 | Mock #2 (framework design + scenario) + score | `mock/` |
| 21 | Rest / update STAR stories with metrics | `qa/behavioral-star.md` |

## Week 4 — Interview simulation

| Day | Focus | Material |
|---|---|---|
| 22 | Behavioral: 6 STAR stories, spoken, timed | `qa/behavioral-star.md` |
| 23 | Coding speed round: redo all `coding/` exercises timed | `coding/` |
| 24 | Company-specific prep: product, stack, recent engineering blogs | — |
| 25 | Mock #3 (full loop: coding + design + behavioral) | `mock/` |
| 26 | Weak-area drill from mock #3 | — |
| 27 | Questions to ask them; comp/level research | — |
| 28 | Light review: cheat-sheet pass over every `qa/` file | `qa/` |
| 29 | Rest. No new material. | — |
| 30 | Interview day: warm-up with one easy coding problem | `coding/strings.ts` |

## Rules that make the plan work

- **Speak answers aloud.** Silent reading creates recognition, not recall.
- **Time everything.** Two minutes per Q&A answer, 30–45 minutes per coding problem.
- **Log every miss.** A running list of questions you fumbled is worth more than
  re-reading what you already know.
- **Mocks are not optional.** Week 2, 3, and 4 each end with one; score honestly
  with the rubric or the plan is theatre.
