# Architecture and site map

Paths are relative to `frontend/src/` unless they start with `frontend/`.
`Properties/` is short for `components/Properties/`.

## Startup

1. `frontend/index.html` loads the Google Fonts and `main.jsx`.
2. `main.jsx` renders the router at once. Nothing waits for the Google Maps script ("Maps").
3. `router/index.jsx` defines every route. `router/Layout.jsx` wraps them all. `router/routes.js` holds the paths that routes and links share: home, showcase, contact and the exclusive listings. It imports no components, so any component can import it without a cycle.
4. Every page loads lazily, as its own chunk (#27). Each route has `lazy: lazyPage(() => import("<page file>"))` instead of `element`; `lazyPage` in `router/index.jsx` is the one helper for this. The entry chunk holds React, the router, the layout and the navbar.
   - On the first page of a visit, `LoadingLayout` from `router/Layout.jsx` shows the navbar and `router/PageLoading.jsx` (a "Loading" line, no footer) until the page's chunk arrives. Later links keep the current page on screen until the next one is ready, so they show no loading screen.
   - `LoadingLayout` has no `ScrollRestoration` on purpose: mounted under the short loading screen, it would restore a reload's position there and lose it.
   - A page whose chunk fails to load (for example, after a deploy removed the old file names), or that throws while drawing, shows `router/PageError.jsx` inside the layout: a plain message, a Reload button and a Home link that loads the site afresh. The `ErrorBoundary` sits on the pathless route that groups all pages.
   - framer-motion is only in the chunks of the pages that use it, and the Places autocomplete only in its own chunk ("Maps").

## Routes

| Path | Component | Shows |
|---|---|---|
| `/` | `components/LandingPage/HomePage.jsx` | Hero, About, founder message, moving image strip, 3 featured projects, services, contact form |
| `/properties/miami-dade` | `Properties/MiamidadeCounty/MiamiDade.jsx` | Video hero, 3 hard-coded property cards, contact form |
| `/properties/pinecrest` | `Properties/Pinecrest/Pinecrest.jsx` | Video hero, 2 hard-coded property cards, contact form |
| `/properties/lee` | `Properties/Lee/Lee.jsx` | Cards and carousel for Lee exclusive listings. Not linked from the navbar |
| `/properties/exclusive-listings/all` | `Properties/ExclusiveProperties/ExclusiveListingsAll/ExclusiveListingsAll.jsx` | Every exclusive listing, all areas |
| `/properties/miami-dade/:area/:id` | `Properties/PropertyDetail/PropertyDetail.jsx` | One property |
| `/properties/pinecrest/:area/:id` | same | One property |
| `/properties/lee/:area/:id` | same | One property |
| `/properties/:county/exclusive-listings/:id` | `Properties/ExclusiveProperties/ExclusiveProperty/ExclusiveProperty.jsx` | One exclusive listing, older copy of the detail page |
| `/services/custom-homes` | `components/CustomHomes/CustomHomes.jsx` | Service text and all regular properties |
| `/our-work/showcase-custom-homes` | `components/ShowcaseCustomHomes/ShowcaseCustomHomes.jsx` | All regular properties plus all exclusive listings |
| `/contact` | `components/ContactPage/ContactPage.jsx` | Contact details, office map, form |
| `*` | `components/NotFound/NotFound.jsx` | Any unknown URL: a "Page not found" message with links to Home, Properties (the showcase page) and Contact |

Notes:

- The normal detail URL repeats the area: `/properties/pinecrest/pinecrest/4`.
- `PropertyDetail` reads only `:area` and `:id`. `PropertyDetail` and `ExclusiveProperty` render `NotFound` for an unknown area or id.
- `/properties/:county/exclusive-listings/:id` and `/properties/<area>/:area/:id` score equally in react-router. The first one listed wins, so keep the exclusive route above the others.
- `NotFound` keeps the visited URL in the address bar. The host answers 200 for every path, so the component renders its own `noindex` tag and page title. React removes both when the visitor moves on.
- The `westcoast` routes are commented out in `router/index.jsx`. To enable one, give it a `lazy` entry like the others, not `element`.

## Layout, navbar, footer

- `router/Layout.jsx` renders `NavBar`, then `<main className="pt-16 overflow-x-hidden">` with the page and `ScrollRestoration`. `LoadingLayout` in the same file uses the same frame (`PageFrame`) around the loading screen.
- A page opened by a link, a typed URL or the logo starts at the top; Back, Forward and a reload return to the old position. The last lines of `router/index.jsx` make that work for full page loads. Check it again after each react-router update.
- `pt-16` makes room for the fixed 64 px navbar.
- `overflow-x-hidden` hides sideways overflow. Content can be cut off without a scrollbar showing it.
- `components/NavBar/NavBar.jsx` contains two separate menus: desktop (`hidden md:flex`) and mobile (`isMenuOpen`). Both read the Properties, Services and Our Work links from `components/NavBar/navMenus.js`. Home, Exclusive Listings and Contact are typed in both; change them in both.
- `components/NavBar/NavDropdown.jsx` is the desktop dropdown, used for every menu in that list. It opens on mouse hover, click, tap, Enter or Space. It closes a moment after the mouse leaves, unless the keyboard is being used in it, and on Escape, a press outside, tabbing out, a followed link, Back and Forward. `NavBar` holds which one is open, so two are never open together. The button's `aria-expanded` is also what shows the panel in `index.css`.
- `components/Footer/Footer.jsx` is not in the layout. Each page imports it. `HomePage`, area, service, detail and contact pages all render it themselves.
- The footer holds the owner's name, phone, address and legal text. The copyright year is the current year, computed when the footer renders.
- Phone and address also appear in `ContactPage.jsx`. Change both files together.

## Property data flow

```
assets/<Area>/<address>-images/*.webp
  -> index.js in the same folder   (imports each file, exports named variables)
  -> Properties/PropertiesArray/properties.js          (propertiesObj: regular)
     Properties/PropertiesArray/exclusiveListings.js   (exclusiveProperties: exclusive)
  -> list pages and detail pages
```

- Both data objects are keyed by area. Each value is an array of property objects.
- `propertiesObj` has `miami-dade` and `pinecrest`.
- `exclusiveProperties` has `lee`, `miami-dade` (empty), `pinecrest` and `westcoast` (empty).
- Field meanings are in `playbooks/adding-or-editing-a-property.md`.

What reads the data, and what does not:

| Place | Source |
|---|---|
| `CustomHomes/ShowcaseProperties.jsx` | `propertiesObj`: miami-dade and pinecrest only |
| `ShowcaseCustomHomes/ShowcaseProperties.jsx` | `propertiesObj` (same two areas) plus all of `exclusiveProperties` |
| `ExclusiveListingsAll.jsx` | all of `exclusiveProperties` |
| `Properties/Lee/Properties.jsx`, `Lee/ExclusiveListings.jsx` | `exclusiveProperties.lee` |
| `PropertyDetail.jsx` | `propertiesObj[area]` first, then `exclusiveProperties[area]` |
| `ExclusiveProperty.jsx` | `exclusiveProperties` only |
| `MiamidadeCounty/Properties.jsx`, `Pinecrest/Properties.jsx` | **Hard-coded** cards: image, address and id typed in the JSX |
| `LandingPage/Projects.jsx` | **Hard-coded** cards linking to ids 4, 15 and 1, with typed bed/bath text |

## Detail page

`PropertyDetail.jsx` renders, in order: `TopMedia` (first image, status chip, address, area), `Description` (heading or address, price, beds, baths, size, text), `Amenities`, `Pictures`, `Maps` (the "Location" heading and `LocationMap`), `ContactForm`, `Footer`.

- `Properties/propertyHeading.js` owns the rule for the heading: the property's `heading`, or its full `address` when there is none. Both `Description.jsx` copies call it.
- `Amenities.jsx` shows one fixed list for every property. It ignores the `property` prop. It is unfinished scaffolding (`patterns.md`).
- `Pictures.jsx` is a swipeable carousel. A click opens a modal with every image. The carousel loads the photo it shows, then fetches the next and the previous one (`components/Image/preloadImage.js`); the modal's photos load lazily as they scroll into view.

## Duplicated components

Nothing here is shared, except `NavBar` and its `NavDropdown`, `Footer`, `ContactForm`, `NotFound`, `HeroVideo`, `Image` and `MotionImage`, `LocationMap` and the detail page's `Maps`. Use the canonical file as the model. Do not merge duplicates as a side effect of another task; that is its own issue (`patterns.md`, "One shared component per kind of UI").

| Component | Copies | Canonical |
|---|---|---|
| Detail page parts (`TopMedia`, `Description`, `Amenities`, `Pictures`) | `Properties/PropertyDetail/`, `Properties/ExclusiveProperties/ExclusiveProperty/` | `PropertyDetail/`. Almost every link points there. `ExclusiveProperty` already uses `PropertyDetail/Maps.jsx` |
| Area `TopMedia` (video hero) | `MiamidadeCounty/`, `Pinecrest/`, `WestCoast/` | `Pinecrest/TopMedia.jsx`. `MiamidadeCounty/` is equivalent; `WestCoast/` is an old draft |
| Image-hero `TopMedia` | `CustomHomes/`, `ShowcaseCustomHomes/` | `ShowcaseCustomHomes/TopMedia.jsx` |
| Area `Properties` (cards) | `Lee/`, `MiamidadeCounty/`, `Pinecrest/`, `WestCoast/` | `Lee/Properties.jsx`. It is the only one that reads the data |
| Area `ExclusiveListings` (carousel cards) | `Lee/`, `MiamidadeCounty/`, `Pinecrest/`, `WestCoast/` | `Lee/ExclusiveListings.jsx`. It handles the empty case and is the only one rendered |
| `ShowcaseProperties` | `CustomHomes/`, `ShowcaseCustomHomes/` | `ShowcaseCustomHomes/ShowcaseProperties.jsx`. It covers all areas and exclusives |
| `Description` | `CustomHomes/`, detail pages | Unrelated despite the name |
| `Footer` | `components/Footer/`, `Properties/WestCoast/` | `components/Footer/Footer.jsx` |
| Contact form | `ContactForm/ContactForm.jsx`, inside `ContactPage/ContactPage.jsx` | `ContactForm.jsx`. Both have address autocomplete through the same hook and component. Apply field or validation changes to both |

`Properties/WestCoast/` is not routed. It holds placeholder content and another company's legal text. It is unfinished scaffolding: do not enable it as it is, and do not delete it without an issue that decides so.

## Styling

- Tailwind 4 runs through the `@tailwindcss/vite` plugin. There is no `tailwind.config.js`. Theme tokens are in `@theme` in `index.css`.
- `index.css` is the only stylesheet. It also holds the shared component classes and animations.

Breakpoints: `md` is changed to **790 px** (Tailwind's default is 768). `sm` 640, `lg` 1024 and `xl` 1280 are defaults. Custom ones: `xxxxxxs` 308, `xxxxxs` 385, `xxxxs` 440, `xxxs` 500, `xxs` 600, `xs` 680, `s` 755, `md-l` 990.

Colours:

| Token | Value | Use |
|---|---|---|
| `gold` | `#c6a15b` | Accent: headings, rules, hover |
| `gold-dark` | `#b28f4f` | Scrollbar hover |
| `gold-light` | `#dfc08a` | Hero highlight, gold button hover |
| `ink` | `#0a0a0a` | Body background |
| `surface` | `#131313` | Image placeholders |

Sections use `bg-black`. Body text uses `text-gray-300` or `text-gray-400`. Most existing JSX writes the hex value (`text-[#c6a15b]`) instead of the token class (`text-gold`). They give the same colour.

Fonts: `font-display` is Cormorant Garamond, `font-sans` is Jost. Both load from Google Fonts in `frontend/index.html`. `h1`, `h2` and `h3` always use the display font. That rule is outside any CSS layer, so a `font-sans` class on them has no effect.

Shared classes in `index.css`:

- Spacing: `section-spacing` (large top margin between sections), `inner-spacing`.
- Text: `eyebrow`, `gold-rule`, `gold-rule-left`, `hero-chip`.
- Buttons: `btn-luxury` (outlined, main call to action), `btn-gold` (solid, form submit).
- Images: `card-media` (zoom and gold frame on hover), `frame-gold`, `fade-edges`.
- Forms: `field-luxury`, `field-luxury-error`.
- Other: `nav-link`, `nav-dropdown` (position and hover area), `nav-dropdown-panel` (the visible box), `nav-dropdown-item`, `service-tile`, `service-icon`.

Usual container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
Usual section heading: `text-4xl md:text-6xl font-light tracking-[...]`, with a `gold-rule` below.

## Animation

There are two systems and one special case. Use the first unless you need dragging or exit animations.

1. **CSS classes** in `index.css`: `animate-fade-in-up`, `-left`, `-right`, `animate-track-in` (hero titles), `animate-rule-grow`, `animate-kenburns` (hero images), `animate-float`.
   - The `animate-fade-in-*` classes fill `both`: with a `delay-*` class the element stays at the start state, hidden, until its delay ends. The hero texts use them on page load.
   - Scroll reveals go through `useReveal` in `reveal.js`, used by `LandingPage/About.jsx`. It returns a ref and `revealClassName(animationClass)`. While the reveal waits, the class is `scroll-animate` (opacity 0); once any part of the ref's element is on screen, it is the animation class. It sets `scroll-animate` only while the browser has `IntersectionObserver`, the page is in front, reduced motion is off and the element is still below the screen, and follows a change of either setting. `@media print` in `index.css` stops every animation and shows `scroll-animate` elements.
   - `animate-track-in` ends with `letter-spacing: 0.12em`, which overrides any `tracking-*` class on the same element.
2. **framer-motion**: only the carousels and the photo modal, in `Pictures.jsx` (two copies) and area `ExclusiveListings.jsx`. They use `AnimatePresence`, `MotionImage` (`components/Image/MotionImage.jsx`, framer-motion's wrapper around `Image`), slide variants, and drag to swipe. Import `motion` and `AnimatePresence` from `framerMotion.js`, never from `framer-motion` directly (see below). The unrendered Miami-Dade and Pinecrest `ExclusiveListings.jsx` still import `framer-motion` directly; they are scaffolding and load nowhere.
3. **Image strip**: `LandingPage/Slideshow.jsx`, with the `image-strip*` classes and the `stripLoop` keyframes in `index.css`.
   - The strip moves by exactly one group of slides and starts again. Copies of the group, hidden from screen readers, fill the rest. The component renders as many copies as the window width needs.
   - The loop time follows from the number of slides, so adding a slide does not change the speed. A change to the tile width or gap does; adjust `SECONDS_PER_SLIDE` with it.
   - Hover or touch slows the running animation through its playback rate.
   - With reduced motion the strip stands still, the copies are hidden, and the visitor scrolls it by hand or with the arrow keys.

With `prefers-reduced-motion` nothing moves by itself:

- The media query at the end of `index.css` stops the CSS animations, the image strip and smooth scrolling, and clears the transition delay that Tailwind's `delay-*` classes add.
- `useReveal` sets no hidden start state, so scroll reveals show at once.
- `framerMotion.js` stops framer-motion (`MotionGlobalConfig.skipAnimations`) as soon as it is first imported, before any component that uses it can animate, and follows a change of the setting. Photos still change, without sliding. It re-exports `motion` and `AnimatePresence`, so framer-motion loads only with the pages that use it.
- `reducedMotion.js` has no framer-motion. It owns the media query and the hook `usePrefersReducedMotion`.
- `components/HeroVideo/HeroVideo.jsx`, used by the Miami-Dade and Pinecrest heroes, props `src` (the video) and `poster` (a `.webp` frame of it). With reduced motion it shows only the poster, through `Image` as the page hero, and renders no `<video>`, so no video bytes are requested. It does the same when the browser has Save-Data on: `saveData.js` owns `usePrefersSaveData`, which reads `navigator.connection.saveData` (Chromium browsers only; elsewhere it reads as off) and follows its `change` event. The posters are the frames at 3 s (Miami-Dade) and 4 s (Pinecrest), the seconds the earlier still frame used.

All of these follow a change of the setting while the page is open.

## Images

- `components/Image/Image.jsx` renders every image on the site (#26). It is lazy by default. Props: `alt` (required; in development a missing one throws), `isPageHero` (the page's first visible image: eager, high priority; set on the home, custom homes, showcase and both detail page heroes and on `HeroVideo`'s poster when it replaces the video, and on the first card of the lists that open the all-exclusive-listings and Lee pages) and `movesIntoView` (eager, for the home page strip and a carousel photo after the first slide). Every other prop goes to the `<img>`. The caller's `className` fixes the box.
- `components/Image/MotionImage.jsx` is `motion.create(Image)`, for the carousels in both `Pictures.jsx` and `Lee/ExclusiveListings.jsx`. It imports framer-motion through `framerMotion.js`.
- `Properties/propertyPhotoAlt.js` owns the alt text of a property photo: the address and "photo N of M".
- The unrendered scaffolding (`WestCoast/`, the Miami-Dade and Pinecrest `ExclusiveListings.jsx`) and the commented-out card in `Pinecrest/Properties.jsx` still write `<img>` or `motion.img`.

## Maps

- Key: `import.meta.env.VITE_GOOGLE_MAPS_API_KEY`, from `frontend/.env` locally. It is public in the built bundle, so it must be restricted in Google Cloud (not verified).
- `googleMaps/googleMaps.js` is the only file that reads the key. It also owns the embed URL and the "open in Google Maps" link (`https://www.google.com/maps/search/?api=1&query=<address>`). `googleMaps/useGoogleMapsScript.js` owns the script loader (`useJsApiLoader`, `places` library, a fixed `libraries` array so it never reloads).
- `components/LocationMap/LocationMap.jsx` shows every map: the contact page (office) and both detail pages (through `PropertyDetail/Maps.jsx`). Props: `address`, `title` (names the place for the iframe's `title`, defaults to the address) and `frameClassName` (the frame's size, `aspect-video` by default, `h-80` on the contact page) and `showAddress` (default true; the contact page sets it false because its contact list already shows the office address, from one `officeAddress` constant in `ContactPage.jsx`). It always shows an "Open in Google Maps" link in a new tab, with the address as text before it unless `showAddress` is false, because a blocked map frame gives no reliable error. The address line follows the text alignment of its section. With a key it also shows the map, an iframe using the Google Maps Embed API, lazy-loaded; without a key it shows no frame at all.
- Address autocomplete is in both contact forms, `ContactForm.jsx` and the form in `ContactPage.jsx`. Each street field is a plain input that works and validates without Maps. `ContactForm/useAddressSuggestions.js` gives it React's `onFocus` and `onPointerDown` props and its ref; the first focus or pointer press marks it as used. Only then, and only with a key, `ContactForm/AddressAutocomplete.jsx` lazy-loads `ContactForm/PlacesAutocomplete.jsx` (a separate chunk with `@react-google-maps/api`), which loads the script and attaches the Places `Autocomplete` to the same input. `addressFieldsFromPlace` in `googleMaps/googleMaps.js` turns the picked place into `street`, `city`, `state` and `zip`. If the chunk or the script fails, the field stays plain.
- No page waits for the script. Only the address field ever requests it.

## Contact form

1. The visitor fills in `first_name`, `last_name`, `user_email`, `phone`, `street`, `city`, `state`, `zip` and `message`. All are required.
2. `validateForm()` checks them with `validator`, `libphonenumber-js` and `postcode-validator`.
3. `emailjs.send()` sends the data from the browser. There is no server code.
4. On success a thank-you message replaces the form, and the rest of the page stays. On `/contact` the message also takes the focus and scrolls into view. On failure an `alert` appears, and the form keeps what was typed.

- The EmailJS service id, template id and public key are **hard-coded** in `components/ContactForm/ContactForm.jsx` and `components/ContactPage/ContactPage.jsx`, in `handleSubmit`. They are not environment variables. Change both files together.
- The field names must match the EmailJS template. Do not rename them without changing the template.
- A test submission sends a real email. Do not submit the form unless the owner agrees.
