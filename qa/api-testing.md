# API Testing Q&A

### What do you assert beyond status code 200?
Response schema/shape (types, required fields, no unexpected nulls), business
values (totals, state transitions), headers (content type, caching, correlation
IDs), error contract on failure paths (code, message shape), and side effects
(a POST actually persisted — verified via GET or DB). Status-only assertions
pass while the API returns empty or wrong data; schema + value assertions are
the difference between a smoke check and a test.

### Rest Assured essentials
Fluent given/when/then; request/response specifications (`RequestSpecBuilder`)
to centralise base URI, auth, and logging; JSON path extraction
(`response.jsonPath().getString(...)`); schema validation against JSON Schema;
and filters for logging on failure only. Senior points: build specs per
environment, never hardcode tokens, extract and reuse IDs across steps via
test-data factories rather than chaining tests to each other, and assert with
Hamcrest matchers for readable failures.

### Playwright API testing (`request` fixture)
`APIRequestContext` shares cookies/storage state with the browser context, so
you can seed data via API and verify in UI (or vice versa) in one test — the
fastest reliable setup pattern. Use it for auth token acquisition, data
seeding/cleanup, and pure API suites when the team already runs Playwright,
avoiding a second framework. Dispose contexts properly and keep API tests
independent of UI availability.

### Contract testing vs. schema validation vs. E2E
Schema validation checks one response against an expected shape. Consumer-driven
contract testing (e.g. Pact) checks that a provider still satisfies what
consumers actually depend on, verified in both pipelines — it catches breaking
changes before deployment without brittle full-stack E2E. E2E proves the
integrated system works but is slow and flaky as a contract mechanism. Senior
answer: contract tests at service boundaries, schema checks in API suites, a
thin E2E layer for critical journeys.

### Auth strategies in API tests
OAuth2 client-credentials or password grant for service accounts, token caching
with expiry awareness (don't fetch a token per test — rate limits and slowness),
one identity per role for authorisation tests (401 vs. 403 distinction matters:
unauthenticated vs. authenticated-but-not-allowed). Secrets from CI secret
stores/env vars, never in the repo; rotate test credentials like real ones.

### Testing error paths, pagination, idempotency, rate limits
Error paths: malformed JSON, missing fields, wrong types, boundary values —
assert the error contract, not just 4xx. Pagination: walk pages and assert no
duplicates/gaps, stable ordering, correct total/links (see
`coding/api-validation.ts`). Idempotency: repeat a POST with the same
idempotency key and assert one resource created. Rate limits: assert 429 +
`Retry-After` handling rather than hammering shared environments.

### How do you test async/eventual-consistency APIs?
Poll with a deadline and backoff (`expect.poll` in Playwright, Awaitility in
Java) instead of fixed sleeps; assert the eventual state, and treat timeout as
a failure with the last observed state in the message. Distinguish "not yet"
from "never": check intermediate states are valid transitions, and design
timeouts from the system's actual SLA, not optimism.

### API test data: seeding and cleanup
Create data through the API under test or a dedicated test-data service, with
unique identifiers per run (UUIDs, timestamps) so parallel runs never collide.
Clean up in teardown even on failure (`finally`/fixture teardown), or design
data to be disposable (namespaced tenants, TTL). Shared static data ("user
12345") is the top cause of API suite flakiness in parallel CI.

### Performance smoke checks in functional suites
Assert response-time budgets loosely (e.g. p95 via repeated calls in a
dedicated job) to catch order-of-magnitude regressions; real load testing
belongs in k6/JMeter with production-like data volumes. Never gate merges on
tight timing thresholds from shared CI runners — that's a flake generator.
