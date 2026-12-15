# What must change together

Each list names the places that change together when that area changes. Nothing checks this: plain JavaScript will not tell you that a page forgot a new field. Rule, not yet enforced, so search.

Paths are relative to `frontend/src/` unless they start with `frontend/` or name a root file. `Properties/` is short for `components/Properties/`. The lists were made on 2026-12-14. Run the search given with each one to find places added since.

## A property

Search for the street number and for `/<id>`.

- Photos in `assets/<Area>/<address>-images/`, and the `index.js` in that folder.
- The entry in `Properties/PropertiesArray/properties.js` or `Properties/PropertiesArray/exclusiveListings.js`, with its image import. Never in both.
- The hard-coded cards in `Properties/MiamidadeCounty/Properties.jsx` and `Properties/Pinecrest/Properties.jsx`.
- The home page cards in `components/LandingPage/Projects.jsx`, if the property is featured. They repeat the address, beds and baths.
- The same number inside the `description` text.
- The ids in use in `playbooks/adding-or-editing-a-property.md`, and the property counts in `HANDOFF.md`.

## A field of a property

Search: `grep -rn "livingArea" frontend/src`.

- Every entry in both data files.
- The detail pages: `Properties/PropertyDetail/` and `Properties/ExclusiveProperties/ExclusiveProperty/`.
- The heading rule in `Properties/propertyHeading.js`, for `heading` and `address`, and the photo alt rule in `Properties/propertyPhotoAlt.js`, for `address` and `images`.
- The list pages: `components/CustomHomes/ShowcaseProperties.jsx`, `components/ShowcaseCustomHomes/ShowcaseProperties.jsx`, `Properties/ExclusiveProperties/ExclusiveListingsAll/ExclusiveListingsAll.jsx`, and `Properties.jsx` and `ExclusiveListings.jsx` in `Properties/Lee/`.
- The field table in `playbooks/adding-or-editing-a-property.md`.

## An area

Search: `grep -rn "pinecrest" frontend/src --include=*.jsx --include=*.js`.

- The area key in the data files, and the same value in each entry's `location`.
- The area page and detail routes in `router/index.jsx`. `router/routes.js` needs no change: it takes the area as a parameter.
- `validAreas` in `Properties/PropertyDetail/PropertyDetail.jsx`.
- The Properties links in `components/NavBar/navMenus.js`. Both menus show them.
- The area lists and link rules in both `ShowcaseProperties.jsx` files and in `ExclusiveListingsAll.jsx`.
- `architecture.md` and `playbooks/adding-or-editing-a-property.md`.

## A route or page

- `router/routes.js`, which owns the paths of the home, showcase, contact and all-exclusive-listings pages, and of one exclusive listing's page. New links import from it. Many older links still type the home, showcase and contact paths, so search for the path too. The other paths are typed where they are used.
- `router/index.jsx`. A page loads lazily: `lazy: lazyPage(() => import(...))`, not `element` and not a static import (`architecture.md`, "Startup"). Its `/properties/:county/exclusive-listings/:id` pattern must match `exclusiveListingPath` in `router/routes.js`. Keep `/properties/:county/exclusive-listings/:id` above the detail routes (`architecture.md`, "Routes").
- The navbar. A link inside Properties, Services or Our Work is in `components/NavBar/navMenus.js`, once for both menus. Home, Exclusive Listings and Contact are typed in both menus of `components/NavBar/NavBar.jsx`, desktop and mobile.
- Links in the page text and the footer. `components/Footer/Footer.jsx` has no links today; check it when that changes.
- `<Footer />` on the page itself, because the layout does not render it.
- Every link to a path you renamed or removed. An unknown URL shows the "Page not found" page. `components/NotFound/NotFound.jsx` itself links to the home, showcase and contact pages.
- The route table in `architecture.md`.

## A shared component or class

- Every page that uses it: `grep -rn "<Name" frontend/src` for a component, or the class name for a class in `index.css`.
- Every copy of it that visitors can see (`architecture.md`, "Duplicated components").
- Screenshots of all those pages, not only the one you were asked about.
- `architecture.md`, if the component's job, its props or the list of copies changed.

## The contact form

- `components/ContactForm/ContactForm.jsx` and `components/ContactPage/ContactPage.jsx`: fields, validation, EmailJS ids and the success and failure messages.
- The EmailJS template, which the owner controls. Field names must match it.
- "Contact form" in `architecture.md`.

## Company facts

Search for the old value before changing it, in every way it can be written.

- Phone and address: `components/Footer/Footer.jsx` and `components/ContactPage/ContactPage.jsx`. The phone number is written in a different format in each.
- Years in business: `components/LandingPage/About.jsx`, `components/LandingPage/HomePage.jsx` and `components/CustomHomes/Description.jsx`.
- Legal text: `components/Footer/Footer.jsx`.

## Colours, fonts, breakpoints and shared classes

- `@theme` and the classes in `index.css`.
- Fonts: the Google Fonts link in `frontend/index.html`.
- "Styling" in `architecture.md`, and every page that uses what changed.

## A browser setting (`VITE_*`)

- The code that reads it: `grep -rn "import.meta.env" frontend/src`.
- `frontend/.env` on each computer and the build settings of the host. The owner changes both.
- `README.md` (the name only), `security.md`, and "Maps" in `architecture.md`.

## A dependency

- `frontend/package.json` and `frontend/package-lock.json`, in the same commit.
- The imports: a removed package has none left, and an added one is used.
- The baseline in `known-issues.md`, because the module count, bundle size and advisories change.
- The stack line in `AGENTS.md` and the text in `architecture.md`, if they name it.

## Finishing a change

- The commit on the batch branch, with the issue number.
- The rule pages the change made wrong (`maintaining.md`).
- The baseline in `known-issues.md`, if the change improved it.
- `HANDOFF.md`: "Current state" and the log.
- After the merge, the tick on issue #7.
