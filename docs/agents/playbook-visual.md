# Playbook: visual changes

Read the "Styling" and "Animation" sections of `architecture.md` first. They list the tokens, shared classes and fonts.
Paths are relative to `frontend/src/`.

## The current look

- Dark: black sections, white headings, grey body text.
- One accent colour: gold. No second accent.
- Large, light serif headings with wide letter spacing, often in capitals.
- Small sans-serif labels and buttons with very wide letter spacing.
- Full-height heroes: photo or video, dark gradient on top, centred title, thin gold line.
- Square corners on buttons, cards and fields. Rounded shapes are only for round icon buttons and small counters.
- Large gaps between sections (`section-spacing`).
- Slow, soft motion: fades, a slow hero zoom, a small image zoom on hover.

`components/Properties/WestCoast/` and the area carousel in `Pinecrest/ExclusiveListings.jsx` still have an older look. Do not copy from them.

## Rules

**Consistency**

- Reuse the shared classes (`btn-luxury`, `btn-gold`, `card-media`, `gold-rule`, `eyebrow`, `field-luxury`) before writing new ones.
- In new code use token classes: `text-gold`, `bg-surface`, `border-gold`. Do not add new hex values.
- Do not add a font, accent colour or animation library without the owner's approval.
- A change to a shared class in `index.css` affects many pages. Search for the class and check every page that uses it.
- Some components have copies. Check the duplicates table in `architecture.md` and change every copy that is visible on the site.

**Mobile first**

- Write base classes for phones, then add `sm:`, `md:` and `lg:`.
- `md` starts at 790 px here, not 768. The navbar switches between mobile and desktop at that width.
- No sideways scroll and nothing cut off. `Layout.jsx` hides horizontal overflow, so look for clipped text, not only for a scrollbar.
- Long hero titles with wide letter spacing are the most likely to be clipped at 320 px.
- Buttons and links must be at least 44 px tall and wide on touch screens.
- Anything revealed by hover must also be reachable by touch and keyboard.

**Images**

- Add `loading="lazy"` to images below the first screen. Do not lazy-load the hero.
- Set `width` and `height`, or give the container a fixed height or aspect ratio, so the page does not jump.
- Write `alt` text that says what the photo shows. Use `alt=""` only for decoration. An image that is the only content of a link needs real `alt` text.
- Follow the size rules in `playbook-property.md`.

**Motion**

- Prefer the existing CSS animation classes. They already respect `prefers-reduced-motion`.
- New JavaScript animation must check `prefers-reduced-motion` itself.

**Text**

- Changing wording is a content change. Do not reword claims, numbers or legal text without the owner.

## Verify with before and after screenshots

1. List the affected pages. Include every page that uses a shared class or component you change.
2. Before editing, take screenshots of those pages at 390, 320, 1024 and 1440 px wide.
3. Make the change.
4. Take the same screenshots again and compare them.

Start the site in one of these ways, in the background, and stop it when done:

```sh
npm run dev                          # port 5173, live reload
npm run build && npm run preview     # port 4173, same output as production
```

Use the production build for the final check.

Things that spoil screenshots:

- The site needs network access for the Google Maps script. Without it the page stays on "Loading...".
- Without a valid Maps key, map areas show an error or stay empty. That is not a regression.
- Hero titles fade in. Wait about 2 seconds after load.
- The home page About section is invisible until it scrolls into view. Scroll through the page before a full-page screenshot.
- The home page loads about 50 MB of images. Wait for them to finish.

Also check by hand:

- The mobile menu opens, and its submenus open and close.
- Keyboard focus is visible on links, buttons and fields.
- Hover states work at 1024 and 1440 px.

Do not commit screenshots. Give them to the orchestrator for the pull request.
