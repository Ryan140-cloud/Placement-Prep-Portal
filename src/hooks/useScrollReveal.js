// Scroll reveal, ported from part 11 of main.js.
// Returns a ref for the element and whether it has come into view.
// The element gets "reveal" (hidden) and then "in-view" (fades up) — the
// same classes as before, the CSS transition lives in style.css.
import { useRef, useState, useEffect } from "react";

export default function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);       // reveal once...
          observer.disconnect(); // ...then stop watching
        }
      },
      { threshold }
    );
    observer.observe(el);

    // Cleanup: stop observing when the component unmounts (e.g. leaving Home).
    return () => observer.disconnect();
  }, [inView, threshold]);

  return { ref, revealClass: inView ? "reveal in-view" : "reveal" };
}
