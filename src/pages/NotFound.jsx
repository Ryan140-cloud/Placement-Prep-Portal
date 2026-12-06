// Shown for any URL that matches no route. Uses the site's existing
// section / section-head / btn classes so it matches the other pages.
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Page Not Found | Placement Prep Portal");
  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Error 404</p>
            <h2>Page not found</h2>
            <p>The page you were looking for doesn't exist or has moved.</p>
          </div>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link to="/" className="btn btn-primary">Go back home</Link>
            <Link to="/resources" className="btn btn-outline">Browse Resources</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
