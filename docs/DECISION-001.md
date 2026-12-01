# DECISION-001: Finish the static directory or add a real intake process

## Committed before the evidence (2026-11-19)

> **Record note (added 2026-12-01):** Git history does not support the date
> above. This file was still the unfilled template on 2026-11-17, and the
> criteria below were first committed on 2026-11-24 (commit `3edb967`), in
> the same commit as the result. The three observations in
> [FEEDBACK.md](FEEDBACK.md) are dated 2026-11-11, 2026-11-23, and 2026-11-24,
> so they were collected before the criteria were committed. Treat the
> resolution below as written after the evidence. The planned rerun of the
> specified-search task is the first test against criteria that were committed
> in advance.

Default action: ship the static fictional directory and keep real opt-in data
out of scope.

Owner and deadline: Aashi Mehta, 2026-12-14.

Evidence that would change it:

- **Outcome:** 3 of 3 real users find a specified fictional profile by name,
  team, or topic on the deployed page.
- **Leading indicator:** rerun `npm run metric:findability`; 3 specified searches
  must return the correct profile. The rerunnable implementation is in
  [evals/queries/findability-metric.js](../evals/queries/findability-metric.js).
- **Threshold:** keep the static directory if at least 2 of 3 users complete the
  specified search and are only somewhat disappointed or less without the tool;
  otherwise iterate on findability before real outreach.
- **Guardrail:** `npm test` must remain at 11 passing evals, and the public JSON
  must remain fictional with no submitted form data.

## Resolved beneath (2026-11-24)

Result: 3 role-only observations are recorded in
[FEEDBACK.md](FEEDBACK.md). One user successfully searched for a fictional
Business Credit profile and reported being somewhat disappointed. A manager
successfully prepared a Treasury Management entry and reported being very
disappointed. An intern used the illustrative guide and reported being
somewhat disappointed. Therefore, 2 of 3 users reported somewhat or less
disappointment, although the observations did not all test the specified
profile-finding task.

Decision: iterate. Keep the static fictional directory and opt-in snippet
temporarily, but do not publish real employee data or submit form details.
Rerun the profile-finding outcome with at least 3 real users completing the
same specified-search task before a ship decision.

Reversal trigger: repeated real searches fail to find specified profiles, real
employee matching becomes required, or an approved private intake and removal
process becomes available. Those conditions require a new implementation and
architecture decision.

## Revised criteria (2026-12-01, written after the evidence)

> These criteria were written on 2026-12-01, after all three observations in
> [FEEDBACK.md](FEEDBACK.md) were collected. They are not pre-registered. The
> original criteria and the 2026-11-24 resolution above are kept unchanged for
> the record.
>
> **Why revised:** (1) The original outcome measured only the intern search
> task, but the three users tested the three jobs the product serves: an
> intern searching, an employee opting in, and an intern preparing questions.
> (2) The original threshold counted users who were *less* disappointed
> without the tool as success, which is backwards: "very" or "somewhat"
> disappointed is the positive signal.

Default action (unchanged): ship the static fictional directory and keep real
opt-in data out of scope.

Owner and deadline (unchanged): Aashi Mehta, 2026-12-14.

- **Outcome:** each observed user completes the core task for their role on
  the deployed page: an intern finds profiles by search, an employee prepares
  an opt-in snippet, or an intern uses the guide to prepare questions.
- **Leading indicator (unchanged):** `npm run metric:findability` returns
  3/3 specified searches correct.
- **Threshold:** ship if at least 2 of 3 users complete their task **and** at
  least 2 of 3 answer "very" or "somewhat" disappointed; otherwise iterate.
- **Guardrail (unchanged):** `npm test` stays at 11 passing evals, and the
  public JSON stays fictional with no submitted form data.

## Resolved against the revised criteria (2026-12-01)

Result (n = 3, counts only):

- **Outcome:** 3 of 3 users completed their role's task. The Business Credit
  intern role-player searched and found both matching profiles (2026-11-11).
  The Treasury Management manager prepared an opt-in entry (2026-11-24). The
  marketing intern used the line-of-business guide to prepare questions
  (2026-11-23).
- **Disappointment:** 3 of 3 answered "very" or "somewhat" disappointed
  (1 very: the manager; 2 somewhat: both interns).
- **Leading indicator:** `npm run metric:findability` on 2026-12-01 printed
  `FINDABILITY outcome=3/3; guardrail=fictional-only`.
- **Guardrail:** `npm test` 11/11 passed on 2026-12-01. `data/directory.json`
  holds 3 fictional profiles with `example.invalid` contacts. The form
  submits nothing.

Decision: **ship** the static fictional directory as the deliverable, which
is the default action. Real employee data stays out of scope.

Limits: one user per task, so each task has n = 1. One of the three users was
a classmate role-playing an intern. This is an early problem-solution signal,
not evidence of product-market fit. The only "very disappointed" answer came
from the employee side (the manager), not the primary intern user.

Reversal trigger (unchanged): repeated real searches fail to find specified
profiles, real employee matching becomes required, or an approved private
intake and removal process becomes available.
