# AI Testing Q&A

### What is an AI testing agent, concretely?
An LLM-driven loop with tools: observe (accessibility tree/DOM/screenshot),
plan, act (click/type via Playwright), verify, and iterate — as opposed to a
fixed script. A practical architecture splits roles: planner (test plan from
requirements), explorer (live app exploration), generator (writes deterministic
Playwright code), executor, reviewer (locator/assertion quality gate), healer,
and triage (failure classification, defect filing). Key senior point: the
*output* should usually be deterministic, reviewable test code committed to the
repo — agents generate and maintain tests; CI still runs deterministic tests.
Non-deterministic agents directly in the merge gate are a flake and cost problem.

### What is MCP and why does it matter for testing?
Model Context Protocol is an open standard for connecting LLM clients to tools
and data via servers (Playwright MCP for browser control, Atlassian MCP for
Jira/Confluence, GitHub MCP for repos/PRs). Before MCP, every integration was
bespoke; with it, an agent can explore a live app, read the Jira story, check
existing tests in the repo, and file a defect through standardised tool calls.
Interview depth: know the client/server split, tool schemas, and that tool
permissions/approval gates matter — an agent that can file tickets or merge
PRs needs human approval boundaries.

### Self-healing locators: how, and what are the limits?
When a locator fails, match candidate elements by similarity (attributes, text,
position, surrounding DOM, historical snapshots) and retry with the best match;
some tools use ML models, simpler ones use stored element fingerprints. Limits:
healing can silently click the *wrong* element and pass a test that should
fail — a false green, the worst outcome in testing. Senior stance: heal in a
branch/PR with a human-reviewed diff, log every heal as tech debt, and measure
heal accuracy. Auto-healing directly in CI without review trades visible
failures for invisible ones.

### How do you evaluate LLM-generated tests?
Same gates as human code, plus generation-specific checks: does it compile/run,
are assertions meaningful (mutation-test it: break the app, does the test
fail?), locator quality (role/test-id vs. brittle XPath), no hallucinated APIs
or invented test data, determinism across runs. Track acceptance rate
(generated → merged after review) and defect-escape rate of AI-written tests
vs. human-written. "The AI wrote 500 tests" is a vanity metric; coverage of
risk and maintenance cost are the real ones.

### Testing an LLM-powered feature itself
Non-deterministic output needs evaluation, not exact assertions: golden datasets
of prompts with expected properties, LLM-as-judge with a rubric (calibrated
against human ratings), semantic similarity thresholds, and guardrail tests
(prompt injection, PII leakage, refusal behaviour, output format/schema
compliance). Run evals in CI with score thresholds and trend tracking; a single
pass/fail on one sample proves nothing. Also test the deterministic shell
around the model: timeouts, fallbacks, rate-limit handling, cost caps.

### Where does AI genuinely help vs. hype in QA?
Genuinely: test-case generation from requirements, exploratory charters,
failure triage/summarisation, log analysis, locator suggestions, test-data
generation, migration grunt work (translating suites between frameworks).
Hype: fully autonomous testing with no human review, "zero maintenance"
claims, replacing test strategy with generation volume. The senior answer
quantifies: hours saved, flake-rate change, maintenance cost — measured on
your suite, not vendor benchmarks.

### Risks: data, security, cost
Test prompts/screenshots may contain PII or proprietary UI — know where the
model runs, retention policy, and redaction. Prompt injection via app content
an agent reads (a page telling the agent to exfiltrate data) is a real attack
class for browsing agents; tool allowlists and approval gates mitigate. Cost:
agent loops burn tokens per step; budget per run, cache, and prefer
deterministic execution once tests are generated.

### How would you introduce AI testing to a sceptical team?
Pilot on one painful, measurable problem (flake triage, or generating tests
for an untested module), define success metrics upfront, keep humans approving
every committed artifact, publish results honestly including failures, then
expand. Mandating tools top-down without a measured win creates compliance
theatre; a small proven win creates pull.
