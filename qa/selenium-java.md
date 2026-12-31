# Selenium + Java Q&A

### How does Selenium WebDriver actually work under the hood?
WebDriver is a client speaking the W3C WebDriver protocol (HTTP/JSON) to a
browser driver (ChromeDriver, GeckoDriver), which controls the browser via its
own automation protocol (CDP for Chromium). Each `findElement`/`click` is a
round-trip HTTP call — which is why chatty tests are slow and why every command
can fail independently. Selenium 4 added native CDP access and WebDriver BiDi,
a bidirectional WebSocket protocol for events (console logs, network), closing
the gap with tools that were CDP-native from the start.

### Implicit vs. explicit vs. fluent waits — and the production rule
Implicit wait is a driver-level poll on every `findElement`. Explicit
(`WebDriverWait` + `ExpectedConditions`) waits for a specific condition.
Fluent wait adds custom polling interval and ignored exceptions. The production
rule: **never mix implicit and explicit waits** — they compound unpredictably
(an explicit wait internally calls find, which itself blocks for the implicit
timeout), producing timeouts nobody can reason about. Standardise on explicit
waits with condition-based polling, and ban `Thread.sleep` in review: sleep is
either too short (flake) or too long (slow suite), never right.

### What causes `StaleElementReferenceException`, and how do you design it away?
The DOM node your `WebElement` points to was removed/replaced (re-render,
navigation) after you located it. The reference is to a node, not a query.
Design it away by locating late and acting immediately, re-locating inside
page-object methods instead of caching elements in fields, and avoiding
`@CacheLookup` on dynamic pages. Retrying a click on a stale element without
re-locating is a bug, not a fix.

### How do you handle flaky locators? Rank locator strategies.
Prefer, in order: dedicated test attributes (`data-testid`), ARIA role + accessible
name, label text, stable IDs, CSS, then XPath as last resort. Absolute XPath and
positional selectors break on any layout change; text selectors break on i18n and
copy edits. The senior move is contractual: agree a test-attribute convention
with frontend, enforce it in review, and measure locator breakage per release —
locator strategy is a team agreement, not a personal preference.

### Parallel execution: TestNG vs. JUnit 5, and what breaks first
TestNG: `parallel="methods"` with a thread pool; JUnit 5: `@Execution(CONCURRENT)`
with configuration parameters. What breaks first is shared state: a static
`WebDriver`, shared test data, and tests that assume execution order. The fix is
architectural — driver per thread (`ThreadLocal` or, better, dependency-injected
per-test fixtures), data per test, no inter-test dependencies. Grid/Selenium
Grid 4 (or a cloud grid) distributes across machines; sharding by test class
keeps feedback time flat as the suite grows.

### How do you test file upload/download, alerts, frames, multiple windows?
Upload: `sendKeys` with the absolute path on the `<input type="file">` — no OS
dialog automation. Download: configure the browser download directory via
capabilities/preferences, trigger, then poll the filesystem and assert content,
not just existence. Alerts: `driver.switchTo().alert()`. Frames: switch by
index/name/element and always switch back to default content in teardown.
Windows: capture `getWindowHandles()`, switch by title/URL match rather than
assuming handle order (a `Set` has no order — a classic flake source).

### Page Object Model vs. Screenplay vs. component objects
POM encapsulates a page's locators and actions; done badly it becomes a god
class per page with assertions inside. Keep assertions in tests, actions in page
objects, and extract reusable components (header, table, modal) as component
objects composed into pages. Screenplay (actors, tasks, questions) scales
better for large suites with many user journeys but has a steeper learning
curve. The architect answer: the pattern matters less than the boundaries —
locators in one place, no sleeps, no assertions in page objects, business
language in test names.

### Selenium vs. Playwright — when would you still pick Selenium?
Selenium: broadest browser/device coverage (including Safari via WebDriver,
older browsers), mature Grid/cloud ecosystem, Java/C# team skills. Playwright:
auto-waiting, network interception, tracing, multi-tab/context isolation,
faster and less flaky by design. Migration decision rule: if flake rate and
maintenance cost dominate, migrate incrementally (new tests in Playwright,
strangler pattern); if coverage of exotic browsers/devices dominates, stay.
Never big-bang rewrite a working suite without a measured pain.

### How do you debug a test that fails only in CI?
Compare environments first (browser version, viewport, fonts, timezone, data),
then evidence: screenshot, page source, console/network logs, video/trace on
failure — captured automatically, not added after the fact. Reproduce with the
same seed/data and headless mode locally (or in the same Docker image CI uses).
Classify before fixing: product bug, test bug, environment, or timing. "Re-run
until green" without classification is how suites lose credibility.
