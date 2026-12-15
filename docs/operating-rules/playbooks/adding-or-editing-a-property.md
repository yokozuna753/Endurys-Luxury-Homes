# Playbook: add, edit, sell or remove a property

Paths are relative to `frontend/src/` unless they start with `frontend/`.
Data files: `components/Properties/PropertiesArray/properties.js` and `exclusiveListings.js`.

## Before you start

Get these from the owner, on the issue. Do not guess any of them, and do not copy any from another property:

- Full address, area, price and status.
- Beds, baths and living area.
- Description text and an optional heading.
- The photos, and which one is the main photo.
- Whether it is an exclusive listing or a regular (past or other) property.

Check that LFS works: `git lfs version` prints a version, and existing `.webp` files are real images, not small text files. If they are text files, run `git lfs pull`.

## Regular or exclusive

| | Regular | Exclusive |
|---|---|---|
| File and object | `properties.js`, `propertiesObj` | `exclusiveListings.js`, `exclusiveProperties` |
| Statuses in use | `SOLD`, `RENTED` | `EXCLUSIVE` |
| Area keys today | `miami-dade`, `pinecrest` | `lee`, `miami-dade`, `pinecrest`, `westcoast` |
| Appears automatically on | `/services/custom-homes`, `/our-work/showcase-custom-homes` | `/properties/exclusive-listings/all`, `/our-work/showcase-custom-homes`, and `/properties/lee` if the area is `lee` |
| Detail URL | `/properties/<area>/<area>/<id>` | Same |

Put a property in one file only.

## Add a property

### 1. Create the image folder

- Path: `assets/<Area>/<address>-images/`.
- `<Area>` is an existing folder: `Lee`, `Miami-Dade` or `Pinecrest`.
- `<address>` is normally the street number: `9669-images`, `10801-images`.
- Name files in lower-case kebab-case by what they show: `main.webp`, `back-pool.webp`, `living-room.webp`.

### 2. Prepare the images

- Use `.webp` only.
- One cap for every property photo: 1920 px on the long side (`../patterns.md`, "Images and video", says why).
- Use landscape photos. Cards and heroes crop with `object-cover`.
- Compress before the first `git add`. A large original that was committed stays in LFS storage.
- Keep originals outside the repo.
- Check the colour profile first with `magick identify -verbose <original>`. If it is not sRGB, convert it to sRGB before exporting, because `-strip` drops the profile.
- Check each photo for people, number plates, documents and alarm panels (`../security.md`, rule 12), and ask the owner before using one that shows any.

Export every photo with this command. The `>` never enlarges a smaller photo:

```sh
magick <original> -resize "1920x1920>" -strip -quality 90 -define webp:method=6 -define webp:use-sharp-yuv=1 main.webp
```

Compare the result with the original at display size before you add it.

### 3. Write the folder's `index.js`

Import every file and export it with the street number at the end of the name. This keeps names unique, because the data files import from many folders.

```js
import main12345 from "./main.webp";
import backPool12345 from "./back-pool.webp";
import kitchen12345 from "./kitchen.webp";

export {
  main12345,
  backPool12345,
  kitchen12345,
};
```

Export only images you will use. Every image imported here goes into the build, even if no page shows it.

### 4. Add the data entry

Import the images at the top of the data file, then add an object to the area's array:

```js
{
  id: 999,
  address: "12345 SW 1 ST, Miami, FL 33100",
  location: "miami-dade",
  status: "SOLD",
  images: [main12345, backPool12345, kitchen12345],
  heading: "Short Heading",
  description: `One paragraph supplied by the owner.`,
  sellPrice: "$1,000,000",
  beds: 4,
  baths: 5,
  livingArea: "4,000",
},
```

These are dummy values. Every field:

| Field | Type | Meaning and rules |
|---|---|---|
| `id` | number | Part of the URL. Must be unique across **both** files. In use: 1, 2, 3, 4, 5, 6, 11, 15. Next free: 16. Never reuse or change an id |
| `address` | string | Required. Text before the first comma is the title on cards and the hero. The whole string is the Google Maps search, so include city, state and ZIP |
| `location` | string | Must equal the area key the entry sits under. It builds the link and shows as the area name |
| `status` | string | Required, upper case. Shown on the hero, the detail page and showcase cards. A missing value crashes the showcase page |
| `images` | array | At least one. The first is the hero and the card photo. The rest appear in this order in the carousel |
| `heading` | string | Gold heading on the detail page. With `""` the page shows the full `address` instead |
| `description` | string | One paragraph. Line breaks are not kept |
| `sellPrice` | string | Formatted with `$` and commas. Rentals use a form like `"$35,000/mo"` |
| `beds`, `baths` | number | Displayed as is |
| `livingArea` | string | Square feet with a comma and no unit: `"7,957"`. List pages add "Sq.Ft." |

### 5. Add it to the hard-coded pages

The target is that every page reads the data (`../patterns.md`, "Property data drives every page"). Until the issue for that is done, these pages are changed by hand. Copying a card here is the one accepted exception.

- **Miami-Dade or Pinecrest area page:** the cards are typed by hand. Copy an existing card in `components/Properties/MiamidadeCounty/Properties.jsx` or `Pinecrest/Properties.jsx`. Change the image import, the two link ids, the address and the `alt` text. Exclusive listings are currently left off both pages, so ask before adding one.
- **Home page:** only if the owner wants it featured. Edit `components/LandingPage/Projects.jsx`: image, two links, title, bed/bath text and `alt`.
- **Lee:** exclusive listings appear by themselves.

### 6. Know the limits

- **Amenities are the same for every property.** `PropertyDetail/Amenities.jsx` shows a fixed list that does not describe the new property. Say so in your report. Fixing it is its own issue on the checklist, #7.
- **A regular property in Lee** needs code: `propertiesObj` has no `lee` key, both `ShowcaseProperties.jsx` files list areas by name, `CustomHomes/ShowcaseProperties.jsx` links every other area to Pinecrest, and `Lee/Properties.jsx` reads only exclusives.
- **West Coast** has no active route. Its detail links show the "Page not found" page. Do not add a property there until the owner asks for that area to be enabled.
- **A new area** needs a route, a data key, the `validAreas` list in `PropertyDetail.jsx`, a navbar link in `components/NavBar/navMenus.js`, and the showcase components.

## Edit a property

1. Find it by `id` in the data file.
2. Change only the fields the owner gave you. Keep the `id`.
3. Search the repo for the address and for `/<id>` links. `LandingPage/Projects.jsx` and the area `Properties.jsx` files repeat the address, beds, baths or image.
4. If the description repeats a number such as beds or size, change it there too.

To reorder photos, reorder the `images` array. To replace a photo, add a new file with a new name and ask the owner before deleting the old one.

## Mark as sold

**Regular property:** set `status: "SOLD"`. Ask whether the price should stay.

**Exclusive listing in Miami-Dade or Pinecrest:**

1. Move the whole object, and its image import, from `exclusiveListings.js` to the same area in `properties.js`.
2. Keep the `id`, so the detail URL still works.
3. Set `status: "SOLD"`.
4. Add an area page card if the owner wants one.

Do not only change the status inside `exclusiveListings.js`. The exclusive listings page always prints an "EXCLUSIVE" label.

**Exclusive listing in Lee:** read "Know the limits" first. Moving it needs code changes. Ask the owner what they want shown.

## Remove a property

1. The owner's decision is written on the issue.
2. Delete the object and its image import from the data file.
3. Delete any hard-coded card on the area page and the home page.
4. Check that none of its images are used elsewhere before touching them. Heroes and the home page import property images directly.
5. Leave the image folder in place unless the owner approves deleting it.
6. The old URL now shows the "Page not found" page.

## Verify

1. Confirm LFS handles each new image. This must print `filter: lfs`:
   ```sh
   git check-attr filter -- frontend/src/assets/<Area>/<address>-images/main.webp
   ```
2. After `git add`, `git lfs status` lists the new images as LFS objects.
3. `npm run build` exits 0. A wrong file name or export fails here.
4. `npm run lint` exits 0 with no warnings.
5. Open these pages at 390, 320, 1024 and 1440 px:
   - The detail URL. It must not show the "Page not found" page. Check title, price, stats, text, every photo, the modal and the map pin.
   - `/our-work/showcase-custom-homes`
   - `/services/custom-homes` for a regular property, or `/properties/exclusive-listings/all` for an exclusive one.
   - The area page, and the home page if you changed it.
6. Click a card on each list page and confirm it opens the right property.
7. Compare every number with what the owner sent.
8. Update the ids in this file, and the property counts in `HANDOFF.md`.
9. Finishing steps in `README.md`.
