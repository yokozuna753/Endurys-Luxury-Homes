import { SHOWCASE_PATH } from "../../router/routes";

// Both the desktop and the mobile menu show this list.
export const NAV_MENUS = [
  {
    label: "PROPERTIES",
    links: [
      { label: "MIAMI-DADE COUNTY", to: "/properties/miami-dade" },
      { label: "PINECREST, FL", to: "/properties/pinecrest" },
      // Unfinished draft, waits for issue #22:
      // { label: "WEST COAST", to: "/properties/westcoast" },
    ],
  },
  {
    label: "SERVICES",
    links: [{ label: "CUSTOM HOMES", to: "/services/custom-homes" }],
  },
  {
    label: "OUR WORK",
    links: [{ label: "SHOWCASE & CUSTOM HOMES", to: SHOWCASE_PATH }],
  },
];
