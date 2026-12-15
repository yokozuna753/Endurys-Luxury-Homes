# Playbook: screens and text

For any change to how a page looks, what it says, or which pages exist.

Read "Styling" and "Animation" in `../architecture.md` first. They list the tokens, shared classes and fonts. The rules for links, tap targets, images, motion and text are in `../patterns.md`.
Paths are relative to `frontend/src/`.

## The current look

Keep it, unless the issue asks for something else.

- Dark: black sections, white headings, grey body text.
- One accent colour: gold. No second accent.
- Large, light serif headings with wide letter spacing, often in capitals.
- Small sans-serif labels and buttons with very wide letter spacing.
- Full-height heroes: photo or video, dark gradient on top, centred title, thin gold line.
- Square corners on buttons, cards and fields. Rounded shapes are only for round icon buttons and small counters.
- Large gaps between sections (`section-spacing`).
- Slow, soft motion: fades, a slow hero zoom, a small image zoom on hover.

`components/Properties/WestCoast/` and the area carousel in `Pinecrest/ExclusiveListings.jsx` still have an older look. Do not copy from them.

## Change how something looks

1. List the affected pages. Include every page that uses a shared class or component you change (`../sync-map.md`).
2. Take the "before" screenshots (below), before you edit anything.
3. Reuse the shared classes (`btn-luxury`, `btn-gold`, `card-media`, `gold-rule`, `eyebrow`, `field-luxury`) before writing new ones.
4. Use token classes in new code: `text-gold`, `bg-surface`, `border-gold`. Add no new colour values.
5. Write the phone layout first, then `sm:`, `md:` and `lg:`.
6. If the component has copies, change every copy that visitors can see (`../architecture.md`, "Duplicated components").
7. Do not add a font, an accent colour or an animation library without the owner's approval.
8. Compare with the "after" screenshots, then check by hand (below).
9. Finishing steps in `README.md`.

## Change text

1. Changing wording is a content change. Do not reword claims, numbers or legal text without the owner. The exact words come from the owner, on the issue.
2. Search for the old text. Company facts are written in several files (`../sync-map.md`, "Company facts").
3. A spelling or grammar fix that does not change the meaning needs no approval. Say it in the commit.
4. Never fill a gap with invented text. Leave the part out, or leave it as it is, and file an issue labelled `needs-owner`.
5. Check the longest version of the text at 320 px. Long hero titles with wide letter spacing are the most likely to be clipped.

## Add a page

1. The issue says what the page is for and gives its text, approved by the owner.
2. Create `components/<PageName>/<PageName>.jsx`. Use `ShowcaseCustomHomes/ShowcaseCustomHomes.jsx` as the model.
3. In `router/index.jsx`, add `{ path, lazy: lazyPage(() => import("../components/<PageName>/<PageName>")) }` next to the other pages. Do not import the page at the top of the file: that puts it back into the entry chunk.
4. Add the link to the navbar. Inside Properties, Services or Our Work, add it once, to `components/NavBar/navMenus.js`. As a top-level link, add it to **both** menus in `components/NavBar/NavBar.jsx`, and in the mobile menu keep `onClick={() => setIsMenuOpen(false)}`.
5. Use one `<h1>`, and render `<Footer />` at the end of the page.
6. Add the route to the table in `../architecture.md`.
7. Open the URL directly, not only through the menu. Whether the host serves `index.html` for deep links is set outside this repository, so check it again on the live site after the publish.
8. Finishing steps in `README.md`.

## Before and after screenshots

Every affected page, at **390, 320, 1024 and 1440 px** wide, before and after, compared side by side. This repository has no screenshot tool; use the browser tool your session has, and do not add a package for it.

Start the site in one of these ways, from `frontend/`, in the background, and stop it when done:

```sh
npm run dev                          # port 5173, live reload
npm run build && npm run preview     # port 4173, same output as production
```

Use the production build for the final check.

Things that spoil screenshots:

- Without a Maps key, map places show only the address and the "Open in Google Maps" link, and the address field has no suggestions. With a key that is not valid, the map frame shows an error. Neither is a regression.
- Hero titles fade in. Wait about 2 seconds after load.
- The home page About section is invisible until it scrolls into view. Scroll through the page before a full-page screenshot.
- Photos below the first screen may load only when they come near the screen. Scroll through the page and wait for them to finish.

Look for clipped or overlapping text, not only for a scrollbar: `router/Layout.jsx` hides sideways overflow.

Do not commit screenshots. Hand them to the orchestrator, who keeps them with the batch's final check.

## Check by hand

- The mobile menu opens, and its submenus open and close. The desktop dropdowns open by mouse and by keyboard, and stay open while the mouse moves slowly to each link.
- Every link you touched opens the right page. A wrong one opens the "Page not found" page.
- The Tab key reaches every link, button and field, and the focus is visible.
- Hover states work at 1024 and 1440 px, and nothing depends on hover alone.
- With reduced motion turned on in the system or browser, everything is still visible.
- The browser console shows no new error.
