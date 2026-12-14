# Known issues and cleanup candidates

This is a record, not a task list. Fix an item only when the owner or orchestrator asks for it, in its own change. Remove it from here when it is fixed, and add new findings with a file path.

Paths are relative to `frontend/src/` unless they start with `frontend/` or say "root".
Found by reading the code on 2026-12-14. Nothing was checked in a browser.

## Baseline (2026-12-14, commit `a815a2a`, Node v26.15.0)

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | 200 packages added. npm reports 19 vulnerabilities: 2 critical, 14 high, 2 moderate, 1 low |
| `npm run build` | 0 | 2889 modules. 1 warning: a chunk over 500 kB. JS 883.52 kB (254.16 kB gzip), CSS 51.75 kB (9.25 kB gzip) |
| `npm run lint` | 1 | **39 errors, 1 warning**, in 22 files |

- All 39 lint errors are `no-unused-vars`. Most are leftover imports (`useParams`, `propertiesObj`, unused images).
- The warning is `react-hooks/exhaustive-deps` in `components/LandingPage/Slideshow.jsx`.
- 5 of the errors are false alarms: `motion` is used as `<motion.img>`, but the ESLint config does not count JSX use. The files are both `Pictures.jsx` and the `ExclusiveListings.jsx` of Lee, Miami-Dade and Pinecrest. A new file that uses `motion` will add one more. Say so in the pull request.
- Node also prints a `DEP0205` deprecation warning during the build. It comes from a tool, not from this code.

## Wrong or placeholder content visible to visitors

These need facts from the owner.

- **Amenities are the same on every property.** `Properties/PropertyDetail/Amenities.jsx` and the copy in `ExclusiveProperties/ExclusiveProperty/` show a fixed list, including "St. Andrews Country Club", "6 Bedroom" and "11,954 Total SQ FT".
- **Descriptions of another house.** In `Properties/PropertiesArray/properties.js`, ids 15, 4 and 6 describe "17133 Ericarose Court" in Boca Raton, "Designed by Hollub Group".
- In `exclusiveListings.js`, id 11 (Estero Blvd) uses the same text with the address changed. Id 5 also says "Designed by Hollub Group".
- **Text and numbers disagree:**
  - id 3: text says 5,846 sq ft, field says 5,086.
  - id 5: text says 4 bedrooms, 4 bathrooms and 3,931 sq ft, fields say 7, 10 and 9,450.
  - id 11: text says 6 bedrooms and 8.2 bathrooms, fields say 7 and 8.
  - id 15 has the same price, beds, baths and area as id 3. Possibly copied.
- **Placeholder heading.** `ExclusiveProperties/ExclusiveProperty/Description.jsx` prints "Enter Property Main Heading". It shows at `/properties/lee/exclusive-listings/11`, reached by clicking the carousel photo on `/properties/lee`.
- **Years in business differ.** "Since 2006" (`LandingPage/About.jsx`), "almost 20 years" (`LandingPage/HomePage.jsx`), "over two decades" (`CustomHomes/Description.jsx`).
- **Miami-Dade page text** in `MiamidadeCounty/TopMedia.jsx` is the Pinecrest text. It calls the county "close to Miami".
- The Miami-Dade hero video is named `6290-miami-dade.mp4`, but property 6290 is listed under Pinecrest.
- The footer year is hard-coded to 2025 in `components/Footer/Footer.jsx`.
- Regular property addresses have no city or ZIP, so the map may show the wrong place.

## Broken behaviour

- **The whole site depends on Google Maps.** `main.jsx` puts every page inside `<LoadScript>`. If the script is blocked or fails, visitors see only "Loading...".
- **Lee "View All" goes to the home page.** `Properties/Lee/ExclusiveListings.jsx` links to `/properties/lee/exclusive-listings/all`, which has no valid id. The right page is `/properties/exclusive-listings/all`. The unused Miami-Dade and Pinecrest copies have the same link.
- **Dead legal links.** `ContactPage/ContactPage.jsx` links to `/privacy` and `/terms`. Neither route exists, so both go to the home page.
- **After sending the form on `/contact`** the footer disappears along with the form.
- Property 11481 SW 93 ST (id 15) is missing from `/properties/miami-dade`, because those cards are hard-coded.
- Unknown URLs go to the home page without a message. There is no 404 page.

## Performance

- **The home page loads about 51 MB of images** for the moving strip and founder photo: `assets/images/one.webp` to `six.webp`. Each is 3 to 13 MB and about 8000 px on the long side. The strip shows them at 250 by 200 px.
- `assets/Miami-Dade/11481-images/` holds 27 images, about 42 MB in total, up to 3.9 MB each. The photo modal loads all of them at once.
- `assets/Miami-Dade/11035-images/` images are 3000 px wide, 415 to 840 KB.
- Two hero videos of 20 and 22 MB autoplay: `assets/Miami-Dade/video/6290-miami-dade.mp4` and `assets/Pinecrest/video/10801-pinecrest.mp4`. They have no poster image and are in normal Git history, not LFS.
- No `<img>` uses `loading="lazy"`. Only the map iframes do.
- All JavaScript is one file. No page is loaded on demand.
- `Lee/8223-Estero-Blvd-Images/index.js` exports 5 images that no page uses. They are still built.

## Accessibility and search

- No `alt` attribute: logos in `NavBar/NavBar.jsx` and `Footer/Footer.jsx`, two cards in `MiamidadeCounty/Properties.jsx`, one in `Pinecrest/Properties.jsx`.
- Empty `alt` on a linked photo: the first card in both of those `Properties.jsx` files.
- Generic `alt="Property"` on every detail and showcase hero.
- The mobile menu button has no label and is 24 px. The minimum is 44 px.
- Carousel arrows and the modal close button are 40 px. The arrows in `ExclusiveListings.jsx` have no label.
- Desktop dropdowns open only on hover, so the keyboard cannot reach them.
- Form fields have placeholders but no `<label>`. They use `alt`, which does nothing on text inputs.
- Map iframes have no `title`.
- The photo modal does not close with Escape and does not hold focus.
- `/contact`, `/properties/lee` and `/properties/exclusive-listings/all` have no `<h1>`.
- `frontend/index.html` has no meta description or social sharing tags. Every page has the same title.

## Cleanup candidates

- Duplicated components: see the table in `architecture.md`.
- Not rendered: all of `Properties/WestCoast/`, `MiamidadeCounty/ExclusiveListings.jsx`, `Pinecrest/ExclusiveListings.jsx`.
- `Properties/WestCoast/Footer.jsx` contains another company's legal text. Do not enable it.
- The comment "COMPONENT WONT BE USED" in `Properties/Lee/Lee.jsx` is out of date. The page has a route.
- `create-cloudflare` and `dotenv` in `frontend/package.json` are not imported anywhere in the app or its config.
- Unused files: `assets/react.svg`, `frontend/public/vite.svg`.
- `.DS_Store` is committed at the repo root, and there is no root `.gitignore`.
- The `dev` script is `vite -- host`. This looks like a mistyped `vite --host`. `frontend/vite.config.js` already sets `server.host: true`, so the dev server is open to the local network either way.
- `console.log` in `CustomHomes/TopMedia.jsx`. Commented-out key logging in both `Maps.jsx`.
- EmailJS ids are hard-coded in two files, and the two contact forms check phone numbers differently.
- `frontend/README.md` is still the default Vite text.
- `livingRooom11035` is misspelled in `assets/Miami-Dade/11035-images/index.js` and `properties.js`.

## Unknown, to check with the owner

- How the site is deployed: see "Deployment" in `AGENTS.md`.
- How the host handles deep links such as `/contact`. The repo has no hosting config or redirect file.
- Whether the Google Maps key is restricted to the site's domain, and whether EmailJS limits which sites can send.
