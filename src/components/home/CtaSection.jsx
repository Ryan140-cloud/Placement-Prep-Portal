// Bottom call-to-action. Guests are asked to sign up; members get a
// "Go to Dashboard" button (replaces the old guest-only / member-only toggling).
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function CtaSection() {
  const { user } = useAuth();
  return (
    <section className="cta">
      <div className="cta-inner">
        {user ? (
          <>
            <h2 className="member-only">Keep the momentum going.</h2>
            <p className="member-only">Jump back into your dashboard or pick up where you left off in Resources.</p>
          </>
        ) : (
          <>
            <h2 className="guest-only">Your placement prep starts with one account.</h2>
            <p className="guest-only">Sign up free and get access to every resource on the portal.</p>
          </>
        )}
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          {user
            ? <Link to="/dashboard" className="btn btn-accent member-only">Go to Dashboard</Link>
            : <Link to="/signup" className="btn btn-accent guest-only">Create Your Account</Link>}
          <Link to="/resources" className="btn btn-outline">Explore Resources</Link>
        </div>
      </div>
    </section>
  );
}
