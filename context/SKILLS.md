# SKILLS.md

Reusable patterns and delegation guidance, written so an agent (or a
stranger) could apply them next time. Each entry under fifteen lines.
Load-on-demand: an agent reads the heading first and the body only when relevant.

## Pattern: load curated JSON with the failure shown on the page
**When:** app.js loads the static directory file.
**Do:** check `res.ok`, validate the parsed fields, and show a useful status
message for HTTP, malformed-data, and network failures; never throw to the
console.
**Because:** the directory is a public static file; there is no Worker API
or browser-storage fallback (ADR-002).

## Delegation guidance: what to paste, how to ask, what to check
**Paste, in order:** PROJECT, FEATURES (rows marked), STYLE, STANDARDS, TOOLS, then the current page files.
**Instruction line:** one line naming the files it may touch, for example "Build F-04 in index.html, styles.css, and app.js only; keep the curated JSON read-only and do not add an API or browser-storage fallback."
**Check first:** the diff's file list, then `innerHTML`, then token use, then network calls and extra dependencies.
**Reliably wrong:** bolt.new and AI Studio both defaulted to richer UI scaffolds and extra dependencies; constrain the task to the three app files and re-check the token list before accepting.
**Why:** the most common failure is a broadened scope or a hidden dependency, not a syntax error.
