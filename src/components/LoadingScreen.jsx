// Ported from the loader in main.js: full-screen overlay shown on first load,
// then faded out (CSS class "hidden" does the fade, see style.css).
import { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Old code waited for window "load" then 400ms. If the page has already
    // loaded by the time React mounts, hide after the same 400ms.
    let timer;
    const hideSoon = () => { timer = setTimeout(() => setHidden(true), 400); };
    if (document.readyState === "complete") {
      hideSoon();
    } else {
      window.addEventListener("load", hideSoon);
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", hideSoon);
    };
  }, []);

  // Stays mounted (just hidden) so the CSS fade-out transition can play.
  return (
    <div id="loading-screen" className={hidden ? "hidden" : ""}>
      <div className="spinner"></div>
      <p>Loading Placement Prep Portal...</p>
    </div>
  );
}
