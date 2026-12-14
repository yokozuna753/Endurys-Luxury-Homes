# Keeping this folder true

This folder is only useful while it matches the code. Agents trust it, so a wrong page does more harm than a missing one. No test checks these pages: rule, not yet enforced.

## Rules

1. **Update the folder in the same commit as the change.** A new place in an area goes into `sync-map.md`. A new kind of change gets a playbook. A new route, component or data field goes into `architecture.md`. A reviewer treats a missing update as a finding.

2. **The code wins.** When a page and the code disagree, the code is right about what the site does. Fix the page in the same change. If the code itself looks wrong, file an issue.

3. **Every rule is true today.** Before writing "enforced", name what enforces it. If nothing does, write "rule, not yet enforced". Write a target the code does not meet as a target.

4. **Name real files and commands.** Check that each path and npm script exists before writing it down. Never describe a tool that has not been built.

5. **One fact in one place.** Give a fact a home and point to it from elsewhere. Two copies drift apart.

6. **Plain words.** Short sentences, the reason for each rule, and what to do instead.

7. **Findings go to GitHub, not here.** A bug or an improvement is an issue on the checklist, #7. `known-issues.md` holds only the baseline. A pattern the code does not follow yet is named in `patterns.md`, and that note is removed when the issue is fixed.

8. **Incidents become rules.** When something goes wrong, add it to `edge-cases.md`: what happened, how to avoid it, how to recover. If a rule would have prevented it, add the rule to its page, and to "Never do this" in `README.md` when it is that serious.

9. **The repository is public.** No key values, private details or customer names in these pages.

## Checking the folder against the code

Do this after a large batch, or when a session starts on unfamiliar ground:

1. Compare the route table in `architecture.md` with `frontend/src/router/index.jsx`.
2. Run the searches in `sync-map.md` and add what they find.
3. Compare "Where the code does not follow this yet" in `patterns.md` with the code.
4. Compare the property ids in `playbooks/adding-or-editing-a-property.md` with both data files.
5. Run the build and lint, and compare them with `known-issues.md`.
6. Check that every path these pages name still exists.
7. Compare `HANDOFF.md`, "Current state", with `git branch -a`, the open pull requests and issue #7.

## Where the rules are pointed to

`AGENTS.md` (read by every agent, and by Claude through `CLAUDE.md`), `README.md` and `HANDOFF.md` at the repository root. `AGENTS.md` repeats the essentials on purpose, so that it stands alone. When a rule there changes, change both, and keep the details here.
