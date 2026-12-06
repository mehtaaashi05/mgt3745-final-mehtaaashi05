# Context Scaffold Audits

## Audit 1: 2026-11-03 (before the November 12 check-in)

| File | Reader | Last changed | Finding | Verdict | PR |
|---|---|---|---|---|---|
| `context/CLAUDE.md` | Copilot | 2026-11-02 | Carried forward from HW5. Its `app.js`/notes rules describe the earlier implementation, but the current root page is still the template and has no `app.js`; keep these rules in view when restoring the application. | Carry forward; check for fit as implementation is rebuilt. | — |
| `context/STANDARDS.md` | Copilot | 2026-11-02 | Carried forward from HW5. Useful security, DOM, and failure-handling rules; some notes are app-specific, and the numbered list has a duplicated `5.`. | Carry forward; note mismatch/numbering for a later context cleanup. | — |
| `context/DESIGN.md` | Copilot | 2026-11-02 | Present, but still has placeholder token values (`<hex>`, `<family>`, `<px>`) and placeholder rationale. Do not use those placeholders as design values. `context/STYLE.md` contains the populated design tokens/rationale. | Carry forward as an unresolved design-context gap; no context file edited. | — |
| `context/FEATURES.md` | Copilot | 2026-11-02 | Carries F-01 directory behavior and the selected HW5 F-04 line-of-business guide criteria. The current `evals/f01.test.js` remains the scaffold's intentional failing placeholder for F-01a, not an evaluation of those carried-forward criteria. | Carry forward; write the first evaluation against the intended feature before implementation changes. | — |
| `context/PROJECT.md` | Copilot | 2026-11-03 | Carries the intern exploration problem, scope, fictional-data constraint, and Worker/D1 boundary from HW5. | Carry forward. | — |
| `context/USERS.md` | Copilot | 2026-11-02 | Carries the two interview syntheses, user profiles, jobs, and journey from HW5. | Carry forward. | — |
| `context/ARCHITECTURE.md` | Copilot | 2026-11-03 | Carries ADR-002 selecting Cloudflare Worker + D1. A `worker/` directory, Worker source/test directories, and Wrangler configuration are present, so this project has a backend. | Carry forward; keep `worker/`. | — |
| `context/TOOLS.md` | Copilot | 2026-11-03 | Carries the declared service trust boundaries, including Cloudflare, GitHub, Copilot, StackBlitz, and Wrangler. | Carry forward; do not add credentials. | — |
| `context/STYLE.md` | Copilot | 2026-11-03 | Carries populated visual tokens, rationale, and interface refusals; reconcile with the incomplete `DESIGN.md` before treating the latter as the token source. | Carry forward; use token names rather than raw values in implementation guidance. | — |

### Changes made
- Recorded the HW5 context carried forward and the gaps found during this first audit. No files in `context/` were changed.
- Kept `worker/`: the carried-forward architecture specifies Worker + D1, and the repository contains Worker source/test directories and `worker/wrangler.toml`.
- `npm test` was not executable from the GitHub repository tools used for this audit. Its expected failure is visible in the checked-in `evals/f01.test.js` placeholder, which calls `assert.fail`; run `npm test` in the project environment to confirm locally. No evaluation was written in this audit.

## Interim review: 2026-11-24 (pre-final context cleanup)

_Originally headed "Audit 2"; relabeled 2026-12-06 so it is not confused with the final Audit 2 below. Its rows are unchanged. Note: its STANDARDS.md row says the duplicate numbering was repaired; it was not repaired until 2026-12-01._

| File | Reader | Last changed | Finding | Verdict | PR |
|---|---|---|---|---|---|
| `context/PROJECT.md` | Copilot | 2026-11-24 | Problem scope is clear, but success measures need to remain outcome/leading/guardrail rather than implementation checklist items. | Keep; success measures added. | — |
| `context/USERS.md` | Copilot | 2026-11-24 | Evidence distinguishes known observations, assumptions, and inferred claims. | Keep. | — |
| `context/FEATURES.md` | Copilot | 2026-11-24 | F-01 and F-04 rows match the static implementation. F-02, F-03, F-05, and F-06 exclusions remain explicit. | Keep. | — |
| `context/DESIGN.md` | Copilot | 2026-11-24 | Placeholder values are replaced with the actual interface tokens and rationale. | Rewrite complete; keep. | — |
| `context/STYLE.md` | Copilot | 2026-11-24 | Token names match the CSS variables and remain usable without raw values in implementation guidance. | Keep. | — |
| `context/ARCHITECTURE.md` | Copilot | 2026-11-24 | Static curated JSON and trust boundary are consistent with the current app. | Keep. | — |
| `context/EVALS.md` | Copilot | 2026-11-24 | 11 code evals pass. Real-user observations and production findings remain separate from code correctness. | Keep; add evidence only and do not inflate synthetic checks into real-user proof. | — |
| `context/AGENTS.md` | Copilot | 2026-11-24 | Agent setup and test instructions match the repository. | Keep. | — |
| `context/CLAUDE.md` | Copilot | 2026-11-24 | Persistent app naming and failure-handling rules are present. | Keep. | — |
| `context/STANDARDS.md` | Copilot | 2026-11-24 | Security and ownership rules are documented; the inherited duplicated numbering was repaired. | Rewrite complete; keep. | — |
| `context/TOOLS.md` | Copilot | 2026-11-24 | Inventory accurately identifies no runtime third-party dependencies and no active AI or database integration. | Keep. | — |
| `context/SKILLS.md` | Copilot | 2026-11-24 | Reusable static-loading and delegation patterns match current implementation. | Keep. | — |
| `README.md` | Copilot | 2026-11-24 | Live URL and run instructions are present; update status to include the final verified test count and remaining evidence gap. | Rewrite complete; keep. | — |
| `docs/DECISION-001.md` | Copilot | 2026-11-24 | Criteria exist and real observations are recorded, but only one observation clearly tested the specified search outcome. | Keep; iterate and rerun that outcome. | — |
| `docs/FEEDBACK.md` | Copilot | 2026-11-24 | Three role-only observations exist, but they are not all identical findability tests. | Keep; add evidence only. | — |
| `docs/SELF-REVIEW.md` | Copilot | 2026-11-24 | Template is replaced with evidence-linked findings and an explicit evidence boundary. | Rewrite complete; keep. | — |

### Verdict

The static product and code evals are ready for final iteration. The remaining
release blockers are an independent judgment result and a December final audit.

## Audit 2: 2026-12-06 (final iteration)

**Method:** Claude Code gathered the facts with
[audit.prompt.md](../.github/prompts/audit.prompt.md) (last-changed date from
`git log`, files and features named, overlaps or conflicts, vendor names). Claude
Code recommended the verdicts at my request and I accepted them
([DDR-008](DDR-008.md)).

**Timing:** performed 2026-12-06, three days before the Dec 9 to 14
final-iteration window. The Dec 3 studio was not held, so there was no studio
feedback to address.

| File | Last changed | Finding | Verdict | PR |
|---|---|---|---|---|
| `context/AGENTS.md` | 2026-11-11 | "Never read .dev.vars" and "Never commit builds/" name things that no longer exist (Worker removed 2026-11-11; no `builds/` folder). | **Rewrite:** stale lines replaced with the no-credentials rule. | `docs/audit-2` |
| `context/ARCHITECTURE.md` | 2026-12-01 | Current section, diagram, and trust boundary match ADR-002. Historical HW4 Gate and ADRs are labeled superseded. | **Keep:** ADRs are superseded, never edited. | — |
| `context/CLAUDE.md` | 2026-12-01 | Consistent with STANDARDS.md. "Read first" left out EVALS.md and DESIGN.md. | **Rewrite:** both added to "Read first". | `docs/audit-2` |
| `context/DESIGN.md` | 2026-12-01 | Repeats STYLE.md tokens; values match since 2026-12-01 and it names STYLE.md as the source. | **Keep:** required for a visual interface; copilot-instructions reads it. | — |
| `context/EVALS.md` | 2026-12-01 | RAT verdict ("Refuted only as a real-match claim") conflicted with the production verdict (real matching untested). | **Rewrite:** RAT verdict revised to "Partly supported". | `docs/audit-2` |
| `context/FEATURES.md` | 2026-12-01 | EARS IDs match the evals; exclusions and Kano categories present. | **Keep.** | — |
| `context/PROJECT.md` | 2026-12-01 | Reframe and success measures consistent with DECISION-001. | **Keep.** | — |
| `context/SKILLS.md` | 2026-11-11 | Two delegation entries repeated the same "Paste" line, and both checked for SQL the app does not have. | **Rewrite:** combined into one entry; SQL check removed. | `docs/audit-2` |
| `context/STANDARDS.md` | 2026-12-01 | Rule 5 said "note text"; the app renders directory entries. | **Rewrite:** "directory entry text". | `docs/audit-2` |
| `context/STYLE.md` | 2026-11-03 | Tokens match `styles.css`. | **Keep.** | — |
| `context/TOOLS.md` | 2026-12-01 | GitHub Actions was "Assess" although it runs every deploy. | **Rewrite:** moved to Adopt. | `docs/audit-2` |
| `context/USERS.md` | 2026-12-01 | Job statements and journey consistent with the build. | **Keep.** | — |

### Changes since Audit 1

- `worker/` was removed on 2026-11-11 when ADR-002 chose a static directory
  (Audit 1 had kept it). The app calls no model, so no Worker, AI Gateway, or
  key-leak test applies.
- Earlier fixes, recorded in [DDR-005](DDR-005.md): DESIGN.md placeholders
  replaced and tokens matched to the CSS; STANDARDS.md numbering repaired;
  ARCHITECTURE.md diagram added; FEATURES.md EARS IDs added.

### Verdict

Twelve files reviewed: 6 Keep, 6 Rewrite, 0 Merge, 0 Remove. The scaffold
matches the deployed build. `npm test` passes 11/11.
