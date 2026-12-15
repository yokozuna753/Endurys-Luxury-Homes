# Edge cases and recovery

Things on this site that can go wrong, or surprise you. Each says how to avoid it and how to recover. Add new ones when they happen (`maintaining.md`, rule 8). Paths are relative to `frontend/src/`.

## The site

**The whole site waits for the Google Maps script.** `main.jsx` wraps every page in `<LoadScript>`. If the script is blocked, slow or refused, visitors see only "Loading..." on every page. Avoid: never test only while offline, and treat a change to the Maps key or its restrictions as a change to the whole site. Recover: if the live site is stuck on "Loading...", check the Maps script in the browser's network tab first. A key or billing problem is the owner's to fix in Google Cloud.

**The West Coast footer holds another company's legal text.** `Properties/WestCoast/Footer.jsx` names an agent, a brokerage and a marketing company that are not this business. The folder has no route, so visitors do not see it. Avoid: never enable the West Coast area, or copy from it, as it is. Use `components/Footer/Footer.jsx`. Recover: if it ever reaches the live site, take it down with `playbooks/hotfix.md` and tell the owner.

**A wrong address shows the "Page not found" page, but the host still answers 200.** An unknown URL, area or property id renders `components/NotFound/NotFound.jsx`. A link checker that reads only the status code therefore reports a broken link as working. Avoid: after changing a link, click it and check which page opened. Recover: correct the link.

**Content is cut off without a scrollbar.** `router/Layout.jsx` hides sideways overflow, so a title that is too wide is clipped silently. Avoid: look at the text itself at 320 px, not only for sideways scrolling. Recover: let the text wrap or shrink; do not hide more.

**An element is invisible.** `scroll-animate` sets opacity to 0 and needs an `animate-*` class to show the element again. Avoid: always use them together. Recover: add the animation class, or remove `scroll-animate`.

## Files and tools

**Images arrive as small text files.** Without Git LFS a clone holds pointers instead of pictures, and pages show broken images. Avoid: run `git lfs install` before cloning. Recover: `git lfs pull`.

**A new image goes into normal Git history instead of LFS.** LFS tracks only lower-case `.png`, `.webp`, `.jpg` and `.jpeg` inside `frontend/`. Avoid: run `git check-attr filter -- <path>`, which must say `lfs`. Recover: before the commit, unstage and rename the file. After a push, ask the owner, because removing it means rewriting history.

**A section is blank only in a headless screenshot.** A headless page that is not in front reports `document.visibilityState` "hidden", and the browser then never runs its `IntersectionObserver` callbacks. The home page About section ("Legacy Built Since 2006") keeps its `scroll-animate` opacity of 0, although a visitor sees it. On 2026-12-15 this looked like a live-site break after batch 1; the same probe also showed it blank on the pre-batch code, and with the page in front both showed it. Avoid: take screenshots the way `patterns.md`, "Targets not met yet", describes. Recover: check `visibilityState` and `scrollY` in the probe before you suspect the site. A visitor can still see that section blank on a very short screen, such as a phone held sideways with its browser bars showing (568 by 270 px): the reveal needs 20% of the section in view, 100 px above the bottom edge.

**Testing the contact form sends a real email.** There is no test mode. Avoid: never submit valid values without the owner's yes. Recover: an email cannot be called back; tell the owner.

## Working process

**Another agent's files are in the working tree.** Avoid: stage by path and read `git diff --cached --stat` before committing. Recover: before the commit, `git restore --staged <path>` for anything not yours. After it, tell the orchestrator instead of rewriting history.

**Work stopped part-way.** Avoid: commit in small finished steps and keep `HANDOFF.md` current. Recover: run `git status` and `git diff` to see what is uncommitted, read the batch's commits and its pull request, then finish that work instead of starting again.
