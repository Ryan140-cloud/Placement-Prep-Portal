// Footer: same markup/classes as the old footer in index.html, with <Link>s.
// The Account column switches between guest and member links like the navbar.
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Footer() {
  const { user, logout } = useAuth();
  const loggedIn = user !== null;
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/");
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <span className="logo-mark">PP</span>
              Placement Prep Portal
            </Link>
            <p>A single platform to prepare for campus placements — aptitude, coding, DSA and interviews, all in one place.</p>
            <div className="social-row">
              <a href="https://github.com/Ryan140-cloud/Placement-Prep-Portal" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/jobs">Jobs</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              {loggedIn ? (
                <>
                  <li className="member-only"><Link to="/dashboard">Dashboard</Link></li>
                  <li className="member-only"><a href="#" className="logout-btn" onClick={handleLogout}>Logout</a></li>
                </>
              ) : (
                <>
                  <li className="guest-only"><Link to="/signup">Sign Up</Link></li>
                  <li className="guest-only"><Link to="/login">Sign In</Link></li>
                </>
              )}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>support@placementprep.edu</li>
              <li>+91 98765 43210</li>
              <li>Chitkara University, Punjab</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Placement Prep Portal</p>
          <div className="legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
