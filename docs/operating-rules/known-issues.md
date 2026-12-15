# Build, lint and audit baseline

This page holds only the numbers to compare a change with. The findings that used to be here are GitHub issues now, listed on the pinned checklist, issue #7 "Pending fixes and improvements". A new finding goes to a new issue, never into this file (`github-workflow.md`, "Issues").

## Baseline (2026-12-15, end of batch 2: #16, #27, #26, #24, #25, #66, Node v26.15.0, npm 11.21.3)

Run from `frontend/`.

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | 190 packages added. 1 warning: `esbuild` has an install script |
| `npm run build` | 0 | 2906 modules, **no warning**. Entry JS 292.69 kB (94.88 kB gzip). One chunk per page, the largest `HomePage` at 13.41 kB. Shared chunks: contact form libraries (EmailJS, libphonenumber-js, validator; Rollup names it `useAddressSuggestions-*` after one of its modules) 267.10 kB (78.26 kB gzip); `PlacesAutocomplete`, loaded only on first use of the address field, 150.40 kB (33.28 kB gzip); `framerMotion` with the shared photo helpers (Rollup names it `propertyPhotoAlt-*` after one of its modules), only on the detail pages and `/properties/lee`, 117.02 kB (38.85 kB gzip). CSS 53.53 kB (9.65 kB gzip) |
| `npm run lint` | 0 | **0 errors, 0 warnings** |
| `npm audit` | 0 | **0 vulnerabilities** |

There are no tests and no type check to run. Rule, not yet enforced; `patterns.md`, "Targets not met yet".

## Reading the numbers

- Lint is clean, so any error or warning comes from your change. A component counts as used when it appears as a JSX tag, `<Footer />` or `<motion.img>`. The small `jsx-uses-variables` rule in `frontend/eslint.config.js` does that, for every component.
- Node prints a `DEP0205` deprecation warning during the build. It comes from a tool, not from this code.
- The advisory count can rise without any change here, because new advisories are published. If `package-lock.json` did not change, the advisory is new: file an issue and follow `playbooks/dependencies.md`.

## Using and changing the baseline

- A change may not add a lint error or warning, or a build warning. Fix the cause; do not switch a rule off with `eslint-disable` or loosen it in the config.
- A change that lowers a number updates this page in the same commit, so the improvement cannot slip back.
- Never raise a number to make a change pass. Fix the change, or explain the exception in the pull request.
- Update the date, the issue, and the Node and npm versions in the heading whenever you measure again.
