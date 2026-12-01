# Metric queries

Put each decision metric here as a query or script anyone can rerun, named for the metric (for example paid-within-30.sql).
Link it from docs/DECISION-001.md and context/EVALS.md.

## Findability metric

Run:

```bash
npm run metric:findability
```

The script verifies three specified fictional searches against
`data/directory.json`. It checks findability only and does not represent
real-user evidence or prove that real employees opted in.
