# Change playbooks

Step-by-step checklists for each kind of change. Pick the one that matches, read `../sync-map.md` for the area, and work through every step, using the house patterns in `../patterns.md`. A step that does not apply gets a reason in your report, not silence.

| Change | Playbook |
| --- | --- |
| Add, edit, sell or remove a property | `adding-or-editing-a-property.md` |
| How something looks, wording, a new page or menu link | `screens-and-text.md` |
| Remove a page, a component or scaffolding | `removing-a-feature.md` |
| Add, update or remove a package, or fix an advisory | `dependencies.md` |
| The live site is broken | `hotfix.md` |
| Issues, branches, pull requests, merging | `../github-workflow.md` |

## Finishing steps

Every playbook ends with these, written once here:

1. From `frontend/`, run `npm run build`. It must exit 0.
2. Run `npm run lint` and compare the result with `../known-issues.md`. Nothing new.
3. Compare every affected page before and after, as `screens-and-text.md`, "Before and after screenshots", says. Docs-only changes skip this.
4. Update the rule pages the change made wrong, and `HANDOFF.md` at the repository root (`../maintaining.md`).
5. Stop the servers you started, and delete temporary files.
6. Commit only your files, by path, with the issue number. Do not push.
7. Report as `../ai-sessions.md`, "The report", says, with anything you found outside the task.
