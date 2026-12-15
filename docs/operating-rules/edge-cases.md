# Edge cases and recovery

Things on this site that can go wrong, or surprise you. Each says how to avoid it and how to recover. Add new ones when they happen (`maintaining.md`, rule 8). Paths are relative to `frontend/src/`.

## The site

**A map or the address suggestions do not show.** Pages no longer wait for the Google Maps script (issue #16; before it, a blocked script left every page on "Loading..."). Now only the contact form's address field requests the script, on first use, and every map place shows the address and an "Open in Google Maps" link whether the map loads or not. So a blocked, slow or refused script, a missing key, or a key restricted wrongly shows only as an empty-looking map frame or a field without suggestions, and nothing else breaks. A local build without a key shows no map frame at all; that is not a regression. Avoid: check maps and suggestions on the Cloudflare branch preview, which has the key, and treat a change to the key or its restrictions as a change to every map. Recover: read the browser's network tab and console for `maps.googleapis.com` or the embed frame. A key or billing problem is the owner's to fix in Google Cloud.

**The West Coast footer holds another company's legal text.** `Properties/WestCoast/Footer.jsx` names an agent, a brokerage and a marketing company that are not this business. The folder has no route, so visitors do not see it. Avoid: never enable the West Coast area, or copy from it, as it is. Use `components/Footer/Footer.jsx`. Recover: if it ever reaches the live site, take it down with `playbooks/hotfix.md` and tell the owner.

**A wrong address shows the "Page not found" page, but the host still answers 200.** An unknown URL, area or property id renders `components/NotFound/NotFound.jsx`. A link checker that reads only the status code therefore reports a broken link as working. Avoid: after changing a link, click it and check which page opened. Recover: correct the link.

**Content is cut off without a scrollbar.** `router/Layout.jsx` hides sideways overflow, so a title that is too wide is clipped silently. Avoid: look at the text itself at 320 px, not only for sideways scrolling. Recover: let the text wrap or shrink; do not hide more.

**An element is invisible.** `scroll-animate` sets opacity to 0. Only `useReveal` in `reveal.js` sets it, and only while the reveal is sure to run: the page is in front, reduced motion is off, `IntersectionObserver` exists and the element is still below the screen. Print shows everything. On-load fade-ins (`animate-fade-in-*` with a `delay-*`) hide themselves only during their delay, through the animation's `both` fill. Before issue #66 `scroll-animate` was written by hand and the About section stayed blank wherever its one observer did not fire. Avoid: never write `scroll-animate` in a component; use `useReveal` (`patterns.md`, "Motion"). Recover: check the element's classes in the browser; an element stuck with `scroll-animate` means the hook's observer never saw it enter the screen.

## Files and tools

**Images arrive as small text files.** Without Git LFS a clone holds pointers instead of pictures, and pages show broken images. Avoid: run `git lfs install` before cloning. Recover: `git lfs pull`.

**A new image goes into normal Git history instead of LFS.** LFS tracks only lower-case `.png`, `.webp`, `.jpg` and `.jpeg` inside `frontend/`. Avoid: run `git check-attr filter -- <path>`, which must say `lfs`. Recover: before the commit, unstage and rename the file. After a push, ask the owner, because removing it means rewriting history.

**A section is blank only in a headless screenshot.** A headless page that is not in front reports `document.visibilityState` "hidden", and the browser then never runs its `IntersectionObserver` callbacks. Before issue #66 the home page About section ("Legacy Built Since 2006") kept its `scroll-animate` opacity of 0 there, although a visitor saw it. On 2026-12-15 this looked like a live-site break after batch 1; the same probe also showed it blank on the pre-batch code, and with the page in front both showed it. Since #66 a hidden page shows reveal content at once, so a hidden probe no longer hides it, but it still gets no reveals, lazy photos or animations as a visitor does. Avoid: take screenshots the way `patterns.md`, "Targets not met yet", describes. Recover: check `visibilityState` and `scrollY` in the probe before you suspect the site. The same code also left that section blank on a very short screen, such as a phone held sideways with its browser bars showing (568 by 270 px), because its reveal needed 20% of the section in view, 100 px above the bottom edge. `useReveal` reveals as soon as any part of the element is on screen (#66). A second trap: after a full-page capture (`captureBeyondViewport`) the same headless tab drew about one frame a second (`requestAnimationFrame`, 2026-12-15), so a later shot in that tab can show reveals that have not run and lazy photos that have not loaded; the home page at 1024 px reported `hiddenRevealBlocks=5` that way in every batch-2 run, the pre-batch build included. Take such a shot again in a fresh browser.

**Testing the contact form sends a real email.** There is no test mode. Avoid: never submit valid values without the owner's yes. Recover: an email cannot be called back; tell the owner.

## Working process

**Another agent's files are in the working tree.** Avoid: stage by path and read `git diff --cached --stat` before committing. Recover: before the commit, `git restore --staged <path>` for anything not yours. After it, tell the orchestrator instead of rewriting history.

**Work stopped part-way.** Avoid: commit in small finished steps and keep `HANDOFF.md` current. Recover: run `git status` and `git diff` to see what is uncommitted, read the batch's commits and its pull request, then finish that work instead of starting again.
