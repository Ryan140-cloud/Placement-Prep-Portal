// Shared login state. Any component can call useAuth() to know who is logged in.
// "user" is the session object saved in localStorage "loggedInUser" (no password).
// Every change updates BOTH React state (so the UI re-renders instantly)
// and localStorage (so it survives a refresh).
import { createContext, useContext, useState, useEffect } from "react";
import { readSession } from "../utils/authStorage.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Start from whatever is saved, so a refresh keeps you logged in.
  const [user, setUser] = useState(readSession);

  // Save a new session (used after sign in).
  function login(session) {
    localStorage.setItem("loggedInUser", JSON.stringify(session));
    setUser(session);
  }

  // Replace the session with an updated one (dashboard profile edits, later).
  function updateUser(session) {
    localStorage.setItem("loggedInUser", JSON.stringify(session));
    setUser(session);
  }

  // Clear the session. Alert only if someone was really logged in.
  // (Called from click handlers only, so the alert never runs twice.)
  function logout() {
    const wasLoggedIn = user !== null;
    localStorage.removeItem("loggedInUser");
    setUser(null);
    if (wasLoggedIn) alert("You have been logged out successfully.");
  }

  // "storage" fires when ANOTHER tab changes localStorage,
  // so logging out in one tab logs out the others too.
  useEffect(() => {
    const onStorage = () => setUser(readSession());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
