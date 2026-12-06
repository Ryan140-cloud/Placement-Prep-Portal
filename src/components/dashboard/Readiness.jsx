// "Preparation Progress" bars + the "Next step" advice line.
// Bars start at 0% and grow to their value (the CSS transition on
// .progress-fill does the animation, like the old animateProgressBar).
import { useState, useEffect } from "react";

// One "next step" per category, used when it's the lowest one.
// First text = test never taken, second = taken but not yet 100%.
const NEXT_STEPS = {
  aptitude: ["take the Aptitude test", "retake the Aptitude test to raise your best score"],
  codingDsa: ["take the Coding Basics test", "retake the Coding Basics test and explore the Coding & DSA resources"],
  interview: ["take the Interview Basics test", "retake the Interview Basics test to raise your best score"],
  mockTests: ["score 60% or more on all 3 mock tests", "score 60% or more on all 3 mock tests"],
};

const BARS = [
  { prefix: "apt", key: "aptitude", label: "Aptitude & Reasoning" },
  { prefix: "coding", key: "codingDsa", label: "Coding & DSA" },
  { prefix: "interview", key: "interview", label: "Interview Preparation" },
  { prefix: "mocktest", key: "mockTests", label: "Mock Tests" },
];

// Points at the lowest category. On a tie the one listed first wins.
function adviceText(readiness) {
  if (readiness.overall === 100) return "Great work, you are placement ready!";
  const lowestKey = Object.keys(NEXT_STEPS).reduce((lowest, key) =>
    readiness[key] < readiness[lowest] ? key : lowest
  );
  const [neverTried, tryAgain] = NEXT_STEPS[lowestKey]; // array destructuring
  return `Next step: ${readiness[lowestKey] === 0 ? neverTried : tryAgain}.`;
}

export default function Readiness({ readiness }) {
  // false on the first paint (bars at 0%), true 50ms later so the
  // transition plays. Cleanup clears the timer (StrictMode-safe).
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setGrown(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="dash-panel">
      <h3>Preparation Progress</h3>

      {BARS.map(({ prefix, key, label }) => (
        <div className="progress-row" key={prefix}>
          <div className="progress-row-head">
            <span>{label}</span>
            <span id={`${prefix}-percent`}>{readiness[key]}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" id={`${prefix}-fill`} style={{ width: grown ? `${readiness[key]}%` : "0%" }}></div>
          </div>
        </div>
      ))}

      {/* Changes with the numbers above */}
      <p className="progress-advice" id="progress-advice" aria-live="polite">{adviceText(readiness)}</p>
    </div>
  );
}
