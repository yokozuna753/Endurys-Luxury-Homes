# Handoff

Read "Current state" at the start of every session. Keep it true without being asked (`docs/operating-rules/ai-sessions.md`, rule 16). The rules are in `AGENTS.md` and `docs/operating-rules/`.

## Current state

Keep this section short and true today. Replace old lines, do not add to them.

**Live**

- https://endurysluxuryhomes.com, served through Cloudflare. A push or merge to `main` deploys it automatically, so `main` is what visitors see.
- 8 properties: 6 regular (Miami-Dade 4, Pinecrest 2) and 2 exclusive (Lee 1, Pinecrest 1).
- The West Coast area has no route. It is unfinished scaffolding (`docs/operating-rules/patterns.md`, "Unfinished scaffolding").

**Baseline**

- The build passes. Lint: 39 errors, 1 warning. Advisories: 19. Details in `docs/operating-rules/known-issues.md`.

**In progress**

- Open batch: none yet.
- The branch `docs/agent-setup` holds the agent rules, docs only. The orchestrator still has to push, check and merge it.
- The pending list is on GitHub: pinned issue #7, "Pending fixes and improvements".

**Waiting for the owner**

- The issues labelled `needs-owner`. The first ones ask for correct descriptions, amenities and numbers for several properties, and whether the Google Maps key and EmailJS are limited to the site's domain.

## Log

Newest first. Add one entry per batch at the top, below the template. Do not edit old entries, except to correct a path that moved.

Template:

```
### yyyy-mm-dd: short title
- Branch: batch/yyyy-mm-dd-topic
- Issues: the issue numbers
- Changed: what is different now, with the main file paths
- Checked: build, lint, review result, pages and widths compared
- Open: anything unfinished, skipped or waiting for the owner ("none" if nothing)
```

### 2026-12-14: the CRM's working rules adopted
- Branch: docs/agent-setup
- Issues: none
- Changed: the rule pages moved to `docs/operating-rules/` and were restructured after the owner's CRM project. Added session, pattern, workflow, security, sync, maintaining and edge-case pages, and playbooks for removing, hotfixes and dependencies. This file replaces the old status page. Recorded the owner's decisions: `main` deploys automatically, issues and batches, the orchestrator merges, unfinished code is scaffolding. The list of findings left the repository for GitHub issues. No application code changed.
- Checked: every path and link in the pages exists. Build and lint were not run again, because no code changed.
- Open: the gaps against the target standards (TypeScript, tests, layout tests, automatic checks).

### 2026-12-14: agent docs created
- Branch: docs/agent-setup
- Changed: added `AGENTS.md`, `CLAUDE.md`, `README.md` and the agent pages, now in `docs/operating-rules/`. No application code changed.
- Checked: `npm ci` and `npm run build` exit 0. `npm run lint` exits 1 with 39 errors and 1 warning, all there before this change. No page was opened in a browser.
- Open: whether a push to `main` deploys automatically. Answered by the owner the same day: it does.
