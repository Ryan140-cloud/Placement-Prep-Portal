// "Welcome back, Asha!" header + two shortcut buttons (was renderWelcome).
import { Link } from "react-router-dom";

export default function WelcomeHeader({ account }) {
  // Template literals + split()[0] = first name only.
  const firstName = (account.fullName || "").split(" ")[0];
  return (
    <div className="dashboard-header">
      <div>
        <h2 id="welcome-name">{firstName ? `Welcome back, ${firstName}!` : "Welcome back!"}</h2>
        <p id="welcome-sub">{`${account.course} · Class of ${account.gradYear} · ${account.college}`}</p>
      </div>
      <div className="hero-actions">
        <Link to="/#mock-tests" className="btn btn-primary btn-sm">Take a Mock Test</Link>
        <Link to="/resources" className="btn btn-outline btn-sm">Browse Resources</Link>
      </div>
    </div>
  );
}
