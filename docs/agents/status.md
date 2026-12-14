# Status and log

Read this at the start of a session. Update it at the end of every change, in the same commit.

## Current state

Keep this section short and true today. Replace old lines, do not add to them.

- The site is live. Treat `main` as the live version.
- 8 properties: 6 regular (Miami-Dade 4, Pinecrest 2) and 2 exclusive (Lee 1, Pinecrest 1).
- The West Coast area is not enabled.
- Build passes. Lint baseline: 39 errors, 1 warning.
- No change is in progress.
- Waiting for the owner:
  - Does a push to `main` deploy automatically? (`AGENTS.md`, "Deployment")
  - Correct descriptions and amenities for the properties listed in `known-issues.md`.

## Log

Newest first. Add an entry at the top, below the template. Never edit old entries.

Template:

```
### yyyy-mm-dd: short title
- Branch: change/yyyy-mm-dd-short-topic
- Changed: what is different now, with the main file paths
- Checked: build, lint, pages and widths looked at
- Open: anything unfinished, skipped or waiting for the owner ("none" if nothing)
```

### 2026-12-14: agent docs created
- Branch: docs/agent-setup
- Changed: added `AGENTS.md`, `CLAUDE.md`, `README.md` and `docs/agents/`. No application code changed.
- Checked: `npm ci` and `npm run build` exit 0. `npm run lint` exits 1 with 39 errors and 1 warning, all there before this change. No page was opened in a browser.
- Open: the deployment question above.
