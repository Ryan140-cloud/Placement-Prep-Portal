// Guards a route: no logged-in user -> go to /login.
// "replace" swaps the history entry so Back doesn't return to the blocked page.
// (The old dashboard guard redirected silently, so there is no alert here.)
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
