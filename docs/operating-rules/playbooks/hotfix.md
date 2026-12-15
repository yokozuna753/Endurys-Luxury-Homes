# Playbook: the live site is broken

Use this only when the live site is broken badly enough that it cannot wait for the open batch: pages do not load, the contact form does not send, or something wrong or harmful is shown to visitors. Anything else is an issue for a batch.

The checks are the same as for a batch. Only the size is different.

1. **Confirm it.** Open https://endurysluxuryhomes.com in a fresh tab and read the browser console. Write down what is broken, on which pages, and since when. If every page stays on "Loading...", read `../edge-cases.md` first, because the cause may be the Maps script and not our code.

2. **Find out whether our code caused it.** Compare with the last merge: `git fetch origin`, then `git log --oneline -5 origin/main`. A problem in Cloudflare, Google Cloud, EmailJS or the domain cannot be fixed here. Tell the owner at once, with what you saw.

3. **File an issue** with the label `bug`, and tell the owner that the site is broken and what will be done. The orchestrator does not wait for approval to fix it, unless the fix needs a business fact or an outside account.

4. **Branch from what is live,** not from the open batch:
   ```sh
   git fetch origin
   git switch -c hotfix/<yyyy-mm-dd>-<topic> origin/main
   ```
   Commit any batch work first. Do not stash or discard another agent's changes.

5. **Make the smallest fix that works.** When the last merge caused the problem, undoing it is usually the fastest safe fix: `git revert <commit>`, or `git revert -m 1 <commit>` for a merge commit. Then repair the real cause in a batch. No cleanup and no second topic.

6. **Run the same checks:** the build exits 0, and lint exits 0 with no warnings, a separate review with 0 blocking findings, and screenshots of every affected page at 390, 320, 1024 and 1440 px.

7. **The orchestrator pushes the branch, opens a pull request into `main`, runs the final check and merges it** (`../github-workflow.md`, rules 11 to 13). Never push the fix to `main` directly, however urgent it is.

8. **Check the live site** as soon as the deployment is done: the broken page, the home page and one property page. If it is still broken, go back to step 1.

9. **Bring the fix into the open batch:** on the batch branch, `git fetch origin`, then `git merge origin/main`, then run the checks again. Skipping this can bring the problem back with the next merge.

10. **Finish.** Tell the owner what was broken, for how long and what fixed it. Close the issue, file one for the real cause if the fix was a revert, delete the hotfix branch, and add the incident to `../edge-cases.md` and the log in `HANDOFF.md`. Those edits go in with the next batch.

Cloudflare's dashboard may be able to put an earlier deployment back. That is the owner's account, so it needs the owner's yes, and it has not been tried for this site.
