# Playbook: remove a page, a component or scaffolding

Paths are relative to `frontend/src/` unless they start with `frontend/`. To remove a property, use `adding-or-editing-a-property.md`, "Remove a property".

## Before you start

1. **There is an issue that decides "remove".** For a page, a property, an image or unfinished scaffolding, the decision is the owner's, written on the issue. "Nothing uses it" is not a decision, because much unused code here was prepared for later (`../patterns.md`, "Unfinished scaffolding").
2. Write on the issue what goes, what stays, and where visitors of a removed page should arrive.

## Find everything that uses it

3. Search for its name, route and text: `grep -rn "<name>" frontend/src frontend/index.html`. `../sync-map.md` lists the usual places.
4. For an image or video, search for its file name and for the export name in the folder's `index.js`. Heroes, the area pages and the home page import some property images directly.
5. For a component, check whether another copy of it stays. Several files here have the same name in different folders, such as `TopMedia.jsx`.

## Remove it

6. Take out the links first: the navbar (`components/NavBar/navMenus.js`, and both menus in `components/NavBar/NavBar.jsx`), the home page, and any button that goes there.
7. Take out the route in `router/index.jsx`. An unknown URL shows the "Page not found" page, so an old bookmark or search result lands there. If the page has visitors, redirect its path to the nearest page with `<Navigate to="..." replace />`.
8. Delete the files, and the imports and classes that only they used. Do not comment code out; git keeps it.
9. Leave image folders in place unless the owner approved deleting them.
10. If a package has no imports left, remove it as `dependencies.md` says, in its own commit.

## Check

11. Repeat the searches of steps 3 and 4. They find nothing unexpected.
12. Open the old URL and confirm that it lands where the issue says.
13. Click every menu entry, on a phone width and a desktop width.
14. Remove the item from `../architecture.md`, `../patterns.md` and `../sync-map.md`.
15. Finishing steps in `README.md`.
