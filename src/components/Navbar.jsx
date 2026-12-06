// Navbar: same markup/classes as the old header in index.html.
// Ported from main.js: hamburger menu, active link, logout, auth buttons,
// scrolled shadow. Theme toggle comes from the useTheme hook.
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import useTheme from "../hooks/useTheme.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false); // adds shadow after scrolling
  const [spin, setSpin] = useState(false);         // theme button spin animation
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const loggedIn = user !== null;
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Navbar shadow once the page is scrolled more than 20px (old setupNavbarScroll).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Timer for the theme button's spin; cleared on unmount and on a quick re-click.
  const spinTimerRef = useRef(null);
  useEffect(() => () => clearTimeout(spinTimerRef.current), []);

  const handleToggle = () => {
    toggleTheme();
    setSpin(true);
    clearTimeout(spinTimerRef.current);
    spinTimerRef.current = setTimeout(() => setSpin(false), 400);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();       // clears state + "loggedInUser", alerts if someone was logged in
    navigate("/");  // back to home
  };

  // NavLink adds the class "active" automatically for the current route,
  // which is the class the old JS added. "end" on Home stops it matching every path.
  // /resource (detail page) should keep "Resources" highlighted, like the old data-page.
  const resourcesActive = ({ isActive }) =>
    isActive || pathname === "/resource" ? "active" : "";

  return (
    <header className={"navbar" + (scrolled ? " scrolled" : "")}>
      <div className="nav-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">PP</span>
          Placement Prep Portal
        </Link>

        <nav>
          {/* Clicking any link inside closes the mobile menu (same as the old main.js) */}
          <ul className={"nav-links" + (menuOpen ? " open" : "")} id="nav-links" onClick={() => setMenuOpen(false)}>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/resources" className={resourcesActive}>Resources</NavLink></li>
            <li><NavLink to="/jobs">Jobs</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            className={"theme-toggle" + (spin ? " spin" : "")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={handleToggle}
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          {/* Guests see Sign In / Sign Up; members see Dashboard / Logout */}
          {loggedIn ? (
            <>
              <Link to="/dashboard" className="nav-btn nav-btn-outline member-only">Dashboard</Link>
              <a href="#" className="nav-btn nav-btn-solid logout-btn member-only" onClick={handleLogout}>Logout</a>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn nav-btn-outline guest-only">Sign In</Link>
              <Link to="/signup" className="nav-btn nav-btn-solid guest-only">Sign Up</Link>
            </>
          )}

          <button
            className={"hamburger" + (menuOpen ? " open" : "")}
            id="hamburger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
