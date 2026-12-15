# Playbook: add, update or remove a package

Work in `frontend/`. Never run `npm install` at the repository root.

Each dependency change is its own issue and its own commit, so that it can be reverted alone.

## Add a package

1. Ask whether the site can do without it. An installed package, a browser feature or a few lines of code is often enough. Every package is code that visitors download or that runs on the computer that builds the site.
2. Check that it is maintained, that the name is spelled right, how much it adds to the bundle, and whether it runs an install script.
3. Write the reason on the issue. It goes into the commit and the pull request too.
4. Install exactly that package: `npm install <package>`. Use `--save-dev` for something only the build or lint needs.
5. Compare the bundle size with `../known-issues.md`, and report the difference.

## Update a package or fix an advisory

1. Run `npm audit` and read the advisory itself, not only its severity. Note whether the package reaches the visitor's browser or only runs during the build, and whether this site uses the affected part.
2. Update only the package concerned: `npm update <package>` inside its current range, or `npm install <package>@<version>` for a newer one. Read the release notes before a new major version.
3. When the problem is in a package that another one brings in, update the one that brings it in. If it has no fixed release, use an `overrides` entry in `frontend/package.json`, and file an issue that says when to remove it.
4. Never run `npm audit fix --force`. It installs new major versions without asking. Plain `npm audit fix` changes many packages at once, so it is never a side effect of another change.
5. Do not follow a suggestion to downgrade a package without reading why.
6. A pull request from Dependabot or another bot is handled the same way. Never merge it on its own say-so, because a merge puts it on `main`, and `main` goes live at the next publish.

## Remove a package

1. Search for its imports and for its use in the config: `grep -rn "<package>" frontend/src frontend/index.html frontend/vite.config.js frontend/eslint.config.js`.
2. `npm uninstall <package>`.

## Check

1. `git diff --stat` shows only `frontend/package.json`, `frontend/package-lock.json` and files the change needs. Read the `package.json` diff line by line.
2. Install again from the lockfile with `npm ci`. It must exit 0.
3. A package that every page uses (React, the router, Tailwind, Vite) affects every page. Compare all routes in `../architecture.md`, not only one. For the map, carousel or form packages, compare the pages that use them, and use the feature. Do not submit the contact form.
4. Update the numbers in `../known-issues.md`.
5. Finishing steps in `README.md`. Commit `package.json` and `package-lock.json` together.
