import { createBrowserRouter } from "react-router-dom";
import Layout, { LoadingLayout } from "./Layout";
import PageError from "./PageError";
import {
  ALL_EXCLUSIVE_LISTINGS_PATH,
  CONTACT_PATH,
  HOME_PATH,
  SHOWCASE_PATH,
} from "./routes";

// Each page is its own chunk, fetched when its route is first opened.
function lazyPage(importPage) {
  return async () => {
    const pageModule = await importPage();
    return { Component: pageModule.default };
  };
}

const loadPropertyDetail = () =>
  import("../components/Properties/PropertyDetail/PropertyDetail");

export const router = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: LoadingLayout,
    children: [
      {
        // Inside the layout, so the navbar stays when a page fails to load or draw.
        ErrorBoundary: PageError,
        children: [
          {
            path: HOME_PATH,
            lazy: lazyPage(() => import("../components/LandingPage/HomePage")),
          },
          {
            path: ALL_EXCLUSIVE_LISTINGS_PATH,
            lazy: lazyPage(
              () =>
                import(
                  "../components/Properties/ExclusiveProperties/ExclusiveListingsAll/ExclusiveListingsAll"
                ),
            ),
          },

          {
            path: "/properties/:county/exclusive-listings/:id",
            lazy: lazyPage(
              () =>
                import(
                  "../components/Properties/ExclusiveProperties/ExclusiveProperty/ExclusiveProperty"
                ),
            ),
          },
          {
            path: "/properties/miami-dade",
            lazy: lazyPage(
              () => import("../components/Properties/MiamidadeCounty/MiamiDade"),
            ),
          },
          {
            path: "/properties/pinecrest",
            lazy: lazyPage(
              () => import("../components/Properties/Pinecrest/Pinecrest"),
            ),
          },
          {
            path: "/properties/lee",
            lazy: lazyPage(() => import("../components/Properties/Lee/Lee")),
          },
          // {
          //   path: "/properties/westcoast", //! COMMENT BACK IN ONCE READY TO WORK ON
          //   element: <WestCoast />,
          // },
          {
            path: "/properties/miami-dade/:area/:id",
            lazy: lazyPage(loadPropertyDetail),
          },
          {
            path: "/properties/pinecrest/:area/:id",
            lazy: lazyPage(loadPropertyDetail),
          },
          {
            path: "/properties/lee/:area/:id",
            lazy: lazyPage(loadPropertyDetail),
          },
          // {
          //   path: "/properties/westcoast/:area/:id",
          //   element: <PropertyDetail />,
          // },
          {
            path: "/services/custom-homes",
            lazy: lazyPage(() => import("../components/CustomHomes/CustomHomes")),
          },
          {
            path: SHOWCASE_PATH,
            lazy: lazyPage(
              () => import("../components/ShowcaseCustomHomes/ShowcaseCustomHomes"),
            ),
          },
          {
            path: CONTACT_PATH,
            lazy: lazyPage(() => import("../components/ContactPage/ContactPage")),
          },
          {
            path: "*",
            lazy: lazyPage(() => import("../components/NotFound/NotFound")),
          },
        ],
      },
    ],
  },
]);

// react-router saves the scroll position of every fully loaded page under one
// shared key, so a newly opened page would start where the last one was left.
// Navigating to the same address gives this page a key of its own.
const [pageLoad] = performance.getEntriesByType("navigation");
const isNewVisit = pageLoad?.type === "navigate";
if (isNewVisit) {
  router.navigate(router.state.location, { replace: true });
}
