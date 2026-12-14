# Build, lint and audit baseline

This page holds only the numbers to compare a change with. The findings that used to be here are GitHub issues now, listed on the pinned checklist, issue #7 "Pending fixes and improvements". A new finding goes to a new issue, never into this file (`github-workflow.md`, "Issues").

## Baseline (2026-12-14, commit `a815a2a`, Node v26.15.0)

Run from `frontend/`.

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | 198 packages added |
| `npm run build` | 0 | 2887 modules. 1 warning: a chunk over 500 kB. JS 884.85 kB (254.08 kB gzip), CSS 52.54 kB (9.41 kB gzip) (2026-12-14, after #36) |
| `npm run lint` | 0 | **0 errors, 0 warnings** (2026-12-14, after #36) |
| Advisories, as `npm ci` reports them | | 19 vulnerabilities: 2 critical, 14 high, 2 moderate, 1 low (2026-12-14, after the unused packages were removed) |

There are no tests and no type check to run. Rule, not yet enforced; `patterns.md`, "Targets not met yet".

## Reading the numbers

- Lint is clean, so any error or warning comes from your change. A component counts as used when it appears as a JSX tag, `<Footer />` or `<motion.img>`. The small `jsx-uses-variables` rule in `frontend/eslint.config.js` does that, for every component.
- Node prints a `DEP0205` deprecation warning during the build. It comes from a tool, not from this code.
- The advisory count can change without any change here, because new advisories are published. A change in `package-lock.json` is what to look for.

## Using and changing the baseline

- A change may not add a lint error or warning, or a build warning. Fix the cause; do not switch a rule off with `eslint-disable` or loosen it in the config.
- A change that lowers a number updates this page in the same commit, so the improvement cannot slip back.
- Never raise a number to make a change pass. Fix the change, or explain the exception in the pull request.
- Update the date, commit and Node version whenever you measure again.
