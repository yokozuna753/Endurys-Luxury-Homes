import { createBrowserRouter } from "react-router-dom";
import ContactPage from "../components/ContactPage/ContactPage";
import CustomHomes from "../components/CustomHomes/CustomHomes";
import HomePage from "../components/LandingPage/HomePage";
import NotFound from "../components/NotFound/NotFound";

import ExclusiveListingsAll from "../components/Properties/ExclusiveProperties/ExclusiveListingsAll/ExclusiveListingsAll";
import ExclusiveProperty from "../components/Properties/ExclusiveProperties/ExclusiveProperty/ExclusiveProperty";
import Lee from "../components/Properties/Lee/Lee";
import MiamiDade from "../components/Properties/MiamidadeCounty/MiamiDade";
import Pinecrest from "../components/Properties/Pinecrest/Pinecrest";
import PropertyDetail from "../components/Properties/PropertyDetail/PropertyDetail";
import ShowcaseCustomHomes from "../components/ShowcaseCustomHomes/ShowcaseCustomHomes";
import { giveHistoryEntryItsOwnKey } from "./historyEntryKey";
import Layout from "./Layout";
import {
  ALL_EXCLUSIVE_LISTINGS_PATH,
  CONTACT_PATH,
  HOME_PATH,
  SHOWCASE_PATH,
} from "./routes";

// The router reads the key when it is created.
giveHistoryEntryItsOwnKey();

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: HOME_PATH,
        element: <HomePage />,
      },
      {
        path: ALL_EXCLUSIVE_LISTINGS_PATH,
        element: <ExclusiveListingsAll />,
      },

      {
        path: "/properties/:county/exclusive-listings/:id",
        element: <ExclusiveProperty />,
      },
      {
        path: "/properties/miami-dade",
        element: <MiamiDade />,
      },
      {
        path: "/properties/pinecrest",
        element: <Pinecrest />,
      },
      {
        path: "/properties/lee",
        element: <Lee />,
      },
      // {
      //   path: "/properties/westcoast", //! COMMENT BACK IN ONCE READY TO WORK ON
      //   element: <WestCoast />,
      // },
      {
        path: "/properties/miami-dade/:area/:id",
        element: <PropertyDetail />,
      },
      {
        path: "/properties/pinecrest/:area/:id",
        element: <PropertyDetail />,
      },
      {
        path: "/properties/lee/:area/:id",
        element: <PropertyDetail />,
      },
      // {
      //   path: "/properties/westcoast/:area/:id",
      //   element: <PropertyDetail />,
      // },
      {
        path: "/services/custom-homes",
        element: <CustomHomes />,
      },
      {
        path: SHOWCASE_PATH,
        element: <ShowcaseCustomHomes />,
      },
      {
        path: CONTACT_PATH,
        element: <ContactPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
