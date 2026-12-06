// Resource "Explore" click counter, ported from part 10 of main.js.
// The Dashboard reads this number (per user) to estimate how much a
// student has explored. Call trackExplore() in an Explore link's onClick.
import { userKey } from "./userStorage.js";

export function trackExplore() {
  const clicksKey = userKey("resourceClicks");
  const currentClicks = parseInt(localStorage.getItem(clicksKey)) || 0;
  localStorage.setItem(clicksKey, currentClicks + 1);
}
