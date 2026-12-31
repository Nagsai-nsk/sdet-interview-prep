# Framework Design Q&A

### "Design an automation framework from scratch" — the structure that scores
1. **Requirements first**: platforms (web/mobile/API), team size/skills,
   languages, CI, environments, reporting consumers, scale (tests, parallelism).
2. **Layers**: tests (business language) → page/component objects → core
   (driver/browser management, waits, config) → utilities (data, API clients,
   reporting). Dependencies point one way; tests never touch raw driver APIs.
3. **Cross-cutting**: config per environment, secrets handling, logging,
   screenshots/traces on failure, retry + flake policy, test-data strategy.
4. **Execution**: parallelisation model, sharding, CI integration, quality gates.
5. **Rollout**: pilot suite, standards/lint rules, onboarding docs, ownership,
   metrics (flake rate, runtime, escape rate), deprecation plan for the old way.
Panels score the questions you ask and the trade-offs you name more than the
diagram.

### Test pyramid — and when to break it
Many unit, fewer API/contract, fewest UI E2E: cost and flake risk rise up the
pyramid, so push checks down to the cheapest level that can catch the bug.
Break it deliberately when: the product is a thin UI over third-party APIs
(API tests can't cover your value), or legacy code has no unit-test seams
(characterisation E2E first, refactor later). The pyramid is a cost argument,
not a religion — state your ratio and why.

### Flaky test strategy, end to end
Prevention: auto-waiting, role/test-id locators, isolated data, no sleeps, no
shared state, deterministic clocks/network where possible. Detection:
retry-pass tracking, flake dashboard, ownership per test. Response: quarantine
with expiry, classify (timing/data/environment/product), fix root cause or
delete. Culture: a flaky test is a bug with an owner, and deleting a
low-value flaky test is a legitimate fix. Target: <1% flake rate on merge gates.

### Test data strategy
Factories/builders with sensible defaults and per-test overrides; seed via API
(fast, reliable) over UI; unique data per run for parallelism; cleanup in
teardown or disposable namespaces/tenants; synthetic PII-safe data, never
copied production data. Static shared accounts/data are the top flake source
in mature suites. For destructive flows, data must be recreatable — if a test
can only run once, it's a manual test wearing automation clothes.

### Reporting that people actually use
Per-run: pass/fail/flake counts, duration trend, failure clusters (same root
cause grouped), links to traces/videos/logs, environment/build identifiers.
Per-release: coverage of critical journeys, escaped defects, flake rate.
Allure/Playwright HTML/JUnit XML into CI are implementation details; the
senior point is designing for the consumer — developer debugging a failure,
manager judging release risk, auditor needing evidence.

### Choosing tools: a decision framework
Criteria: team skills, browser/platform coverage, speed/flake characteristics,
ecosystem (CI, reporting, cloud grids), hiring market, maintenance burden,
exit cost. Run a time-boxed spike on real tests from your app (not vendor
demos) and measure: authoring time, runtime, flake rate, debug experience.
Document the decision (ADR) so it can be revisited with evidence.

### Scaling a suite from 100 to 5,000 tests
Sharding + parallelism to hold feedback time; test impact analysis for PRs;
ownership model (teams own their tests; platform team owns framework);
standards enforced by lint/review, not wiki pages; deletion discipline —
coverage of risk, not test count, is the goal. Watch for the long tail:
the slowest 5% of tests often dominate runtime; profile and fix or demote
them to nightly.

### What not to automate
One-off checks, tests for features about to be deleted, pixel-perfect visual
checks beyond key screens (use visual regression selectively), third-party
behaviour you don't control, and anything where manual/exploratory testing
finds more per hour. Saying no, with reasoning, is a senior skill.

### Quality gates and release criteria
Define merge gates (unit + contract + smoke, flake budget) vs. release gates
(full regression, performance smoke, accessibility checks, known-issue
review). Gates must be fast and trusted; a gate people bypass is worse than
none because it teaches bypassing. Track gate bypasses and escaped defects
to tune the gates.
