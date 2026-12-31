# Java for SDETs Q&A

### `HashMap` internals and why `equals`/`hashCode` matter in test code
HashMap buckets entries by `hashCode`, resolves collisions with linked lists
(treeified beyond 8 entries in a bucket since Java 8). If you use custom
objects as keys (test data, expected results) without overriding both
`equals` and `hashCode` consistently, lookups silently miss — equal objects,
different buckets. Records give you both for free and are ideal for test-data
DTOs. Also know: HashMap is not thread-safe; parallel tests sharing one need
`ConcurrentHashMap` or, better, no shared state.

### `ArrayList` vs. `LinkedList`, `HashSet` vs. `TreeSet` — practical picks
ArrayList: O(1) indexed access, amortised O(1) append — default choice.
LinkedList rarely wins in practice (cache-unfriendly, O(n) access). HashSet for
dedupe/membership; TreeSet when you need sorted order or range queries;
LinkedHashSet for dedupe preserving insertion order (common when comparing
UI lists). Interviewers want the *decision rule*, not Big-O recitation.

### Streams: where they help and where they hurt in frameworks
Help: transforming API responses, filtering test data, collecting IDs —
declarative and concise. Hurt: debugging (opaque stack traces), side effects
inside `map`/`forEach`, and parallel streams in test code (shared thread pool,
ordering surprises). Rule: streams for data transformation, plain loops for
actions with side effects (clicking, asserting) where a debugger and clear
failure line matter.

### Checked vs. unchecked exceptions — framework design stance
Checked exceptions force handling but pollute signatures; modern frameworks
wrap them in unchecked domain exceptions (`TestDataException`,
`EnvironmentException`) with the cause preserved. Never swallow exceptions in
teardown silently — log them; a swallowed cleanup failure becomes tomorrow's
"mystery" data pollution. And never catch `AssertionError` to "continue" a
test unless you're deliberately building soft assertions with a final
`assertAll`.

### OOP/design patterns that actually appear in frameworks
Page Object / component objects (encapsulation), Factory (driver/browser
creation per config), Builder (test-data construction with defaults),
Singleton — usually an anti-pattern in parallel suites; prefer DI/fixtures.
Strategy (locator or environment strategies), Template Method (base test
lifecycle). Name the pattern, the problem it solved, and its cost — pattern
name-dropping without trade-offs reads as memorised.

### Concurrency pitfalls in parallel test execution
Static mutable state (driver, config, counters), shared files (report paths,
downloads), shared test data, and `SimpleDateFormat`-style non-thread-safe
utilities. Fixes: per-thread/per-test instances, unique temp dirs per worker,
immutable config, `java.time` formatters (thread-safe). If a suite "only
fails in parallel", it's shared state until proven otherwise.

### `final`, immutability, and defensive copies
Immutable test-data objects make parallel tests safe by construction. `final`
fields, records, `List.copyOf`. Watch the trap: a `final List` reference can
still be mutated — immutability is about the object graph, not the reference.

### String handling performance and comparison traps
`==` compares references — use `equals` (or `Objects.equals` for null-safety).
String concatenation in loops → `StringBuilder` (though the compiler optimises
simple cases). For test assertions on text, normalise whitespace/case
deliberately and assert on meaningful substrings; exact-match assertions on
rendered UI text break on formatting changes that don't matter.

### Generics basics interviewers check
Type erasure (no `new T()`, no `instanceof List<String>`), bounded wildcards
(PECS: producer-extends, consumer-super), and why raw types are banned in
framework code. A generic `ApiResponse<T>` wrapper or typed data-provider is a
good concrete example to walk through.

### Memory/GC awareness for long suites
Leaked browser processes and unclosed drivers exhaust CI agents long before
heap does — always quit in teardown/`finally`, even on failure. Heap issues in
test JVMs usually come from loading huge payloads/files into memory; stream
large files, cap log attachments in reports. Know how to read a basic heap
dump/`jstat` output well enough to say whether it's leak or sizing.
