// Entry point: loads the global CSS, applies the saved theme, mounts <App/>.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { migrateSingleUserStorage } from "./utils/userStorage.js";
import { applySavedTheme } from "./hooks/useTheme.js";

// Same CSS files as the old site, imported globally so the design is identical.
import "./styles/style.css";
import "./styles/forms.css";
import "./styles/responsive.css";
import "./styles/resource-detail.css";

// Set the theme BEFORE the first render so there is no flash of the wrong theme
// (the old theme.js did the same thing).
applySavedTheme();

// Move very old single-user data into per-user keys (runs once, guarded inside).
migrateSingleUserStorage();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
