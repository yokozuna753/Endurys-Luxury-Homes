# Conventions

Paths are relative to `frontend/src/` unless they start with `frontend/`.

## Files and folders

- Components: PascalCase `.jsx`, one main component per file, file name equals component name.
- Each page has a folder under `components/` named after it: `ContactPage/ContactPage.jsx`.
- Page sections sit beside the page file: `CustomHomes/TopMedia.jsx`, `CustomHomes/Description.jsx`.
- Area pages live in `components/Properties/<Area>/`. The Miami-Dade folder is spelled `MiamidadeCounty`.
- Data files: camelCase `.js` in `components/Properties/PropertiesArray/`.
- Images: `assets/<Area>/<address>-images/`, kebab-case file names, plus an `index.js`. `Lee/8223-Estero-Blvd-Images` is an older exception.
- Videos: `assets/<Area>/video/`.
- General images (logo, home page strip): `assets/images/`.
- Files served as they are, such as the favicon: `frontend/public/`.
- Area keys and URLs: lower-case kebab-case, such as `miami-dade`.

## Components

- Function components with a default export.
- Both `export default function Name()` and `const Name = () => {}` exist. Use `export default function` in new files, and follow the file's own style when editing.
- Detail page sections receive one prop: `{ property }`.
- A page component composes sections and wraps them in `<section className="section-spacing">`. It ends with `<ContactForm />` (where wanted) and `<Footer />`.
- `ContactForm` and `Footer` already include `section-spacing`. Do not wrap them in it again.
- State is local (`useState`). There is no global store.

## Imports

- Relative paths only. No alias is configured.
- Import router items from `react-router-dom`. Some files import from `react-router`; leave them.
- Import images as modules. Do not write string paths to files in `assets/`.
- No `import React` is needed for JSX.
- Remove imports you stop using. Lint reports them.

## Links

- Internal links: `Link` or `NavLink` from the router, or `navigate()` in a button handler.
- `<a href>` for an internal page reloads the whole site, including the Maps script.

## Add a page

1. Create `components/<PageName>/<PageName>.jsx`. Use `ShowcaseCustomHomes/ShowcaseCustomHomes.jsx` as the model.
2. Import it in `router/index.jsx`. Add `{ path, element }` inside the `Layout` route's `children`.
3. Add the link to **both** menus in `components/NavBar/NavBar.jsx`. In the mobile menu keep `onClick={() => setIsMenuOpen(false)}`.
4. Use one `<h1>` per page.
5. Render `<Footer />` at the end of the page.
6. Add the route to the table in `architecture.md`.
7. Open the URL directly, not only through the menu. Whether the host serves `index.html` for deep links is set outside this repo.

## Code style

- Readable over clever. Give intermediate steps a name.
- No nested ternaries and no dense one-liners. The existing nested ternaries are not a model.
- Small functions with one job.
- Match the formatting of the file: 2 spaces, double quotes, semicolons. There is no formatter. Do not reformat code you are not changing.
- Comments explain why, or where a fact came from. Do not describe what the code does.
- Do not leave commented-out code or `console.log` behind.
- When a change needs the same edit in duplicated components, make it in each copy and say so in the commit.

## Dependencies and tools

- Run tools only through the repo: `npm run <script>` or `npx --no-install <tool>`, from `frontend/`.
- Plain `npx <name>` can download and run an unrelated package.
- Install with `npm ci`. Use `npm install <package>` only for an agreed new dependency.
- A new dependency needs a reason in the pull request. Check first that an installed package or a few lines of code would not do.
- Commit `frontend/package.json` and `frontend/package-lock.json` together.
- Do not run `npm audit fix`. It changes the lockfile. Propose it as its own change.

## Git

- The workflow and commit rules are in `AGENTS.md`.
- `frontend/.gitignore` covers `.env`, `*.local`, `node_modules` and `dist`. It does not cover names like `.env.production`.
- There is no `.gitignore` at the repo root. Read `git status` before every commit.
- LFS tracks `*.png`, `*.webp`, `*.jpg` and `*.jpeg` inside `frontend/`, lower-case extensions only. Other formats such as `.avif`, `.gif` and `.mp4` go into normal Git history. Do not add them without the owner's agreement.
