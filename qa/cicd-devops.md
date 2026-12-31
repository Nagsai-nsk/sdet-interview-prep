# CI/CD & DevOps Q&A

### Design a CI pipeline for a test suite — stages and gates
Lint/compile → unit → API/contract → UI (sharded) → report/publish. Fast,
deterministic stages gate merges; slower suites run on merge to main or
nightly with alerting. Quality gates: build fails on test failure, coverage
*trend* (not an absolute % that invites gaming), flake budget. Every stage
publishes artifacts (reports, traces, videos) so failures are debuggable
without re-running.

### Jenkins vs. GitHub Actions — honest comparison
Jenkins: self-hosted, plugin ecosystem, full control, you own upgrades/agents/
security patching. GitHub Actions: hosted runners, YAML in-repo, marketplace
actions, per-minute billing, matrix builds built in. Migration drivers are
usually maintenance cost and developer experience, not capability. Either way:
pipeline as code, versioned with the tests, no snowflake agents configured by
hand.

### Docker for test execution — why and how
Same image locally and in CI kills "works on my machine" (browser, fonts,
timezone, OS libs pinned). Official Playwright images ship browsers + deps.
Senior details: pin versions, run as non-root where possible, mount report
dirs as volumes/artifacts, use `--ipc=host` or adequate `/dev/shm` for Chromium
stability, and keep images slim with multi-stage builds for compiled stacks.

### Making CI faster: the toolbox, in order of ROI
1. **Parallelise/shard** across workers and machines.
2. **Cache** dependencies and browser binaries keyed on lockfiles.
3. **Fail fast** on smoke subset before the full suite.
4. **Test impact analysis** — run tests affected by the change on PRs, full
   suite on main/nightly.
5. **Cut waste**: UI login per test, fixed sleeps, oversized artifacts,
   sequential data setup that could be API-seeded in parallel.
Measure commit-to-signal time; optimise the bottleneck you measured, not the
one you imagine.

### Flaky tests in CI: policy, not vibes
Detect (retry-pass tracking, flake-rate dashboard), quarantine (remove from
merge gate into a tracked quarantine suite with an owner and expiry), fix or
delete by the deadline. A quarantined test without an owner/date is a deleted
test with extra steps. Report flake rate alongside pass rate — a green build
with 8% retries is not green.

### Secrets and environments in pipelines
Secrets from the CI secret store, injected as env vars, masked in logs, scoped
per environment, rotated. Config per environment via variables/files, never
branches. Ephemeral preview environments per PR are the gold standard for UI
tests; shared staging is a contention and data-pollution source — if you must
share, namespace test data per run.

### Branch protection and merge queues
Required checks (unit + smoke + contract) before merge, required reviews,
no direct pushes to main. Merge queues test the *combined* result of queued
PRs, catching semantic conflicts that per-PR CI misses. Test suites that are
too slow/flaky to be required checks are a strategy problem to escalate, not
a reason to bypass gates quietly.

### Observability for test infrastructure
Dashboards: pass/flake rate by suite, duration trend, top failing tests,
infrastructure vs. product failure split. Alerts on nightly failures to the
owning team with report links. Treat the test platform as a product with
users (developers) — if its signal is slow or noisy, people route around it.
