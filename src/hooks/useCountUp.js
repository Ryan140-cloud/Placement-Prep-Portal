// Stat counter, ported from part 12 of main.js.
// Shows the final number until the element is 50% visible, then counts
// 0 -> target once, using the old timing (setInterval, ~900ms in total).
import { useRef, useState, useEffect } from "react";

export default function useCountUp(target, duration = 900) {
  const ref = useRef(null);
  const [value, setValue] = useState(target);
  const doneRef = useRef(false);   // true once the count has finished
  const intervalRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || doneRef.current) return;

    const stepTime = Math.max(Math.floor(duration / target), 20);

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        let current = 0;
        clearInterval(intervalRef.current); // never two intervals at once
        intervalRef.current = setInterval(() => {
          current++;
          setValue(current);
          if (current >= target) {
            clearInterval(intervalRef.current);
            doneRef.current = true;
          }
        }, stepTime);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    // Cleanup: stop observing and stop any running count (leaving the page,
    // or StrictMode's test unmount — the next mount starts it again).
    return () => {
      observer.disconnect();
      clearInterval(intervalRef.current);
    };
  }, [target, duration]);

  return { ref, value };
}
