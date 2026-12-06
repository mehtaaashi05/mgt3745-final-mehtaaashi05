# DDR Log

| DDR | Date | Task | Tool | Net hours | Verified by | Status |
|---|---|---|---|---|---|---|
| DDR-001 | 2026-11-03 | Sourcing audit for the final project; documented the external tool footprint and verified the zero-direct-package dependency claim | GitHub Copilot | 0.5 | `npm install`, `npm ls --all --depth=0`, `npm test` | Done |
| DDR-002 | 2026-11-09 | Retrospectively recorded historical F-04 generation with bolt.new and Google AI Studio | bolt.new; Google AI Studio | 2.0 | `context/EVALS.md` records the 2026-09-30 generated-output comparison, 4/4 final EARS result, and discarded unexpected packages | Retrospective |
| DDR-003 | 2026-11-09 | Expanded the sourcing inventory to include historical builders and devcontainer dependencies; removed the deprecated Mermaid extension | GitHub Copilot | 1.0 | `npm test` (6/6 passed), `npm run test:proxy` (1 skipped because `PROXY_URL` was unset), `npm ls --all` (empty), `npm audit` (0 vulnerabilities), `git diff --check`, and JSON parsing of `.devcontainer/devcontainer.json` | Done |
| DDR-004 | 2026-11-11 | Helped replace the unused Worker/D1 scaffold with a static curated directory and documented the Path 2 limitations (except F-01c/F-01f, kept human in DDR-006) | GitHub Copilot | 20 minutes | `npm test` (11/11 passed), `node --check app.js`, local browser search verification, JSON/YAML parsing, `npm ls --all` (empty), and `git diff --check` | Done |
| DDR-005 | 2026-12-01 | Final-iteration documentation fixes: missing DDR files, retrospective labels, commit-date note, stale text, AI Use | Claude Code | ~1.5 (estimate) | `npm test`, `git diff --check`, my review of the pull request diff | Done |
| DDR-006 | 2026-11-11 (recorded 2026-12-01) | Kept human: F-01c/F-01f trimming and blank-field rejection in `buildOptInRequest` | None (me, by hand) | 0 delegated | `evals/f01.test.js` F-01c and F-01f; `npm test` 11/11 | Done |
| DDR-007 | 2026-12-01 | Fix guide-content placement and selected-button contrast (F-04 interface) | Claude Code | ~0.15 (estimate) | `npm test`, ID check, contrast calculation, my live-page check after merge | Done |
| DDR-008 | 2026-12-06 | Audit 2: fact gathering with `.github/prompts/audit.prompt.md`; verdicts are mine | Claude Code | ~0.75 (estimate) | Dates against `git log`, `npm test`, every context file listed with a verdict and PR | In progress |
