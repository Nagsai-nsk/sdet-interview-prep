# Playwright + TypeScript Q&A

### Why is Playwright less flaky than Selenium, mechanically?
Three mechanisms. (1) **Auto-waiting**: before acting, Playwright waits for the
element to be attached, visible, stable (not animating), enabled, and receiving
events at the click point — actionability checks Selenium leaves to you.
(2) **Web-first assertions**: `expect(locator).toBeVisible()` retries until
timeout instead of asserting once. (3) **Browser contexts**: cheap, isolated
incognito-like sessions per test, so state leakage between tests mostly
disappears. None of this removes the need for good locators and data isolation;
it removes timing guesswork.

### Locators: `getByRole` vs. `getByTestId` vs. CSS
Playwright's recommended order mirrors user perception: `getByRole` (with
accessible name), `getByLabel`, `getByPlaceholder`, `getByText`, then
`getByTestId`, then CSS/XPath. Role-based locators double as accessibility
checks — if the test can't find the button by role, neither can a screen
reader. Use `data-testid` for elements with no meaningful role/name or highly
dynamic text. Strict mode (locator must resolve to exactly one element) catches
ambiguous selectors at authoring time instead of clicking the wrong node.

### Fixtures vs. `beforeEach` — why fixtures win at scale
Fixtures are composable, lazily instantiated, dependency-aware setup/teardown
units with proper cleanup (code after `await use(...)`). A `loggedInPage`
fixture, an API-seeded `testUser` fixture, a `cartWithItems` fixture — tests
declare what they need and pay only for that. `beforeEach` chains force every
test through the same setup and hide dependencies. Fixtures are also how you
share setup across files via `test.extend` without inheritance hierarchies.

### How do you handle authentication efficiently?
Log in once in a setup project, save `storageState` (cookies + localStorage) to
a file, and reuse it across tests via project dependencies. For multiple roles,
one storage state per role. Refresh it when tests start failing on auth, and
never commit the state file — it contains live session tokens. For APIs, prefer
token acquisition via request over UI login entirely: UI login in every test is
slow and couples every test to the login page's health.

### Network interception: `page.route` use cases and dangers
Mock slow/flaky third parties, simulate error states (500s, timeouts, empty
data), block analytics/ads for speed, and assert requests were made. Dangers:
over-mocking turns E2E tests into fiction — if you mock your own API, you're
testing the mock. Rule: mock what you don't own or can't control; contract-test
what you do own; keep a small set of true end-to-end tests unmocked.

### Parallelism, sharding, and retries — sane defaults
Workers run test files in parallel; fully-parallel mode runs tests within files
too (requires true isolation). Shard across CI machines with `--shard=i/n` and
merge reports. Retries: 1–2 in CI to absorb infrastructure noise, **zero
locally** so flakes surface during development — and every retried-then-passed
test is logged as flaky and triaged, not silently forgiven. A retry policy
without flake tracking is a flake-hiding policy.

### Trace viewer and debugging workflow
Enable `trace: 'on-first-retry'` (or `retain-on-failure`): DOM snapshots,
network, console, and source per action, replayable in the trace viewer.
Debugging order: trace first (what did the page look like at failure), then
`--debug`/inspector locally, then `page.pause()`. This replaces the Selenium-era
screenshot-plus-guesswork loop and is a concrete selling point in migration
discussions.

### TypeScript specifics interviewers probe
`async/await` discipline (every Playwright call returns a promise; a missing
`await` is the #1 beginner bug and causes "test passed but did nothing"),
strict null checks for `textContent()` returning `string | null`, typing
fixtures with generics in `test.extend<{...}>`, and avoiding `any` in page
objects. Also: `expect.poll` and `expect.toPass` for non-locator async
conditions instead of manual retry loops.

### Migrating a legacy suite (e.g. Katalon/Selenium) to Playwright
Strangler pattern: new tests in Playwright immediately; migrate by risk/value
(flakiest and most business-critical first), not file order. Reuse test data
and CI plumbing; rewrite page objects as component objects with role locators
rather than transliterating XPath. Track flake rate and runtime before/after
per migrated area to justify continuing. Set a deletion date for the old suite
— dual maintenance without an end date doubles cost forever.
