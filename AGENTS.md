# Instructions for agents

Read this page before your first command, then the rule pages it lists. They are the standing rules for every AI session, subagent and the Hermes agent that works in this repository. Agents do all the work on this site, and Hermes is the orchestrator.

## What this is

- The marketing website of Endurys Luxury Homes LLC, a custom luxury home builder in Miami, Florida. Live at https://endurysluxuryhomes.com.
- **Publishing is a separate step after the merge.** Cloudflare Pages builds the site from `main`, but a merge to `main` only queues a production deployment; it does not publish. Only the orchestrator publishes, after the owner's OK on a local preview, so nothing reaches visitors unseen. `main` can be ahead of the live site: what visitors see is the latest successful production deployment.
- The app is in `frontend/`: React 19, Vite 7, Tailwind CSS 4, react-router 7, framer-motion, plain JavaScript. Nothing else in the repository runs.
- There is no backend and no database. Property data is JavaScript in the repository, so changing a property means changing code.
- Contact form messages go out from the browser through EmailJS. Maps come from Google.
- Images are in Git LFS. Run `git lfs install` before cloning or committing images.
- The GitHub repository is public. Everything committed, and every issue and pull request, can be read by anyone.

## Read next

Every session, in this order:

1. `docs/operating-rules/README.md`: the reading order and the full never-do list.
2. `docs/operating-rules/ai-sessions.md`: how AI sessions work here.
3. `docs/operating-rules/patterns.md`: the house patterns all new code follows.

Then the pages for the work in front of you: the matching playbook in `docs/operating-rules/playbooks/`, `sync-map.md` (what must change together), `architecture.md` (routes, data flow, components), `github-workflow.md`, `security.md`.

If a page and the code disagree, the code is right. Fix the page in the same commit.

## Never do this

- Never push to `main` directly, and never force-push it. Only the orchestrator merges, through a checked pull request.
- Never read, print or commit `.env` files, keys or secrets. Never copy a key or id value into docs, commits, issues, pull requests or logs.
- Never invent a business fact: price, address, size, phone number, licence, testimonial, year, service area. Ask the owner.
- Never present placeholder text as fact, and never reuse one property's description or amenities for another.
- Never delete unfinished scaffolding, or ship it as it is, without an issue that decides "finish" or "remove".
- Never delete or overwrite a property image without the owner's approval.
- Never submit the contact form without the owner's yes. It sends a real email.
- Never commit an image that is not tracked by LFS, or an uncompressed multi-MB original.
- Never use `git add .`, `git add -A` or `git clean -x`, and never rewrite shared history.
- Never run `npm audit fix --force`, or plain `npx <name>`.
- Never change anything in Cloudflare, Google Cloud or EmailJS without the owner's yes.

## Coding standards in short

`patterns.md` has the reasons and the examples.

- **Readable over clever.** Name intermediate steps. No nested ternaries, no dense one-liners, small functions with one job.
- **Reuse before you write.** Search for the component, class or helper first. Extend it or call it; never copy it and change it slightly.
- **One owner per rule.** A rule lives in one shared place that every caller uses. No magic numbers, no special case for one caller, page or property.
- **Fix the cause for every case.** A fix works for every property, text length and screen width, not only for the one reported.
- **Property data drives every page.** Do not add hard-coded property cards.
- **One shared component per kind of UI:** area hero, property card, carousel, detail page.
- **Clickable means a real link or button.** Going somewhere is a link, doing something is a button.
- **Mobile first.** Check 320 px. Tap targets are at least 44 px. No text is cut off.
- **Images:** webp, at most 1920 px on the long side, lazy below the first screen, reserved space, real `alt` text.
- **Motion** respects `prefers-reduced-motion`, framer-motion and JavaScript animation included.
- **Theme tokens** (`text-gold`), not raw colour values.
- **Plain names, few comments.** No commented-out code and no `console.log` left behind.

Some existing code does not follow these yet. `patterns.md` lists where. That is work for an issue, not a drive-by change.

Targets this repository does not meet yet: TypeScript, a test suite, browser layout tests, and CI or a local check script. Rule, not yet enforced; the gap is tracked as a GitHub issue. Do not point to tools that do not exist.

## Workflow in short

`docs/operating-rules/github-workflow.md` has the details.

1. Every finding or improvement is its own GitHub issue, listed on the pinned checklist, issue #7 "Pending fixes and improvements".
2. Work happens in batches, on one branch `batch/<yyyy-mm-dd>-<topic>`, with one commit (or a few) per issue.
3. Implementer agents commit on the batch branch and never push.
4. A separate review agent reviews each item. Blocking findings are fixed before the batch goes on.
5. The orchestrator pushes the branch and opens one pull request per batch. Its body is a checklist of the batch's issues.
6. The orchestrator runs the final check and shows the owner the batch on a local preview. After the owner's OK it merges. The owner does not approve pull requests.
7. The orchestrator publishes the queued production deployment, checks the live site and ticks the issues on #7.

A broken live site uses `docs/operating-rules/playbooks/hotfix.md`.

## Run, build, lint

```sh
cd frontend
npm ci             # install exactly what package-lock.json lists
npm run dev        # dev server, default port 5173
npm run build      # production build into frontend/dist
npm run preview    # serve the build, default port 4173
npm run lint       # eslint
```

- `dev` and `preview` never exit. Run them in the background and stop them when done.
- Pages render without the Google Maps script. The script loads only when a visitor starts on the contact form's address field.
- Maps need `VITE_GOOGLE_MAPS_API_KEY` in `frontend/.env`. The owner supplies it. Do not open that file. Without a key, map places show the address and an "Open in Google Maps" link, and the address field has no suggestions.
- Never create `.env` or run `npm install` at the repository root. The app is in `frontend/` and uses neither from the root.

## Definition of done

- [ ] `npm run build` exits 0. Report the real exit status.
- [ ] `npm run lint` exits 0 with no warnings.
- [ ] Every affected page was compared before and after at 390, 320, 1024 and 1440 px, with screenshots. Docs-only changes skip this.
- [ ] Everything `sync-map.md` lists for the change was changed.
- [ ] `docs/operating-rules/` and `HANDOFF.md` are true after the change, in the same commit.
- [ ] Anything found but not fixed is in the report, so that it becomes an issue.
- [ ] The commit was made by explicit paths, and `git status` shows nothing unexpected.

If one of these could not be done, say so in the report and in the log in `HANDOFF.md`.

## Starting a new session

Nothing from earlier sessions is in your context. Catch up from the files before you act:

1. Read `HANDOFF.md`, "Current state": what is live, the open batch, and what waits on the owner.
2. Run `git status`, `git fetch origin` and `git branch -a --list '*batch/*' '*hotfix/*'`. For an open batch, run `git log --oneline origin/main..<branch>`.
3. Read the batch's pull request (`gh pr list`, `gh pr view <number>`) and the checklist (`gh issue view 7`).
4. Finish, review or park what is in progress. Never redo work that is already committed.
5. Keep "Current state" current as you work, so the next session can do the same.

## Ask the owner when

- a business fact is missing or contradicts itself;
- the change would remove a page, a property or an image;
- the change needs a new service, key or cost, or a change in an outside account.

Put the question on the issue, add the label `needs-owner`, and go on with other work.
