// Hero "Readiness Score" card, ported from part 15 of main.js.
// Counts the number up from 0 and grows the bar (the CSS transition on
// .score-fill does the smooth growing). All timers/frames live in refs and
// are cancelled on unmount.
import { useState, useEffect, useRef } from "react";

const SCORE_COUNT_MS = 1400;    // how long the count-up takes
const LOADING_SCREEN_MS = 800;  // wait for the loader to fade on a fresh page load

export default function useHeroScore(target, animate) {
  const [score, setScore] = useState(animate ? 0 : target);
  const [fill, setFill] = useState(animate ? 0 : target); // bar width in %
  const timeoutRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!animate) return; // reduced motion: the final values are returned below

    function start() {
      // Frame 1: reset to 0. Frame 2: the browser has painted 0%, so growing
      // the bar now makes the CSS transition play. (State is only set inside
      // these callbacks, never directly in the effect body.)
      frameRef.current = requestAnimationFrame(() => {
        setScore(0);
        setFill(0);
        frameRef.current = requestAnimationFrame((startTime) => {
          setFill(target);
          function tick(now) {
            const progress = Math.min((now - startTime) / SCORE_COUNT_MS, 1);
            setScore(Math.round(target * progress));
            if (progress < 1) frameRef.current = requestAnimationFrame(tick);
          }
          frameRef.current = requestAnimationFrame(tick);
        });
      });
    }

    // Fresh page load: wait for "load" + the loader fade. Later visits: start now.
    function onLoad() {
      timeoutRef.current = setTimeout(start, LOADING_SCREEN_MS);
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(timeoutRef.current);
      cancelAnimationFrame(frameRef.current);
    };
  }, [target, animate]);

  // Reduced motion: no animation, just show the target straight away.
  return animate ? { score, fill } : { score: target, fill: target };
}
