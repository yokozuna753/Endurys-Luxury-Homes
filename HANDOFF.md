# Handoff

Read "Current state" at the start of every session. Keep it true without being asked (`docs/operating-rules/ai-sessions.md`, rule 16). The rules are in `AGENTS.md` and `docs/operating-rules/`.

## Current state

Keep this section short and true today. Replace old lines, do not add to them.

**Live**

- https://endurysluxuryhomes.com, served through Cloudflare Pages. Automatic production deployments are off, by the owner's choice. A merge to `main` only queues a deployment; the orchestrator publishes it (`docs/operating-rules/github-workflow.md`, rule 14). So `main` can be ahead of the live site. Batch 1 is live since 2026-12-15.
- 8 properties: 6 regular (Miami-Dade 4, Pinecrest 2) and 2 exclusive (Lee 1, Pinecrest 1).
- The West Coast area has no route. It is unfinished scaffolding (`docs/operating-rules/patterns.md`, "Unfinished scaffolding").

**Baseline**

- On `main`: the build passes, lint has 0 errors and 0 warnings, `npm audit` reports 0 advisories. Details in `docs/operating-rules/known-issues.md`.

**In progress**

- No open batch. Batch 1 (pull request #60) is merged and published.
- Batch 1: check on the live site what could not be checked locally, if not done yet: that the maps show, and that the contact form still works (a real send needs the owner's yes).
- The pending list is on GitHub: pinned issue #7, "Pending fixes and improvements".

**Owner decisions**

- 2026-12-15: hero videos (`.mp4`) stay in normal Git history, not LFS. A compressed hero video is about 7 MB, LFS would not shrink the history that already holds the old files, and every Cloudflare build would spend LFS bandwidth (`docs/operating-rules/patterns.md`, "Images and video").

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

### 2026-12-15: reported blank About section on the home page was a test artifact
- Branch: hotfix/2026-12-15-home-reveal
- Issues: none (no site change)
- Changed: docs only. `patterns.md` ("Targets not met yet") says how screenshots are taken: the page in front, instant scrolling. `edge-cases.md` has the incident.
- Checked: the headless probe showed "Legacy Built Since 2006" at opacity 0 on the live site, on the batch-1 build and on the pre-batch build alike. The probe's page was hidden (`visibilityState` "hidden", so no `IntersectionObserver` callbacks), and its smooth `scrollTo` never moved the page. With the page in front, the live site and both builds show the section (opacity 1, at 390 and 1440 px). Every route at 390 and 1440 px on a build with a placeholder key: 0 `scroll-animate` elements left at opacity 0. Two screenshots (`/properties/lee` at 390, "Page not found" at 1440) timed out in capture; the other width of each was measured. Build and lint exit 0.
- Open: the About section's reveal depends on one `IntersectionObserver`. A visitor on a very short screen (568 by 270 px, a phone held sideways with its browser bars) sees the section blank, and so does a hidden or prerendered page or a print. This bug predates batch 1. Filed as issue #66 for a batch. The placeholder Maps key asked for in the hotfix brief was dropped: `<LoadScript>` waits for the Maps script with or without a key, so a placeholder changes nothing.

### 2026-12-15: batch 1 published, publishing is a separate step
- Branch: docs/deploy-is-manual
- Issues: none
- Changed: batch 1 (pull request #60) was merged and then published. The orchestrator found through the Cloudflare Pages API that automatic production deployments are off: a merge to `main` only queues a production deployment, and other branches get preview builds. The owner decided to keep it that way. The rule pages now say so: the owner's OK on a local preview before the merge, the orchestrator publishes after it, and `main` can be ahead of the live site. Changed `AGENTS.md`, `docs/operating-rules/README.md`, `ai-sessions.md`, `github-workflow.md`, and the playbooks `hotfix.md` (check which commit is live; roll back through the API with the owner's yes), `dependencies.md` and `screens-and-text.md`. No application code changed.
- Checked: no page claims that a merge or push to `main` publishes. Build and lint were not run, because no code changed.
- Open: none.

### 2026-12-14: batch 1, home page slideshow and quick fixes
- Branch: batch/2026-12-14-home-and-quick-fixes
- Issues: #49, #23, #48, #14, #11, #17, #19, #21, #37, #36, #35, #61, #30
- Changed:
  - #49, #23: the home page photo strip loops without a jump or a gap (`LandingPage/Slideshow.jsx`, `index.css`), and its photos are sized for where they show. Home page images went from about 53 MB to 2.4 MB. The owner approved the recompression; the originals stay in git history.
  - #48: with reduced motion the carousels, gallery and hero videos stand still (`reducedMotion.js`, `HeroVideo/HeroVideo.jsx`).
  - #14: the footer year follows the date. #11: a property without a heading shows its address (`Properties/propertyHeading.js`).
  - #17: "View All" on the Lee page opens the listings page (`router/routes.js`). #21: unknown addresses show a "Page not found" page (`NotFound/NotFound.jsx`).
  - #19: after the contact form is sent, the footer and contact details stay.
  - #37, #36: unused files and code removed; lint is clean.
  - #35: `create-cloudflare` and `dotenv` removed; react-router, validator, Vite and Tailwind updated within their major versions. The router update needed a small scroll fix, the last lines of `router/index.jsx`.
  - #61, #30: the desktop dropdowns stay open while the mouse moves down to them, and also open by click, tap and keyboard. One component, `NavBar/NavDropdown.jsx`, for all three; both menus read their links from `NavBar/navMenus.js`.
- Checked: on the final code, `npm ci`, build, lint and `npm audit` exit 0. Every issue had a separate review with 0 blocking findings. 12 routes at 390, 320, 1024 and 1440 px compared with the old site: no console errors, no sideways scroll, only the intended differences. Chromium only: Safari, Firefox, real phones and screen readers were not tested. Maps were not checked, because the local build has no key. The contact form was tested with a stubbed send only; no email was sent. The dropdowns were tested with slow mouse paths, keyboard and emulated touch at 790 (where the desktop navbar starts), 1024 and 1440 px.
- Open: new findings are issues #50 to #58, #62 and #63, and the mobile menu buttons without `aria-expanded`. A very slow diagonal from a link's right edge to the empty right end of its dropdown can still close it. Five photos of 8223 Estero Blvd (`main`, `beachAccess`, `dock`, `lot`, `pool`) stay in the repository unused: the owner decided they do not go on the site.

### 2026-12-14: the CRM's working rules adopted
- Branch: docs/agent-setup
- Issues: none
- Changed: the rule pages moved to `docs/operating-rules/` and were restructured after the owner's CRM project. Added session, pattern, workflow, security, sync, maintaining and edge-case pages, and playbooks for removing, hotfixes and dependencies. This file replaces the old status page. Recorded the owner's decisions: `main` deploys automatically (corrected on 2026-12-15: it does not, see that day's entry), issues and batches, the orchestrator merges, unfinished code is scaffolding. The list of findings left the repository for GitHub issues. No application code changed.
- Checked: every path and link in the pages exists. Build and lint were not run again, because no code changed.
- Open: the gaps against the target standards (TypeScript, tests, layout tests, automatic checks).

### 2026-12-14: agent docs created
- Branch: docs/agent-setup
- Changed: added `AGENTS.md`, `CLAUDE.md`, `README.md` and the agent pages, now in `docs/operating-rules/`. No application code changed.
- Checked: `npm ci` and `npm run build` exit 0. `npm run lint` exits 1 with 39 errors and 1 warning, all there before this change. No page was opened in a browser.
- Open: whether a push to `main` deploys automatically. Answered by the owner the same day: it does. Corrected on 2026-12-15: it does not. Automatic production deployments are off, and the orchestrator publishes after the merge.
