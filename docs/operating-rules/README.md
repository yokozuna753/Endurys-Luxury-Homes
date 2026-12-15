# Operating rules

These are the standing rules for everyone who works on this website: the Hermes agent, which orchestrates the work, AI sessions, the subagents they start, and any person who helps. They exist so that no change breaks the live site, no invented fact reaches a visitor, and every change reaches every place it has to reach.

The rules were adopted on 2026-12-14 from the owner's CRM project and adapted to a static site. Each rule says why it exists and what to do instead. Where nothing enforces a rule, it says "rule, not yet enforced", so nobody assumes a safety net that is not there. Today only the build, ESLint and Git LFS check anything by themselves, so unless a page names one of them, treat a rule as not yet enforced.

## Read before doing anything, in this order

Every session and every subagent reads, before its first command:

1. This page.
2. `ai-sessions.md`, how AI sessions work in this repository.
3. `patterns.md`, the house patterns and habits every piece of new code follows.

The orchestrator, and any session that plans work, also reads `HANDOFF.md` at the repository root, `github-workflow.md`, and issue #7 on GitHub.

Then read the pages for the work in front of you:

- Changing anything: `sync-map.md` and the matching playbook in `playbooks/`.
- Adding, editing, selling or removing a property: `playbooks/adding-or-editing-a-property.md`.
- How a page looks, its text, or a new page: `playbooks/screens-and-text.md`.
- Removing a page, a component or scaffolding: `playbooks/removing-a-feature.md`.
- A package: `playbooks/dependencies.md`.
- The live site is broken: `playbooks/hotfix.md`.
- Finding your way in the code: `architecture.md`.
- Branches, issues, pull requests, merging: `github-workflow.md`.
- Keys, the contact form, outside services, advisories: `security.md`.
- Judging a build, lint or audit result: `known-issues.md`.
- Something went wrong, or nearly did: `edge-cases.md`.
- Keeping this folder correct: `maintaining.md`.

## Never do this

The live site:

- Never push to `main` directly, and never force-push it. The next publish takes everything on `main` to the live site. Only the orchestrator moves it, by merging a checked pull request (`github-workflow.md`).
- Never merge with a failing build, a lint error or warning, an open blocking finding or missing screenshots.
- Never change anything in Cloudflare, Google Cloud or EmailJS without the owner's yes. Those settings are not in this repository, so nobody can review or revert them here.
- Never submit the contact form, locally or live, without the owner's yes. It sends a real email to the business.

Facts and content:

- Never invent a business fact: price, address, size, phone number, licence, testimonial, years in business, service area. A wrong fact on this site is a claim to a buyer. Ask the owner.
- Never present placeholder text as fact, and never reuse another property's description or amenities as filler.
- Never reword a claim, a number or legal text without the owner.
- Never delete unfinished scaffolding, or ship it as it is, without an issue that decides "finish" or "remove" (`patterns.md`, "Unfinished scaffolding").
- Never delete or overwrite a property image without the owner's approval.

Secrets:

- Never read, print, paste, log or commit an `.env` file, a key or a secret.
- Never copy a key or id value into docs, commit messages, issues, pull requests or logs, even when it is already in the code. Name the file instead.
- Never put a real secret in a `VITE_*` variable. Every one is copied into the public JavaScript bundle.

Git and files:

- Never stage with `git add .` or `git add -A`, and never commit without naming your paths. Other agents may have work in the same tree.
- Never run `git clean -x` or `-X`. It deletes ignored files such as `frontend/.env`, and git cannot bring them back.
- Never rewrite shared history (`git filter-repo`, `git lfs migrate`, rebasing a pushed branch) without the owner's approval.
- Never commit an image that LFS does not track, or an uncompressed multi-MB original. It stays in the history for good.
- Never create `.env` or run `npm install` at the repository root. The app is in `frontend/` and uses neither from the root, and npm would leave stray package files there that git offers for commit.

Dependencies and tools:

- Never run `npm audit fix --force`, or plain `npx <name>` (`playbooks/dependencies.md`).
- Never add a dependency, or change build config, without giving the reason in the commit and the pull request.

Finishing:

- Never report a check as passed without its real exit status.
- Never finish a task without updating this folder when the change touches anything it describes (`maintaining.md`).

## What is in this folder

| File | What it covers |
| --- | --- |
| `ai-sessions.md` | How AI sessions and subagents work here |
| `patterns.md` | House patterns, habits, naming and code style |
| `architecture.md` | Routes, data flow, components, styling, maps, contact form |
| `github-workflow.md` | Issues, batches, review, final check, merge, live check |
| `security.md` | Secrets, public keys, advisories, untrusted text |
| `sync-map.md` | What must change together |
| `known-issues.md` | The build, lint and audit baseline |
| `edge-cases.md` | Things that go wrong, with how to avoid and recover |
| `maintaining.md` | How this folder stays true to the code |
| `playbooks/` | Step-by-step checklists for each kind of change |
