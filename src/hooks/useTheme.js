// Ported from legacy/js/theme.js.
// Theme = the class "dark-mode" on <body>; saved in localStorage key "theme"
// ("dark" or "light"). CSS variables in style.css do the actual recolouring.
import { useState, useEffect } from "react";

// Called once from main.jsx before first render (avoids a wrong-theme flash).
export function applySavedTheme() {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
}

export default function useTheme() {
  // Start from whatever is saved.
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");

  // Whenever isDark changes: update <body> class and save it.
  // (document.body is outside React's tree, so touching it here is necessary.)
  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((d) => !d);
  return { isDark, toggleTheme };
}
