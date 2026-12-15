# GitHub workflow

How a finding becomes a change on the live site. The owner decided this on 2026-12-14. The remote is `origin`.

Cloudflare Pages builds https://endurysluxuryhomes.com from `main`, with automatic production deployments turned off. The owner decided on 2026-12-15 to keep it that way, so that nothing reaches visitors before the owner has seen it.

- A push or merge to `main` does not publish. Cloudflare creates a production deployment for it that stays queued.
- Publishing is a separate step. Only the orchestrator starts the queued deployment, through the Cloudflare Pages API (rule 14).
- Every other branch gets a preview build by itself, at `<branch-with-dashes>.endurys-luxury-homes.pages.dev`.
- So `main` can be ahead of the live site. What visitors see is the latest successful production deployment, not `main`.

`main` still moves only when a whole batch is reviewed and checked, because the next publish takes all of it. Rule, not yet enforced: nothing in this repository refuses a push to `main`, and no check runs on GitHub by itself.

## Issues

1. **Every finding or improvement is its own issue.** One problem per issue, so each can be reviewed, reverted and ticked alone. The pending list lives on GitHub, never in a file here.

2. **Search first** (`gh issue list --state all --search "<words>"`), so the same problem is not filed twice.

3. **Labels.** Each issue has:
   - `feature-request`;
   - `bug` or `enhancement`;
   - one area label: `content`, `performance`, `accessibility`, `seo`, `cleanup` or `security`;
   - `needs-owner` as well, while it waits on a fact or decision from the owner.

4. **An issue says** what is wrong or wanted, where (page and file path), why it matters to a visitor or to the code, and how to tell that it is done. The repository is public, so never include a key value, a customer's details, or a way to misuse an open weakness (`security.md`, rule 9).

5. **The checklist is issue #7,** "Pending fixes and improvements", pinned. Every open issue is listed there, and is ticked when its batch is live.

## Batches

6. **One branch per batch,** `batch/<yyyy-mm-dd>-<topic>`, created from an up-to-date `main`:
   ```sh
   git fetch origin
   git switch -c batch/<yyyy-mm-dd>-<topic> origin/main
   ```
   A batch holds related issues. Keep it small enough to compare every affected page before and after.

7. **One commit per issue, or a few.** Each commit names its issue number. A change that cannot be told apart from the next one cannot be reverted alone.

8. **Implementer agents commit on the batch branch and never push.** The orchestrator is the only one that pushes, with the branch named: `git push origin batch/<yyyy-mm-dd>-<topic>`. A plain `git push` depends on which branch you are on.

9. **A separate review agent reviews each item** before it counts as finished (`ai-sessions.md`, "Review"). A blocking finding is fixed and reviewed again.

10. **One pull request per batch,** into `main`. Its body is a checklist of the batch's issues, then the final check results. It carries no "Generated with" line:
    ```
    - [ ] #<issue> <what changed>
    - [ ] #<issue> <what changed>

    Build:
    Lint:
    Review: blocking findings
    Pages compared at 390, 320, 1024 and 1440 px:
    Not done or not verified:
    ```

## Final check and merge

11. **The orchestrator runs the final check itself,** on the exact head of the pull request. Earlier reports do not replace it, because items that pass alone can break each other.
    - [ ] `npm ci` and `npm run build` exit 0.
    - [ ] `npm run lint` exits 0 with no warnings.
    - [ ] Every item has a review, with 0 blocking findings.
    - [ ] Screenshots of every affected page at 390, 320, 1024 and 1440 px were compared with the same pages on `main`.
    - [ ] The diff holds no secret, no unexpected file and no image outside LFS.
    - [ ] `HANDOFF.md` and the rule pages are true.

    A new commit on the branch needs the check again.

12. **The owner sees the batch first, then the orchestrator merges.** The orchestrator serves the exact head of the pull request on a local preview (`npm run build`, then `npm run preview`) and waits for the owner's OK, because the owner decides what visitors see. Then it merges the pull request. The owner does not approve pull requests on GitHub. An item that waits on the owner is taken out of the batch instead of holding it up. Merge at a time when the publish and the live check can follow at once.

13. **Nobody pushes directly to `main` or force-pushes it.** Watch for commands that do it by accident: a plain `git push` while on `main`, `git push origin HEAD` from `main`, `git push --all` and `git push --mirror`.

## After the merge

14. **Publish, then check the live site.** Only the orchestrator publishes, because only it holds the Cloudflare token, in the laptop's keyring and never in this repository. It starts the queued production deployment of the merge commit through the Cloudflare Pages API, and waits until Cloudflare reports that it succeeded. Then it opens the changed pages on https://endurysluxuryhomes.com in a fresh tab, at phone and desktop width. Confirm that the change is there, that the home page and one property page load, and that the browser console shows no new error. The site shows no version number, so seeing the change is the only proof that it is live.

15. **If the live site is broken,** follow `playbooks/hotfix.md` at once.

16. **Close the batch:** tick its issues on #7 and close them, update `HANDOFF.md`, and delete the batch branch on GitHub and locally once its commits are in `main`. Never delete a branch that holds unmerged work. A `HANDOFF.md` edit made after the merge goes in with the next batch, because it cannot be pushed to `main` alone.

## When things move

- **`main` moved under an open batch** (a hotfix): merge it into the batch with `git merge origin/main`, then run the checks again. Do not rebase a pushed batch, because other agents may be working on it.
- **An item fails late:** take it out with `git revert <commit>` on the batch branch. Its issue stays open.
- **Dependabot or another bot opens a pull request:** treat it as an issue (`playbooks/dependencies.md`). Merging it puts it on `main`, so it goes live at the next publish like any other merge.
