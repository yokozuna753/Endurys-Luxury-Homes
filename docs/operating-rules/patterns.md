# House patterns and habits

These are the ways code is written here. Every session and subagent uses them, and a reviewer treats new or changed code that skips one as a finding. They come from the owner's CRM project, adapted to a static site.

Nothing enforces them except the few things ESLint checks (unused variables, hook dependencies): rule, not yet enforced. Reviewers check the rest by reading and by looking at the pages.

Much of the current code was written before these rules. "Where the code does not follow this yet" lists the gaps. Closing one is a GitHub issue, not a drive-by change.

Paths are relative to `frontend/src/` unless they start with `frontend/`.

## Habits

**Readable over clever.** The next reader has no memory of why you wrote it. Give intermediate steps a name. No nested ternaries and no dense one-liners. Small functions with one job.

**Reuse before you write.** Search first: `grep -rn "<what it does>" frontend/src`. Extend the component or helper that exists, or call it. Never copy one and change it slightly, because every later fix then has to be made twice.

**One owner per rule.** A rule, a format or a list lives in one shared place, and every caller uses it. Examples are how a property's link is built, how an area's name is shown, and how a price is printed. When two files need the same rule, move it to a shared module first. The paths of the exclusive-listing pages, for example, live in `router/routes.js`.

**No magic numbers and no special cases per caller.** Give a number a name that says what it means. Do not write `if (id === 15)`, or a condition for one page inside a shared component. Put the difference in the property data or in a prop.

**Fixes are universal and dynamic.** Fix the cause, so the fix holds for every property, text length and screen width. Let the layout decide what fits, instead of counting characters or measuring one screen. If one address breaks a card, the card is wrong, not the address.

**Follow the nearest good example.** `architecture.md`, "Duplicated components", names the copy to follow. If that one looks wrong too, say so in your report instead of starting a third way.

**Leave the file a little cleaner, within your change.** Removing a dead import or giving a clearer name is welcome in a file you already change. Anything larger is an issue, so that the review stays about your change.

**Comments are rare.** If code needs explaining, rename or split it first. Write a comment only for a reason or a source the code cannot show. Leave no commented-out code and no `console.log`; git keeps old code. The commented-out West Coast routes are scaffolding and stay until their issue is decided.

## Property data drives every page

- The two files in `components/Properties/PropertiesArray/` are the only source for a property's address, price, status, numbers, text and photos. A page reads them. It never types them again, because the second copy goes out of date.
- A list page shows cards by mapping over the data. Do not add hard-coded cards. Which properties are featured, and in which order, also belongs in the data.
- A link to a property is built from its `location` and `id` by one rule.
- Every property-specific fact on the detail page comes from the `property` prop. When a property has no value, leave the part out. Never fill it with a general list or another property's text.
- A screen survives a missing value. Leave out an empty price or status instead of crashing or printing an empty label. An empty heading shows the address; `Properties/propertyHeading.js` owns that rule.

## One shared component per kind of UI

Each of these should exist once, take its differences as props, and be used by every page:

| Kind | Props it needs |
| --- | --- |
| Area hero | video or photo, title, area name, description |
| Property card | the property, and which details to show |
| Property carousel | the images, the address, what a click opens |
| Detail page and its sections | the property |
| Footer, navbar, contact form | none, or only what differs |

Do not add another copy. Merge existing copies only under an issue, with every affected page compared before and after. Until then, a fix in one copy goes into every copy visitors can see, and the commit says so.

## Clickable elements

- Anything a person can click is a real link, button or form control, so the keyboard, the screen reader and the pointer cursor work without extra code.
- Going somewhere is a link (`Link` or `NavLink`), even when it looks like a button: `<Link to="/contact" className="btn-luxury">`. A visitor can open it in a new tab, and a search engine can follow it. Doing something, such as opening a menu or the next photo, is a `<button type="button">`.
- A click on a photo or a `div` is allowed only as a shortcut beside a real link or button that does the same.
- An icon-only button has an `aria-label` that says what it does. A button that opens something has `aria-expanded`.
- Focus is always visible. Never remove the outline without another clear focus style.
- Anything revealed by hover is also reachable by touch and by keyboard.

## Sizes on phones

- Write base classes for phones, then add `sm:`, `md:` and `lg:`. Check 320 px as well as 390 px. `md` starts at 790 px here, not at Tailwind's 768.
- Everything a person taps is at least 44 by 44 px on a touch screen: menu button, carousel arrows, close button, text links that stand alone, checkbox rows. Enlarge the tap area with padding, not the icon.
- A row of cards becomes one column. A row of numbers may wrap.

## Links that leave the screen

- A link to another website, a document or a map opens in a new tab with `target="_blank"` and `rel="noopener noreferrer"`, and tells screen readers "(opens in a new tab)". The visitor keeps their place on the site.
- A link inside the site stays in the same tab and goes through the router. `<a href="/...">` reloads the whole site.
- A phone number is a `tel:` link and an email address a `mailto:` link, in the same tab. On a phone, calling is the main thing a visitor wants to do.
- Never link to a page that does not exist. An unknown URL shows the "Page not found" page (`components/NotFound/NotFound.jsx`), which is a dead end for someone who followed our own link.

## Back links

A property page shows a link back to its list at the top left, for example "‹ Back to Pinecrest properties". Visitors arrive there from a shared link or a search result, where the browser's Back button leaves the site. Name the natural parent page, not "Back" alone. If the visitor came from another list on the site, go back to that one.

## Dialogs

A dialog, such as the photo gallery, moves the focus inside when it opens and keeps it there. It closes with Escape and with a visible close button, gives the focus back to what opened it, stops the page behind from scrolling, and has `role="dialog"`, `aria-modal="true"` and a name. Write this once and share it.

## Errors and load failures

- Say in plain words, on the page, what went wrong and what to do next. For the contact form, that includes the phone number. Never use `alert`, `confirm` or `prompt`: they block the page and ignore its style.
- Keep what the visitor typed when sending fails.
- After a refused form, show the error beside the field and move the focus to the first field with an error.
- One failing part never takes the page down. A map, a video or an outside script that does not load leaves its own place empty or shows a plain replacement, such as the address as text.
- A page that fails to draw, and an unknown URL, show a message with a way home, not a blank screen.

## Forms

- Every field has a visible `<label>`. A placeholder disappears as soon as someone types.
- Use the right `type` and `autoComplete` (`tel`, `email`, `postal-code`), so phones show the right keyboard and fill in known values.
- The submit button shows that it is working and cannot send twice.
- Validation has one owner, shared by both contact forms.

## Raw HTML

React escapes text, and the code relies on it. Never use `dangerouslySetInnerHTML`, `innerHTML` or `insertAdjacentHTML` (`security.md`, rule 7).

## Bars that stay on screen

Anything that stays on screen while the page scrolls under it, such as the navbar and its menus, has an opaque background from the theme. A translucent one, or a backdrop blur, lets photos show through the words someone is trying to read. A full-screen layer behind a dialog is the exception: it dims the page on purpose.

Page content starts below the bar. `router/Layout.jsx` makes that room with `pt-16`. A change to the bar's height changes both.

## Text

- No text runs out of its container or is cut off, at any width. Long words and addresses wrap. Text inside a flex row needs `min-w-0` or `flex-wrap`.
- Never hide overflow to make a layout problem disappear.
- Do not use `whitespace-nowrap` on names, addresses or anything else of unknown length.
- One `<h1>` per page, and headings in order.
- Use theme tokens for colour (`text-gold`, `bg-surface`, `border-gold`), never a new raw value.
- Wording comes from the owner or from existing facts. Never write a claim, number or testimonial to fill a space.
- Each page needs its own title and description, because that is what a search result shows.

## Images and video

- `.webp` only, at most 1920 px on the long side, and under about 400 KB. The largest place an image appears is a full-width hero, so anything bigger only costs the visitor data.
- Size a photo for the largest place it is displayed, at any window width, times 2 for sharp screens, and never above the limit in the first rule. Count a hover zoom as part of the display size. With `object-cover` the photo must cover both the width and the height of its box, whether it is portrait or landscape; with `object-contain` it only has to fill the side that limits it. A photo used in several places is sized for the largest one.
- The command for that, with ImageMagick: `magick original.webp -resize "<2 x width>x<2 x height>^" -strip -quality 90 -define webp:method=6 -define webp:use-sharp-yuv=1 photo.webp`. The `^` makes the photo cover the box; leave it out for `object-contain`. Example: a 250 x 200 px tile that zooms to 1.1 needs `550x440^`. `-strip` also removes the colour profile, so first convert a photo whose profile is not sRGB (`magick identify -verbose` shows it). Compare the result with the original at display size before replacing it.
- Replaced originals stay in the Git history, in LFS. To show a photo larger than its file allows, restore the original and export it again with the command above; never enlarge the small file. Find the commit with `git log --follow -- <path>`, then run `git show <commit>:<path> | git lfs smudge > <folder outside the repository>/original.webp`.
- Render every image with `components/Image/Image.jsx`, never a bare `<img>`. Inside framer-motion use `components/Image/MotionImage.jsx`, not `motion.img`. `Image` is lazy by default (`loading="lazy"`, `decoding="async"`), so an image below the first screen needs nothing extra.
- The first visible image of a page gets `isPageHero`: loaded at once, with high priority. Only one per page. That is the hero photo, or, on a page that opens with a list of cards, the first card's photo (`isPageHero` on index 0). A card list further down a page never gets it.
- An image that moves into view gets `movesIntoView`, which turns lazy loading off: the browser starts loading a lazy photo only when it enters the screen, so one that slides in shows up blank (measured on the home page strip, 2026-12-14). That covers the home page strip and a carousel photo after the first slide. Keep those photos small instead.
- The caller's `className` fixes the image's box before the file arrives, so the page does not jump: a height (`h-80`), `h-full` inside a box with a height, or an aspect ratio (`aspect-square` on the logo).
- `alt` is required; in development `Image` throws without it. It says what the photo shows ("Pool and rear terrace at dusk"), not "Property". Use `alt=""` only for decoration, such as a hero photo behind the page title. A photo that is the only content of a link says where the link goes: a property card uses the property's address. The data has no photo captions, so a property photo uses `getPropertyPhotoAlt(property, index)` from `Properties/propertyPhotoAlt.js` ("<address>, photo 2 of 10"); never guess what a photo shows.
- Property photos (`assets/<Area>/<address>-images/`) have one cap: `-resize "1920x1920>"`. The largest place they appear is the detail page hero, the full window width and 90% of its height with `object-cover`, which times 2 is above the 1920 px limit at any desktop width; the same file also fills the carousel, cards and the gallery. The `>` never enlarges a smaller photo. Export each photo from its original with the rest of the command above; keep the file already in the repository if the export comes out larger and the file already fits the cap.
- Import images as modules. Never write a string path into `assets/`.
- Load many large photos only when they are about to be seen. The photo carousel loads the photo it shows and, once that has loaded, fetches only the next and the previous one with `components/Image/preloadImage.js`; the "all images" gallery relies on `Image`'s lazy loading.
- A hero video plays through `components/HeroVideo/HeroVideo.jsx` with a `poster`: the picture shown until the video plays. With reduced motion, or when the browser has Save-Data on, `HeroVideo` renders only the poster, through `Image` with `isPageHero`, and no `<video>`, so the browser requests no video bytes.
- A hero video is muted, so it has no sound track. Compress it with `ffmpeg -i original.mp4 -c:v libx264 -preset slow -crf 32 -pix_fmt yuv420p -an -movflags +faststart video.mp4`. Keep its length, frame rate and size; never enlarge it, and scale one wider than 1280 px down with `-vf "scale='min(1280,iw)':-2"`. CRF 32 is the highest value at which frames compared with the original at 1440 px showed no banding or blocks in sky and water (2026-12-15: both hero videos 41.7 MB -> 13.3 MB); CRF 33 began to smear the pool tiles. `+faststart` lets playback start before the whole file arrives.
- The poster is the video frame at a second that shows a clear picture, because a video can start in black. It sits next to the video as `<video name>-poster.webp`, imported as a module: take the frame from the original, scaled by the same rule as the video so that it is never wider than 1280 px (`ffmpeg -i original.mp4 -ss <second> -frames:v 1 -vf "scale='min(1280,iw)':-2" frame.png`; the original has no compression marks), then run the image command above with `-resize "1920x1920>"`. The poster then has exactly the video's size, so poster and video fill the `object-cover` hero the same way; the `>` only shrinks, so the poster never passes the 1920 px cap, whatever the source.
- Replace a video at its path instead of adding a copy. Videos stay in normal Git history, not LFS: the owner decided this on 2026-12-15, because a compressed hero video is about 7 MB, LFS would not shrink the history that already holds the old files, and every Cloudflare build would spend LFS bandwidth. Ask the owner before adding a new video. The uncompressed originals of both hero videos are in the Git history before the #25 commit; export again from them (`git log --follow -- <path>`, then `git show <commit>:<path> > <folder outside the repository>/original.mp4`), never from the compressed file.

## Motion

- Prefer the CSS classes in `index.css`. They already stop for `prefers-reduced-motion`.
- Content is visible by default. An on-load fade-in is an `animate-fade-in-*` class, with a `delay-*` class for a stagger; its `both` fill keeps it hidden only during the delay. A fade-in when something scrolls into view uses `useReveal` from `reveal.js`: `const [revealRef, revealClassName] = useReveal();`, put `revealRef` on the element that triggers it, and ``className={`delay-200 ${revealClassName("animate-fade-in-left")}`}`` on each element that fades in. Every element that shares one ref fades in together, staggered by its delay, as soon as any part of the ref's element is on screen. The hook adds the hidden start state (`scroll-animate`) only when the fade-in is sure to run, so a hidden or printed page, reduced motion and a browser without `IntersectionObserver` show the content at once; so does an element already on screen or above it when the page opens. Never write `scroll-animate` by hand, and give the hook no threshold or margin.
- framer-motion stops too, through `framerMotion.js`, so its animations need nothing extra. Import `motion` and `AnimatePresence` from that file, not from `framer-motion`. Two exceptions, neither used today: `useSpring` ignores the setting, and a drag without constraints jumps back to its start. Check `usePrefersReducedMotion` there.
- `requestAnimationFrame` and other JavaScript movement do not stop by themselves. Check `usePrefersReducedMotion` from `reducedMotion.js` before starting a loop. framer-motion's own `useReducedMotion` misses a change made while the page is open.
- Play a hero video with `HeroVideo` and give it a `poster` ("Images and video"). With reduced motion it shows only the poster.
- With reduced motion everything is still visible and usable; only the movement goes. Autoplaying video counts as motion.
- Motion never delays content the visitor came for.

## Unfinished scaffolding

A lot of code was prepared for future work and never finished. The owner decided on 2026-12-14 that it is unfinished scaffolding:

- the West Coast area: `components/Properties/WestCoast/`, its commented-out routes and its menu link;
- the empty exclusive-listing areas, `miami-dade` and `westcoast`, in `exclusiveListings.js`, and the `ExclusiveListings.jsx` of Miami-Dade and Pinecrest, which no page renders;
- the fixed amenities list in both `Amenities.jsx` files;
- description text copied from another house.

Never delete it and never ship it as it is. Each piece needs an issue that decides "finish" or "remove". Until then leave it alone, and never treat its text as fact. Some of it is already visible to visitors. That is a reason to raise its issue, not to fill it with a guess.

## Files, names and imports

- Components: PascalCase `.jsx`, one main component per file, file name equals component name.
- Each page has a folder under `components/` named after it: `ContactPage/ContactPage.jsx`. Its sections sit beside it: `CustomHomes/TopMedia.jsx`.
- Area pages live in `components/Properties/<Area>/`. The Miami-Dade folder is spelled `MiamidadeCounty`.
- Data files: camelCase `.js` in `components/Properties/PropertiesArray/`.
- Images: `assets/<Area>/<address>-images/`, kebab-case file names, plus an `index.js`. `Lee/8223-Estero-Blvd-Images` is an older exception.
- Videos: `assets/<Area>/video/`. General images, such as the logo: `assets/images/`.
- Files served as they are, such as the favicon: `frontend/public/`.
- Area keys and URLs: lower-case kebab-case, such as `miami-dade`.
- Plain names that say what a thing is or does (`featuredProperties`, `openGallery`), without abbreviations.
- Relative imports only. No alias is configured.
- Import router items from `react-router-dom`. Some files import from `react-router`; leave them.
- No `import React` is needed for JSX. Remove imports you stop using.

## Components

- Function components with a default export. Use `export default function Name()` in new files, and follow the file's own style when editing.
- Never define a component inside another component. React then makes a new one on every render, and its state is lost.
- Detail page sections receive one prop: `{ property }`.
- A page wraps each section in `<section className="section-spacing">` and ends with `<ContactForm />` (where wanted) and `<Footer />`. Those two already include `section-spacing`; do not wrap them in it again.
- State is local (`useState`). There is no global store, and nothing here needs one.
- Match the formatting of the file: 2 spaces, double quotes, semicolons. There is no formatter. Do not reformat code you are not changing.

## Git and images

- LFS tracks `*.png`, `*.webp`, `*.jpg` and `*.jpeg` inside `frontend/`, lower-case extensions only. Other formats, such as `.avif`, `.gif` and `.mp4`, go into normal Git history; for `.mp4` that is the owner's decision of 2026-12-15 ("Images and video"). Do not add them without the owner's agreement.
- Read `git status` before every commit. The two `.gitignore` files cover `.env` files, `node_modules`, `dist` and `.DS_Store`, not a stray screenshot or note.

## Where the code does not follow this yet

Known gaps on 2026-12-14. Each belongs in a GitHub issue on the checklist, #7; file one if it is missing. Remove the line here when its issue is merged.

| Pattern | Current code |
| --- | --- |
| Data drives every page | Hard-coded cards in `MiamidadeCounty/Properties.jsx`, `Pinecrest/Properties.jsx` and `LandingPage/Projects.jsx`. `Amenities.jsx` ignores its property |
| One shared component | Copies of the detail page, area hero, cards and carousel (`architecture.md`, "Duplicated components") |
| One owner per rule | The property link is built separately in both `ShowcaseProperties.jsx` files and in `ExclusiveListingsAll.jsx`. Only the home, showcase, contact and exclusive-listing paths are in `router/routes.js`, and many links still type the first three; every other path is typed where it is used. The two contact forms validate separately |
| Clickable elements | "View home" and "Request information" are buttons that call `navigate()`. The gallery opens only by clicking the photo. Some icon buttons have no label |
| Sizes on phones | The mobile menu button is 24 px, the carousel arrows and close button 40 px |
| Links | The navbar logo is `<a href="/">`. The phone number is plain text. `/privacy` and `/terms` do not exist |
| Back links | No property page has one |
| Dialogs | The photo gallery does not close with Escape and does not hold the focus |
| Errors | Both contact forms use `alert` |
| Forms | Fields have placeholders but no labels |
| Bars that stay on screen | The navbar, the mobile menu and the dropdowns are translucent with a backdrop blur |
| Text | Most files write `text-[#c6a15b]` instead of `text-gold`. Three pages have no `<h1>`. Every page except "Page not found" has the same title |
| Components | `Lee/ExclusiveListings.jsx` defines components inside a component |

## Targets not met yet

These are standards of the owner's other project that this repository cannot meet today. Each is a rule, not yet enforced, and the gap is tracked as a GitHub issue. Do not add the tooling as a side effect of other work, and do not write as if it existed.

- **TypeScript,** strict, so that a missing property field is found before the page is opened. Until then, keep to the field table in `playbooks/adding-or-editing-a-property.md`.
- **A test suite,** with a test that fails before a fix and passes after it. The first candidates are the property data (unique ids, `location` equal to its area, required fields) and the form validation. Until then, describe in the report how you reproduced the problem and how you saw it fixed.
- **Browser layout tests** at 320, 390, 1024 and 1440 px, for clipped text and small tap targets. Until then, compare screenshots by eye, taken the way a visitor sees the site:
  - In a headless browser, bring the page to the front (`Page.bringToFront`, `Emulation.setFocusEmulationEnabled`) and check that `document.visibilityState` is `visible`. A hidden page gets no scroll reveals (`edge-cases.md`, "A section is blank only in a headless screenshot").
  - Scroll with `scrollTo({ top, behavior: "instant" })` or real wheel input. The site sets `scroll-behavior: smooth`, and a smooth `scrollTo` in headless Chromium may not move the page at all.
- **Automatic checks** (CI or a local script) that run the build and lint before a merge. Until then, the orchestrator runs them by hand (`github-workflow.md`, rule 11).
