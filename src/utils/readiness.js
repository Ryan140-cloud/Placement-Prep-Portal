// Readiness score, ported from main.js (shared by the homepage hero,
// the quiz result screen and the Dashboard so they all show the same numbers).
//   Aptitude     = best % in any Aptitude test (0 if never taken)
//   Coding & DSA = 80% best Coding Basics % + 20% resources explored (5 clicks = full)
//   Interview    = best % in any Interview Basics test
//   Mock Tests   = how many of the 3 tests were passed (60%+), out of 3
//   Overall      = average of the four
import { userKey } from "./userStorage.js";

export const MOCK_TEST_NAMES = ["Aptitude", "Coding Basics", "Interview Basics"];
export const PASS_PERCENT = 60;
const FULL_EXPLORE_CLICKS = 5;

export function calculateReadiness(history, clicks) {
  // Best percentage in one test. Old attempts with no name were Aptitude.
  function bestPercent(testName) {
    let best = 0;
    history.forEach((attempt) => {
      const name = attempt.test || "Aptitude";
      if (name === testName && attempt.total > 0) {
        best = Math.max(best, (attempt.score / attempt.total) * 100);
      }
    });
    return Math.round(best);
  }

  const aptitude = bestPercent("Aptitude");
  const interview = bestPercent("Interview Basics");
  const explorePercent = (Math.min(clicks, FULL_EXPLORE_CLICKS) / FULL_EXPLORE_CLICKS) * 100;
  const codingDsa = Math.round(bestPercent("Coding Basics") * 0.8 + explorePercent * 0.2);
  const testsPassed = MOCK_TEST_NAMES.filter((t) => bestPercent(t) >= PASS_PERCENT).length;
  const mockTests = Math.round((testsPassed / MOCK_TEST_NAMES.length) * 100);
  const overall = Math.round((aptitude + codingDsa + interview + mockTests) / 4);

  return { aptitude, codingDsa, interview, mockTests, overall };
}

// This user's saved mock test attempts (newest first). Corrupt or missing
// data gives [] and non-object entries are dropped, so pages never crash.
export function getHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(userKey("mockTestHistory")));
    return Array.isArray(history) ? history.filter((a) => a && typeof a === "object") : [];
  } catch {
    return [];
  }
}

// How many resource "Explore" clicks this user has made.
export function getClicks() {
  return parseInt(localStorage.getItem(userKey("resourceClicks"))) || 0;
}

// Reads this user's saved results and works out the readiness.
export function getSavedReadiness() {
  return calculateReadiness(getHistory(), getClicks());
}
