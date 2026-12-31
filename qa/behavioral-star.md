# Behavioral Questions — STAR Templates

> The frames below are **templates with illustrative placeholders**, not claims
> about any specific person. Fill them with your own real projects, numbers, and
> outcomes — interviewers probe details, and invented stories collapse under
> follow-up questions.

## The STAR structure (2 minutes, spoken)

- **Situation** (20s): context, stakes, constraints.
- **Task** (15s): your specific responsibility — say "I", not "we", for your part.
- **Action** (60s): decisions and trade-offs, not a task list. What options did
  you reject, and why?
- **Result** (25s): measured outcome + what you learned / would do differently.

Prepare six stories covering: technical leadership, conflict, failure, ambiguity,
mentoring/influence, and delivery under pressure. One strong story often serves
two prompts with a different emphasis.

## Template frames

### 1. Framework migration / modernisation
- S: "Our suite on [legacy tool] had a [X]% flake rate and [Y]-minute CI time;
  releases were gated on manual re-runs."
- T: "I owned the evaluation and migration plan for [team/product]."
- A: "I spiked [new tool] on our ten flakiest tests, measured flake/runtime
  against baseline, proposed a strangler migration (new tests in new tool,
  migrate by risk), and set a deletion date for the old suite. I rejected a
  big-bang rewrite because [reason]."
- R: "Flake rate [X→Y]%, CI [A→B] minutes, old suite deleted by [date].
  Lesson: [e.g. locator conventions agreed with frontend mattered more than
  the tool switch]."

### 2. Conflict with development/product
- S: "A release was blocked by failing tests; pressure to waive the gate."
- T: "As QA lead I had to give a risk-based recommendation."
- A: "I classified failures (product vs. test vs. environment), quantified
  user impact of the real defects, proposed shipping with [feature flag /
  scoped rollback / hotfix plan], and documented the accepted risk with the
  decision owner."
- R: "[Outcome]; afterwards we added [gate/process change] so the decision
  is data-driven next time."

### 3. A failure you owned
- S: "A production defect escaped that our suite should have caught."
- T: "I led the post-incident review for testing."
- A: "Root cause was [coverage gap / mocked dependency hid contract change /
  flaky test had been quarantined without owner]. I added [contract test /
  quarantine expiry policy / coverage of the journey] and shared the findings
  with the wider org."
- R: "No recurrence in [period]; the policy change caught [later example]."

### 4. Ambiguity / no requirements
- S: "New feature, vague acceptance criteria, fixed launch date."
- T: "Define a test strategy with incomplete information."
- A: "Risk-based charter: mapped user journeys, agreed must-not-break list
  with product, exploratory sessions paired with developers, automated only
  the stable critical paths."
- R: "Launched on time with [defect outcome]; the charter became the team's
  template for [similar work]."

### 5. Mentoring / raising the bar
- S: "Team of [N] with mixed automation experience; inconsistent test quality."
- T: "Raise quality without becoming a bottleneck reviewer."
- A: "Introduced [lint rules / PR checklist / pairing rotation / office hours],
  wrote the framework onboarding guide, and measured review turnaround and
  flake rate before/after."
- R: "[Metrics]; two engineers now own [areas] independently."

### 6. Delivery under pressure
- S: "[Regulatory/client] deadline, scope larger than capacity."
- T: "Decide what to test, automate, or explicitly not do."
- A: "Prioritised by risk × usage, automated regression for critical paths,
  manual exploratory for the rest, daily risk report to stakeholders so
  trade-offs were visible early."
- R: "Delivered [outcome]; deferred items tracked with owners, none became
  production incidents."

## Delivery tips

- **Numbers or it didn't happen**: flake %, CI minutes, defect counts, hours saved.
- **Name the trade-off** in every story — seniority is visible in rejected options.
- **End with learning**: "what I'd do differently" unprompted signals maturity.
- **Keep a story bank** in a private doc: prompt → story → metrics; refresh
  before each interview loop.
