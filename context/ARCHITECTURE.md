# ARCHITECTURE.md

Decisions, in order. An ADR is never edited after it is accepted; it is superseded.

## Current implementation status (2026-11-11)

The current application is a static site. It fetches read-only profiles from
`data/directory.json` and filters them in the browser by name, team, and topic.
The checked-in profiles are fictional. The opt-in form creates a copyable JSON
snippet in the browser; it does not submit, store, or publish the request.
There is no Worker, D1 database, or browser `localStorage` data flow.

The GitHub Pages workflow runs the tests and publishes the static files when
changes reach `main` if the tests pass. Deployment was verified on
2026-11-11 (workflow run 43132898973) and the public URL returned HTTP 200
again on 2026-12-01. See the [Sourcing
Audit](../docs/SOURCING-AUDIT.md) and [Deployment
Notes](../docs/DEPLOY.md) for the current inventory and deployment status.
The current decision is [ADR-002](../docs/ADR-002.md); it supersedes the
historical Worker/D1 decision recorded below.

## Current diagram (2026-12-01)

```mermaid
flowchart LR
  subgraph Repo["GitHub repository (public)"]
    SRC["index.html · app.js · styles.css"]
    JSON["data/directory.json<br/>fictional profiles"]
  end
  subgraph CI["GitHub Actions"]
    TEST["npm test (11 evals)"] --> DEPLOY["deploy-pages"]
  end
  subgraph Host["GitHub Pages (public, no auth)"]
    SITE["Static site + directory.json"]
  end
  subgraph Browser["Visitor's browser"]
    SEARCH["Search + guide<br/>(read-only)"]
    FORM["Opt-in form → JSON snippet<br/>stays on device"]
  end
  MAINT["Maintainer<br/>(manual curation)"]

  SRC --> TEST
  JSON --> TEST
  DEPLOY --> SITE
  SITE -- "GET directory.json" --> SEARCH
  FORM -. "copied by hand only;<br/>no approved private channel yet" .-> MAINT
  MAINT -. "edit JSON + redeploy" .-> JSON
```

**Trust boundary:** everything in the repository and on Pages is public. The
only data a visitor types (the opt-in form) never leaves their browser. There
is no server, database, API key, model call, or analytics.

## Current trust boundary and data handling

- **Directory data:** each profile contains a name or alias, team, topics, and
  contact value. The checked-in profiles use fictional names and the reserved
  `.invalid` domain. The JSON file is visible in the repository and readable by
  every site visitor; there is no authentication.
- **Opt-in request:** the form displays a JSON snippet locally. It makes no
  request to a server and does not persist the values in browser storage. No
  approved private intake channel exists, so do not enter real employee
  details or treat the form as a real enrollment.
- **Editing and publication:** repository collaborators with write access can
  change `data/directory.json`; GitHub Pages serves the published file publicly
  after a successful deployment. Before any real profile is added, obtain
  explicit consent and organizational approval, and arrange a private intake
  and removal process.
- **Opt-out:** the prototype has no live opt-out route because it contains no
  real employee profiles. An approved private request route must be arranged
  before adding real profiles; removal would require updating the JSON and
  redeploying the static site.
- **Hosting metadata:** GitHub handles ordinary hosting request metadata under
  its service terms. The app does not intentionally collect analytics or send
  form data to the host.

## Historical Gate: HW4 rerun (superseded)

Where should entries live now that they must survive a cleared cache?

| Criterion | Weight | Build (Worker + D1) | Buy (hosted BaaS) | Delegate (AI builder hosts it) |
|---|---:|---:|---:|---:|
| Cost to start | 4 | 3 - 12 | 4 - 16 | 5 - 20 |
| Cost to maintain | 3 | 4 - 12 | 3 - 9 | 3 - 9 |
| Time to working | 5 | 3 - 15 | 4 - 20 | 5 - 25 |
| Inspectability | 5 | 5 - 25 | 2 - 10 | 1 - 5 |
| Switching cost | 2 | 4 - 8 | 2 - 4 | 2 - 4 |
| Fit to spec | 4 | 5 - 20 | 3 - 12 | 3 - 12 |
| **Weighted total** | | **92** | **71** | **75** |

The HW3 weights are unchanged. Inspectability and time-to-working remain the highest priorities because the assignment requires me to understand and verify the Worker, while the zero-budget constraint still makes cost important. For switching cost, I scored Build 4 because Session B required learning deployment and wiring the API, but the data remains portable SQL and the frontend has a small fetch boundary. I scored Buy and Delegate 2 because leaving would require replacing vendor-specific storage/authuration and API behavior.

The historical comparison selected Build because it kept the Worker, SQL schema, validation, and data flow inspectable while meeting the cleared-cache requirement. This was an architectural decision, not a description of a deployed service. The static curated-data decision in [ADR-002](../docs/ADR-002.md) supersedes it.

## Historical (HW4): Entries move from localStorage to Cloudflare D1

**Status:** Superseded on 2026-11-11 by [docs/ADR-002.md](../docs/ADR-002.md)
(static curated directory). Never deployed. Kept unedited below as the HW4
record; the heading was renamed on 2026-12-01 so it is not confused with the
current ADR-002.
**Supersedes:** ADR-001

### Context

The browser previously held the entry text in localStorage, so clearing site data or using another browser made the entries disappear. Under this decision, the entry text and the server-created timestamp leave the browser in JSON requests and responses. The requests go to my Cloudflare Worker, and the entry values are stored in Cloudflare D1. Cloudflare may also receive request metadata such as the request time and IP address through its normal infrastructure logs, even though the application does not intentionally store that metadata in the entries table. The crossing is governed by the Cloudflare service terms and account settings. I am accountable for the data the page sends, the Worker code, the database schema, and access configuration; Cloudflare is accountable for operating the Worker and D1 infrastructure under its service terms.

### Decision

Use the supplied Cloudflare Worker as a small API with `GET /entries` and `POST /entries`, and use the attached D1 database as the source of truth. The Worker uses parameter binding for user values, validates POST requests, returns status codes for success and failure, and sends CORS headers so the static page can call it. The page keeps rendering user values with `textContent`, but replaces localStorage reads and writes with fetch requests.

### Alternatives considered

- **Buy:** A hosted backend-as-a-service would reduce deployment code, but it would add vendor-specific configuration and make the trust boundary and implementation less inspectable. Its Gate score was 71.
- **Delegate:** An AI builder could generate and host the backend quickly, but I would have less confidence inspecting its storage, security, and failure behavior, and leaving would still require replacing hosted APIs. Its Gate score was 75.
- **Build:** The Worker + D1 option scored 92 and is the selected choice because it provides durable storage while keeping the crossing and server code small enough to inspect.

### Consequences

Entries now survive a cleared browser cache and can be read by another browser that uses the same deployed Worker. The negative consequences are that offline use is harder, a deployment and database must be maintained, network and CORS failures must be handled, Cloudflare receives the entry data and request metadata, and testing now depends on a remote service rather than only on browser storage. A later multi-user design may also require identity and authorization that this prototype does not provide.

### Revisit trigger

Revisit this decision if the project needs separate entries or permissions for multiple users, private or sensitive data, offline-first behavior, a different data region or retention policy, or costs and Cloudflare terms no longer fit the project. A second user needing their own entries is ADR-003 territory.

---

## ADR-001: Store entries in localStorage

**Status:** Superseded by ADR-002

Title and date: ADR-001: Build the opt-in directory (F-01) by hand - September 12, 2026

Status: Accepted Door / concrete acquisition and execution choice: Build. HW3 supplies a working template app. I adapted its existing behavior by rebranding it as the opt-in directory and adding a matching error message, instead of replacing it with a build from scratch or paying for/delegating an entriely new implementation.

Context: F-01 specifies an opt-in directory: employees list themselves as available for a short informal conversation, and interns browse the list. The supplied template already implements the exact load/save/render/opt-out shape F-01 needs. It provides a form that saves an entry and a list that renders it, with delete already behaving like an immediate opt-out. The budget is zero, the deadline is about a week, and the course requires I be able to inspect and explain every line, including the parts I did not originally write. Paying for an existing directory service would cost moeny I do not have and would not natively enforce my specific removal time rule. Fully delegating a rebuild would be faster than adapting the template myself, but my own instectability score for a wholesale agent rewrite is low. I can read and modify the supplied plain JavaScript, but I am not yet confident auditing an entirely new implementation for subtle bugs on my own.

Decision: Adapt the supplied template in place. Rebrand its text to describe an opt-in directory and add an error message, keeping its existing load/save/render patter, accessibility attributes, and the simulateFailedSave test harness untouched.

Consequences and revisit trigger: This makes the feature fully inspectable by me and lets me match F-01's acceptance criteria directly, at the cost of taking longer to build than an existing tool would and producing a visible simpler interface. The interaction is one-directional by design. However, this prototype does not provide production authentication, multi-user synchronization, manager notifications, scheduling automation, or internship-end enforcement. There is no login yet, anyone using the page can currently do both the "opt in" and "browse" actions, with nothing enforcing that separation. Additionally, there is no system in place to remove intern access once their internship ends. I will need to revisit these to make sure that real accounts enforce who can opt in versus who can only browse and when intern access needs to be revoked. At that point, I will write ADR-002 and mark this ADR as Superseded, not deleted.
