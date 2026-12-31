# SDET Interview Prep

Interview preparation for **Senior SDET / Automation Framework Architect** roles,
built from 10+ years of test automation experience (TCS, Tech Mahindra, EPAM) —
Selenium/Java, Rest Assured, Playwright/TypeScript, and AI-assisted testing with
agents and MCP.

This is not a list of one-line answers. Every answer is written the way a senior
engineer should say it in the room: the mechanism, the trade-off, and what breaks
in production.

## How to use this repo

1. **Start with the roadmap** — [`roadmap/senior-sdet-roadmap.md`](roadmap/senior-sdet-roadmap.md)
   maps what senior/architect interviews actually test, so you study gaps, not everything.
2. **Follow the 30-day plan** — [`roadmap/30-day-plan.md`](roadmap/30-day-plan.md)
   sequences Q&A, coding, and mock interviews into one month.
3. **Read Q&A out loud.** Each file in [`qa/`](qa/) is grouped by topic. Cover the
   answer, speak yours in under two minutes, then compare. Interview answers are a
   speaking skill, not a reading skill.
4. **Do the coding exercises cold**, then check the tested solutions in
   [`coding/`](coding/). Run them with `npm test` (Node 22.6+, no dependencies).
5. **Score yourself weekly** with [`mock/`](mock/) — checklist plus a rubric that
   mirrors how hiring panels calibrate senior vs. mid-level.

## Index

### Roadmap
- [Senior SDET roadmap](roadmap/senior-sdet-roadmap.md) — skills matrix, level expectations
- [30-day plan](roadmap/30-day-plan.md) — week-by-week schedule

### Q&A
- [Selenium + Java](qa/selenium-java.md)
- [Playwright + TypeScript](qa/playwright-typescript.md)
- [API testing](qa/api-testing.md) — Rest Assured and Playwright API
- [Java for SDETs](qa/java-for-sdet.md)
- [SQL](qa/sql.md)
- [CI/CD & DevOps](qa/cicd-devops.md) — Jenkins, GitHub Actions, Docker
- [AI testing](qa/ai-testing.md) — agents, MCP, self-healing, LLM evaluation
- [Framework design](qa/framework-design.md) — design-from-scratch, flakiness, test data
- [Behavioral (STAR)](qa/behavioral-star.md)

### Coding (TypeScript, tested)
- `coding/strings.ts` — reversal, palindrome, anagram, first non-repeating char, compression
- `coding/arrays.ts` — two-sum, dedupe, max subarray, rotate, missing number, flatten
- `coding/mini-framework.ts` — build your own assertion + test runner (a classic architect exercise)
- `coding/api-validation.ts` — schema validation, status/contract checks, pagination walk
- `coding/log-parsing.ts` — parse, count, and summarise structured logs

```bash
npm test   # node --test, type-stripped TypeScript, zero installs
```

### Mock interviews
- [Mock interview checklist](mock/mock-interview-checklist.md)
- [Self-scoring rubric](mock/self-scoring-rubric.md)

## Principles behind the answers

- **Mechanism over memorisation** — if you can explain *why* auto-waiting works,
  you can answer any follow-up.
- **Trade-offs over absolutes** — "it depends, and here's the decision rule" is a
  senior answer; "always use X" is not.
- **Production scars** — flaky tests, test data, CI time, and reporting are where
  senior interviews are won.
