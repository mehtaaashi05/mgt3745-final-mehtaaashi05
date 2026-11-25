# DECISION-001: Finish the static directory or add a real intake process

## Committed before the evidence (2026-11-19)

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
