# AGENTS.md

Entry point for every AI agent working in this repo. Read it fully before changing anything.

## What this is

- The marketing website of Endurys Luxury Homes LLC, a custom luxury home builder in Miami, Florida.
- Live site: https://endurysluxuryhomes.com (served through Cloudflare).
- It shows past projects, exclusive listings, services and a contact form. There is no backend and no database.
- All property data is plain JavaScript in the repo. Changing a property means changing code.
- The owner built the site. Agents now make the changes, one small topic at a time.
- The GitHub repo is public. Everything committed is visible to anyone.

## Stack

- The app is in `frontend/`. Nothing else in the repo runs.
- React 19, Vite 7, Tailwind CSS 4, react-router 7, framer-motion, lucide-react, heroicons.
- Google Maps (`@react-google-maps/api`) and EmailJS (`@emailjs/browser`).
- Plain JavaScript (`.jsx`, `.js`). No TypeScript. No tests.
- Images are stored in Git LFS. Install `git-lfs` and run `git lfs install` before cloning or committing images.

## Read next

1. `docs/agents/status.md`: current state and the log of past work. Always read it.
2. `docs/agents/architecture.md`: routes, data flow, components, styling, maps, contact form.
3. The page for your task:
   - Add, edit, remove or mark a property sold: `docs/agents/playbook-property.md`
   - Change how something looks: `docs/agents/playbook-visual.md`
4. `docs/agents/conventions.md`: naming, imports, adding a page, code style.
5. `docs/agents/known-issues.md`: existing bugs and the build/lint baseline. Check it before reporting or fixing something.

If a doc and the code disagree, the code is right. Fix the doc in the same change.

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
- The whole app waits for the Google Maps script. Without network access the page stays on "Loading...".
- Maps and address autocomplete need `VITE_GOOGLE_MAPS_API_KEY` in `frontend/.env`. The owner supplies it. Do not open that file.
- Every `VITE_*` value is copied into the public JavaScript bundle. Never put a real secret in one.

## Deployment

**To be confirmed by the owner:** whether a push to `main` deploys automatically (Cloudflare Pages or Workers Builds).
Until confirmed, treat `main` as the live site. This is the only place that records this; update it here.

## Workflow

1. Start from an up-to-date `main` with a clean working tree.
2. Create a branch: `git switch -c change/<yyyy-mm-dd>-<short-topic>`.
3. Make one topic's change. Do not mix in unrelated cleanup.
4. Meet the definition of done below.
5. Stage by explicit path (`git add <path> ...`), never `git add .` or `git add -A`.
6. Commit with `git commit -m "<message>" -- <paths>`. Use a short message that says what changed. No `Co-Authored-By` or "Generated with" lines.
7. Stop there. The orchestrator pushes the branch and opens the pull request. The owner approves it.

## Never do

- Never push, force-push or merge to `main`.
- Never commit `.env` files, keys or secrets, and never print or read them.
- Never copy a key or id value into docs, commit messages, logs or pull requests.
- Never delete or overwrite existing property images without the owner's approval.
- Never rewrite history (`git filter-repo`, `git lfs migrate`, rebasing shared branches) without the owner's approval.
- Never add a dependency, or change hosting or build config, without stating why in the pull request.
- Never invent business facts: prices, addresses, sizes, phone numbers, licences, testimonials, service areas. Ask the owner.
- Never reuse another property's description or amenities as filler.
- Never commit an image that is not tracked by LFS, or an uncompressed multi-MB original.
- Never run `git clean -x`. It deletes ignored files such as `frontend/.env`.
- Never create `.env` or run `npm install` at the repo root. Only `frontend/` has a `.gitignore`.

## Definition of done

A change is done when all of these are true:

- [ ] `npm run build` exits 0.
- [ ] `npm run lint` shows no new errors compared with the baseline in `docs/agents/known-issues.md`.
- [ ] Every affected page was checked at 390, 320, 1024 and 1440 px wide, with screenshots. Docs-only changes skip this.
- [ ] `docs/agents/` is updated if the change alters anything it describes.
- [ ] A dated entry is added to the log in `docs/agents/status.md`.
- [ ] The commit was made by explicit paths, and `git status` shows nothing unexpected.

If you could not do one of these, say so in the log entry and in your report.

## When to ask the owner

- A business fact is missing or contradicts itself.
- The change would remove a page, a property or an image.
- The change needs a new service, key, dependency or cost.
