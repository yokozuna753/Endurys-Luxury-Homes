# Build, lint and audit baseline

This page holds only the numbers to compare a change with. The findings that used to be here are GitHub issues now, listed on the pinned checklist, issue #7 "Pending fixes and improvements". A new finding goes to a new issue, never into this file (`github-workflow.md`, "Issues").

## Baseline (2026-12-14, commit `a815a2a`, Node v26.15.0)

Run from `frontend/`.

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | 200 packages added |
| `npm run build` | 0 | 2889 modules. 1 warning: a chunk over 500 kB. JS 883.52 kB (254.16 kB gzip), CSS 51.75 kB (9.25 kB gzip) |
| `npm run lint` | 1 | **38 errors, 1 warning**, in 21 files (2026-12-14, after #19) |
| Advisories, as `npm ci` reports them | | 19 vulnerabilities: 2 critical, 14 high, 2 moderate, 1 low |

There are no tests and no type check to run. Rule, not yet enforced; `patterns.md`, "Targets not met yet".

## Reading the numbers

- All 38 lint errors are `no-unused-vars`. Most are leftover imports.
- The warning is `react-hooks/exhaustive-deps` in `frontend/src/components/LandingPage/Slideshow.jsx`.
- 5 of the errors are false alarms: `motion` is used as `<motion.img>`, but the ESLint config does not count JSX use. The files are both `Pictures.jsx` and the `ExclusiveListings.jsx` of Lee, Miami-Dade and Pinecrest. A new file that uses `motion` adds one more. Say so in the report.
- Node prints a `DEP0205` deprecation warning during the build. It comes from a tool, not from this code.
- The advisory count can change without any change here, because new advisories are published. A change in `package-lock.json` is what to look for.

## Using and changing the baseline

- A change may not add a lint error or warning, or a build warning, apart from the `motion` false alarm. Compare the messages as well as the totals, because one fixed and one new error add up to the same number.
- A change that lowers a number updates this page in the same commit, so the improvement cannot slip back.
- Never raise a number to make a change pass. Fix the change, or explain the exception in the pull request.
- Update the date, commit and Node version whenever you measure again.
