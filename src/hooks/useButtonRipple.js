// Button ripple, ported from part 14 of main.js.
// The old code gave EVERY ".btn" a ripple. Instead of wrapping every button
// on every page, we listen for clicks once (event delegation) and find the
// .btn that was clicked with closest(). The ripple <span> is purely visual,
// lives 600ms and is not part of React's state, so creating it directly is fine.
// Used once, in Layout, so it covers all pages.
import { useEffect } from "react";

export default function useButtonRipple() {
  useEffect(() => {
    const timers = new Set(); // pending "remove ripple" timers, cleared on cleanup

    function onClick(event) {
      const btn = event.target.closest && event.target.closest(".btn");
      if (!btn) return;

      // Remove a previous ripple still playing on this button.
      for (const child of Array.from(btn.children)) {
        if (child.classList.contains("ripple")) child.remove();
      }

      const circle = document.createElement("span");
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      const radius = diameter / 2;
      const rect = btn.getBoundingClientRect();

      circle.style.width = circle.style.height = diameter + "px";
      circle.style.left = event.clientX - rect.left - radius + "px";
      circle.style.top = event.clientY - rect.top - radius + "px";
      circle.classList.add("ripple");

      btn.appendChild(circle);
      const timer = setTimeout(() => {
        circle.remove();
        timers.delete(timer);
      }, 600);
      timers.add(timer);
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
    };
  }, []);
}
