---
description: Complete final-project documentation fixes without inventing evidence
---

Read `context/CLAUDE.md`, `context/STANDARDS.md`, `context/FEATURES.md`, and
the relevant files in `docs/`.

Preserve the user's real observations and do not turn placeholders or
proposed examples into fabricated evidence.

Add or repair only missing process artifacts: decision criteria, feedback
evidence, judgment evaluation, DDR records, and the final-iteration audit.

Verification is required:
- Run `npm test`.
- Run `git diff --check`.
- Verify the deployed URL only by an HTTP check.

Leave every human-dependent result pending until a real grader or user supplies
the evidence.
