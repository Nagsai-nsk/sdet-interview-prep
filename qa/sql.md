# SQL Q&A

### INNER vs. LEFT JOIN — and the classic test-validation use
INNER returns only matching rows; LEFT returns all left rows with NULLs where
the right side has no match. Validation use: find orphaned/missing records —
`SELECT ... FROM orders o LEFT JOIN payments p ON p.order_id = o.id WHERE
p.id IS NULL` finds orders with no payment. That anti-join pattern is the
single most useful SQL trick in data validation testing.

### `WHERE` vs. `HAVING`, `GROUP BY` pitfalls
WHERE filters rows before grouping; HAVING filters groups after aggregation.
Pitfall: selecting non-aggregated columns not in GROUP BY (error in strict
modes, arbitrary row in lax ones). Another: `COUNT(*)` vs. `COUNT(col)` —
the latter skips NULLs, which changes results exactly when data is dirty,
i.e. exactly when you're testing.

### Find duplicates / second-highest salary style questions
Duplicates: `GROUP BY col HAVING COUNT(*) > 1`. Nth highest: window function
`DENSE_RANK() OVER (ORDER BY salary DESC)` filtered to rank N — handles ties
correctly, unlike `LIMIT 1 OFFSET n` hacks. Know the difference between
ROW_NUMBER (unique), RANK (gaps after ties), DENSE_RANK (no gaps).

### Window functions in validation work
Running totals, lag/lead to compare consecutive rows (status transition
audits: did an order skip a state?), row_number to pick latest record per
entity (`ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)`,
filter = 1). Latest-per-group is the query interviewers and real jobs both love.

### NULL semantics that bite testers
`NULL = NULL` is not true — use `IS NULL`. `NOT IN` with a NULL in the subquery
returns no rows at all (use `NOT EXISTS`). Aggregates ignore NULLs except
COUNT(*). Outer joins manufacture NULLs that then break downstream filters.
Half of "the data looks wrong" investigations are NULL semantics.

### Indexes: what you'd check when a validation query is slow
`EXPLAIN` the plan; look for full table scans on large tables, missing index
on join/filter columns, functions on indexed columns (`WHERE DATE(created_at)
= ...` defeats the index — use a range instead), and implicit type conversions.
Testers don't tune production DBs, but a senior SDET reads a plan and files an
informed bug.

### Transactions and isolation, briefly
ACID; isolation levels trade consistency for concurrency (read committed is
the common default; repeatable read/serializable prevent more anomalies at
more cost). Testing angle: concurrent updates, lost-update scenarios, and why
your test's uncommitted data is invisible to the app under test — a classic
"seeded data not found" cause when seeding inside a transaction that never
commits.

### Validating ETL / report data
Row counts source vs. target, checksum/hash aggregates per partition,
anti-joins both directions (missing and extra), spot-check transformations
with known inputs, boundary dates/timezones (UTC vs. local is where reports
lie). Reconcile totals with `SUM` grouped by the report's dimensions rather
than eyeballing samples.

### Safe SQL habits in shared environments
Always `WHERE` on UPDATE/DELETE (and SELECT-count first), wrap destructive
test-data fixes in transactions you can roll back, use parameterised queries
in framework code (SQL injection applies to test code too when data comes
from files/APIs), and never run unfiltered queries against production-sized
tables from a test.
