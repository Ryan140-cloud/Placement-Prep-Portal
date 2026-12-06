// Shared shell: every route renders inside this, so the loader, navbar and
// footer are written once. <Outlet/> is where the current page appears.
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import LoadingScreen from "./LoadingScreen.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import useButtonRipple from "../hooks/useButtonRipple.js";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Ripple effect on every .btn on every page (old main.js part 14).
  useButtonRipple();

  // A normal page load starts at the top; client-side navigation doesn't,
  // so scroll up whenever the route changes. Links with a #hash (e.g.
  // "/#mock-tests") are skipped: the page itself scrolls to that section.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <LoadingScreen />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
