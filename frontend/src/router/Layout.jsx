import NavBar from "../components/NavBar/NavBar";
import { Outlet, ScrollRestoration } from "react-router-dom";
import PageLoading from "./PageLoading";
import "../index.css"

function PageFrame({ children }) {
  return (
    <>
      <NavBar />
      <main className="pt-16 overflow-x-hidden">{children}</main>
    </>
  );
}

export default function Layout() {
  return (
    <PageFrame>
      <Outlet />
      <ScrollRestoration />
    </PageFrame>
  );
}

// Shown while the first page of a visit loads. It has no ScrollRestoration: mounted here,
// a reload would restore its old position on the short loading screen and lose it.
export function LoadingLayout() {
  return (
    <PageFrame>
      <PageLoading />
    </PageFrame>
  );
}
