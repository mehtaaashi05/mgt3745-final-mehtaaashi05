# Self-Review

| Criterion | Evidence (link) | What I would improve |
|---|---|---|
| Specification | [PROJECT.md](../context/PROJECT.md), [FEATURES.md](../context/FEATURES.md), [USERS.md](../context/USERS.md) | Real-user evidence is recorded (n = 3, one user per task); a same-task rerun with more users would strengthen the findability claim. |
| Architecture | [ADR-002.md](ADR-002.md), [ARCHITECTURE.md](../context/ARCHITECTURE.md) | Revisit static curation only if an approved private opt-in and removal process is funded. |
| Implementation | [app.js](../app.js) (F-01c/F-01f hand-built, [DDR-006](DDR-006.md)), [index.html](../index.html), [styles.css](../styles.css), [directory.json](../data/directory.json) | Improve the local request experience only after real findability evidence identifies a need. |
| Delegation | [DDR-LOG.md](DDR-LOG.md), [DDR-002](DDR-LOG.md) | Preserve pre-build DDR commits and verify the output independently; do not treat a builder as the only grader. |
| Verification | [EVALS.md](../context/EVALS.md), [f01.test.js](../evals/f01.test.js), [f04-guide.test.js](../evals/f04-guide.test.js), [FEEDBACK.md](FEEDBACK.md) | Second-grader judgment recorded 2026-12-01 (5 of 5 Pass, [judgment.md](../evals/judgment.md)); keep distinguishing code verification from three small real-user observations. |
| Communication | [README.md](../README.md), [DEPLOY.md](DEPLOY.md), [FEEDBACK.md](FEEDBACK.md), [DECISION-001.md](DECISION-001.md) | Keep the resolved decision and production boundary explicit. |
| Craft | [STYLE.md](../context/STYLE.md), [STANDARDS.md](../context/STANDARDS.md), [DESIGN.md](../context/DESIGN.md) | Keep design tokens synchronized and continue to keep failures visible on the page. |

## Homogenization Check
What about this deliverable could AI not have generated without you?

The human-specific evidence is the framing from my interviews, the explicit
static-architecture Gate, the 2026-09-28 RAT and Prediction Stake, the rejected
and accepted delegated approaches, and the decision criteria. The 11 passing
code evals verify implementation behavior, but they cannot establish real
employee matching or job-changing value. The remaining human decision will be
whether real users completing the deployed task support keeping or changing the
static scope.
