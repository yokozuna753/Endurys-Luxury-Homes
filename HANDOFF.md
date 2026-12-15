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

- Batch 2 (performance) is open on `batch/2026-12-15-performance`: #16, #27, #26, #24, #25, #66, all committed and reviewed (0 blocking). Next: the orchestrator's final check, the owner's look at a local preview, merge, publish. Batch 1 (pull request #60) is merged and published.
- Batch 2 needs a Maps key to check: on the Cloudflare branch preview, that the map frames show on the contact and detail pages and that the address field gives suggestions. The local build has no key.
- Batch 1: check on the live site what could not be checked locally, if not done yet: that the maps show, and that the contact form still works (a real send needs the owner's yes).
- The pending list is on GitHub: pinned issue #7, "Pending fixes and improvements".

**Owner decisions**

- 2026-12-15: the hero videos compressed at CRF 32 (#25) are accepted as they are.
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

### 2026-12-15: batch 2, performance
- Branch: batch/2026-12-15-performance
- Issues: #16, #27, #26, #24, #25, #66
- Changed:
  - #16: no page waits for the Google Maps script. `src/googleMaps/` owns the key, the URL rules and the loader; the address field of both forms (`ContactForm` and the contact page's own form) loads Maps only on first use, through React `onFocus`/`onPointerDown` props (`ContactForm/useAddressSuggestions.js`), and only with a key. Before the fix found in the orchestrator's final check, the contact page's form had no address suggestions at all. One `components/LocationMap/LocationMap.jsx` shows every map, always with the address and an "Open in Google Maps" link; the contact page lists its address once.
  - #27: every page is its own chunk (`router/index.jsx`, `lazyPage`), with a loading screen inside the layout and `router/PageError.jsx` when a chunk fails. framer-motion loads only with the pages that use it, through `src/framerMotion.js`. Entry JS 898.50 kB -> 292.69 kB, no size warning.
  - #26: every image goes through `components/Image/Image.jsx`: lazy by default, `isPageHero` eager with high priority, `movesIntoView` for sliding photos, `alt` required; property photo alt text from `Properties/propertyPhotoAlt.js`.
  - #24: property photos capped at 1920 px with the `patterns.md` command (51.5 MB -> 17.2 MB; 11481 set 42.3 -> 10.0 MB). The photo carousels load the visible photo and its neighbours (`components/Image/preloadImage.js`); opening the gallery no longer downloads the whole set.
  - #25: hero videos H.264 CRF 32 without sound (41.7 MB -> 13.3 MB), each with a poster. With reduced motion or Save-Data, `HeroVideo` shows only the poster and requests no video (`src/saveData.js`).
  - #66: content is visible by default. Scroll reveals go through `useReveal` in `src/reveal.js`, which hides an element only when the reveal can run; on-load hero text no longer uses `scroll-animate`. The About section shows at 568 x 270 px, on a hidden page and in print.
- Checked: on the branch head, `npm ci`, build, lint (0 warnings) and `npm audit --audit-level=high` exit 0. Each item had its own review and the whole branch a final review, all with 0 blocking findings. Every route at 390, 320, 1024 and 1440 px compared with origin/main: visible, no hidden reveal blocks, no sideways scroll, no console errors. Page weight per route with an empty cache: area pages 13.6 -> 6.0 MB (Miami-Dade) and 9.2 -> 6.1 MB (Pinecrest), home 3.0 -> 1.7 MB, the Lee listing 1.22 -> 1.75 MB because the carousel preloads its neighbours (a follow-up issue). Chromium only. Maps were not checked with a key, and the contact form was not sent.
- Open: the Maps check on the branch preview. New findings are in the controller's progress log for the orchestrator to file.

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
