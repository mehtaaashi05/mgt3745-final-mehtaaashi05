# Team Explorer Directory

**One sentence:** This static prototype lets interns search fictional curated profiles and explore example line-of-business guides; its opt-in form only prepares a local JSON snippet.

**Deployed URL:** [Deployed Build](https://mehtaaashi05.github.io/mgt3745-final-mehtaaashi05/)

**Status:** Static JSON search and local request-snippet preview are deployed. `npm test` passes 11/11 evals. The form does not submit or publish requests. Profiles are fictional; no approved private opt-in or opt-out channel exists, so do not enter real employee data.

**Hours spent:** 12-14 hours

## See It Work
![See It Work](docs/img/see-it-work.png)
The page loads fictional profiles from `data/directory.json` and a line-of-business guide for Business Credit and Treasury Management. Search by name, team, or topic. The opt-in form prepares a JSON snippet on your device only; it does not add an entry.

Three real users (an intern interested in Business Credit, a Treasury Management manager, and a marketing intern) were observed on the deployed page; see [FEEDBACK.md](docs/FEEDBACK.md). Each completed their role's task, and [DECISION-001](docs/DECISION-001.md) resolves to ship under revised criteria that are dated and marked as written after the evidence. Automated tests use fictional records and do not establish that interns can contact real employees.

## Who It Is For

The primary user is the hesitant explorer: an intern who wants firsthand information about another team without it reading like a transfer request. The current prototype supports the search task and offers example questions, but its fictional profiles and lack of an approved private opt-in process mean it does not connect interns with real employees.

## Run It

```bash
npm install
npm test
python3 -m http.server 8000
```

Then open http://localhost:8000.

## The Record

### Framing and specification (`context/`)

| Artifact | Link |
|---|---|
| Problem, reframe, success measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and job statements | [context/USERS.md](context/USERS.md) |
| Features (EARS rows, Kano, exclusions) | [context/FEATURES.md](context/FEATURES.md) |
| Architecture, diagram, trust boundary | [context/ARCHITECTURE.md](context/ARCHITECTURE.md) |
| Evals, RAT, Prediction Stake, error log, verdicts | [context/EVALS.md](context/EVALS.md) |
| Tools and dependency ledger | [context/TOOLS.md](context/TOOLS.md) |
| Style tokens and refusals | [context/STYLE.md](context/STYLE.md) |
| Design tokens | [context/DESIGN.md](context/DESIGN.md) |
| Coding standards | [context/STANDARDS.md](context/STANDARDS.md) |
| Reusable skills and delegation patterns | [context/SKILLS.md](context/SKILLS.md) |
| Agent rules | [context/CLAUDE.md](context/CLAUDE.md), [context/AGENTS.md](context/AGENTS.md) |

### Decisions, delegation, and evidence (`docs/`)

| Artifact | Link |
|---|---|
| Architecture decisions | [docs/ADR-001.md](docs/ADR-001.md) (superseded), [docs/ADR-002.md](docs/ADR-002.md) (current) |
| Delegation log | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Delegation records | [DDR-001](docs/DDR-001.md), [DDR-002](docs/DDR-002.md), [DDR-003](docs/DDR-003.md), [DDR-004](docs/DDR-004.md), [DDR-005](docs/DDR-005.md), [DDR-006](docs/DDR-006.md) (hand-built Must-be), [DDR-007](docs/DDR-007.md) |
| Decision memo | [docs/DECISION-001.md](docs/DECISION-001.md) |
| Real-user feedback | [docs/FEEDBACK.md](docs/FEEDBACK.md) |
| Scaffold audits | [docs/AUDIT.md](docs/AUDIT.md) |
| Deployment notes | [docs/DEPLOY.md](docs/DEPLOY.md) |
| Self-review with Homogenization Check | [docs/SELF-REVIEW.md](docs/SELF-REVIEW.md) |
| Sourcing Audit | [docs/SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md) |

### Evals (`evals/`)

| Artifact | Link |
|---|---|
| Code evals (`npm test`) | [evals/f01.test.js](evals/f01.test.js), [evals/f04-guide.test.js](evals/f04-guide.test.js) |
| Judgment eval (second grader) | [evals/judgment.md](evals/judgment.md) |
| Decision metric (`npm run metric:findability`) | [evals/queries/findability-metric.js](evals/queries/findability-metric.js), [evals/queries/README.md](evals/queries/README.md) |

### Scaffold pointers (`.github/` and root)

| Artifact | Link |
|---|---|
| Root agent pointer | [AGENTS.md](AGENTS.md) |
| Copilot pointer | [.github/copilot-instructions.md](.github/copilot-instructions.md) |
| Prompt files | [.github/prompts/](.github/prompts/) ([audit](.github/prompts/audit.prompt.md), [ddr](.github/prompts/ddr.prompt.md), [final-project-fixes](.github/prompts/final-project-fixes.prompt.md)) |
| Eval instructions | [.github/instructions/evals.instructions.md](.github/instructions/evals.instructions.md) |
| Pull request template | [.github/pull_request_template.md](.github/pull_request_template.md) |
| Pages deploy workflow | [.github/workflows/pages.yml](.github/workflows/pages.yml) |

This project has no backend and calls no AI model, so there is no `worker/`
directory (removed on 2026-11-11; see [ADR-002](docs/ADR-002.md)).

## Dating note
This repository was created from the course template on 2026-11-02, with earlier project work brought in by the initial commit, so its git history starts then. The RAT and Prediction Stake in `context/EVALS.md` are dated 2026-09-28, before the F-04 generation on 2026-09-30, but this repository's history cannot independently show that. The Stake text was edited on 2026-11-11 when the architecture changed to static curated JSON (commit `497619d`).

## AI Use

Historical F-04 drafts from bolt.new and Google AI Studio were reviewed and edited in the workspace; their extra packages were not retained. GitHub Copilot assisted with the static-directory implementation and documentation, except the F-01c/F-01f blank-field rejection in `buildOptInRequest`, which I wrote by hand ([DDR-006](docs/DDR-006.md)). Claude Code (Anthropic) assisted with final-iteration documentation fixes on 2026-12-01 under [DDR-005](docs/DDR-005.md); it changed no application code or evals. These tools are not runtime dependencies. See the [delegation log](docs/DDR-LOG.md) and [Sourcing Audit](docs/SOURCING-AUDIT.md).
