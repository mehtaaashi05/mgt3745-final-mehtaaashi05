# Self-Review

| Criterion | Evidence (link) | What I would improve |
|---|---|---|
| Specification | [PROJECT.md](../context/PROJECT.md), [FEATURES.md](../context/FEATURES.md), [USERS.md](../context/USERS.md) | Real-user evidence is recorded (n = 3, one user per task); a same-task rerun with more users would strengthen the findability claim. |
| Architecture | [ADR-002.md](ADR-002.md), [ARCHITECTURE.md](../context/ARCHITECTURE.md) | Revisit static curation only if an approved private opt-in and removal process is funded. |
| Implementation | [app.js](../app.js) (F-01c/F-01f hand-built, [DDR-006](DDR-006.md)), [index.html](../index.html), [styles.css](../styles.css), [directory.json](../data/directory.json) | Improve the local request experience only after real findability evidence identifies a need. |
| Delegation | [DDR-LOG.md](DDR-LOG.md), [DDR-002](DDR-002.md), [DDR-006](DDR-006.md), [DDR-007](DDR-007.md) | Preserve pre-build DDR commits and verify the output independently; do not treat a builder as the only grader. |
| Verification | [EVALS.md](../context/EVALS.md), [f01.test.js](../evals/f01.test.js), [f04-guide.test.js](../evals/f04-guide.test.js), [FEEDBACK.md](FEEDBACK.md) | Second-grader judgment recorded 2026-12-01 (5 of 5 Pass, [judgment.md](../evals/judgment.md)); keep distinguishing code verification from three small real-user observations. |
| Communication | [README.md](../README.md), [DEPLOY.md](DEPLOY.md), [FEEDBACK.md](FEEDBACK.md), [DECISION-001.md](DECISION-001.md) | Keep the resolved decision and production boundary explicit. |
| Craft | [STYLE.md](../context/STYLE.md), [STANDARDS.md](../context/STANDARDS.md), [DESIGN.md](../context/DESIGN.md) | Keep design tokens synchronized and continue to keep failures visible on the page. |

## Homogenization Check
What about this deliverable could AI not have generated without you?

I interviewed a program manager ([INT-01](../context/USERS.md)) and an intern ([INT-02](../context/USERS.md)). Their stories showed that fear of disloyalty delays exploration even when managers respond positively, leading me to reframe the problem from "help interns transfer" to "help curiosity not look like disloyalty" ([`USERS.md`](../context/USERS.md), [`FEATURES.md`](../context/FEATURES.md)).

I made the remaining human decisions: rejecting generated F-04 scope that drifted from [`STYLE.md`](../context/STYLE.md), backing out my own merged PR #3 and rebuilding the directory as static JSON ([`DDR-002.md`](DDR-002.md), [`DDR-004.md`](DDR-004.md), [`ADR-002.md`](ADR-002.md)), keeping every profiles fictional and opt-in data local, and writing the blank-field gate by hand ([`DDR-006.md`](DDR-006.md)). Three users and an independent 5-of-5 Pass suggest early problem-solution fit ([`FEEDBACK.md`](FEEDBACK.md), [`judgment.md`](../evals/judgment.md)), but do not prove product-market fit or real matching.
