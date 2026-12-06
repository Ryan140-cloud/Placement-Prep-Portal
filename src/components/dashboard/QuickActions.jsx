// Quick action buttons. Home links use "#hash" paths; HomePage scrolls
// to that section. Logout works like the navbar's.
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function QuickActions() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();      // clears the session (+ the "logged out" alert)
    navigate("/");
  };

  return (
    <div className="dash-panel">
      <h3>Quick Actions</h3>
      <div className="quick-actions">
        <Link to="/#mock-tests" className="btn btn-primary btn-block">Take a Mock Test</Link>
        <Link to="/resources" className="btn btn-outline btn-block">Browse Resources</Link>
        <Link to="/#companies" className="btn btn-outline btn-block">Prepare for Companies</Link>
        <a href="#" className="btn btn-outline btn-block logout-btn" onClick={handleLogout}>Logout</a>
      </div>
    </div>
  );
}
