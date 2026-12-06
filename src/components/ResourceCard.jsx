// One resource card on the Resources page.
// Fade animation (same CSS as before, class "hidden-card" in style.css):
//   hide: add "hidden-card" (fades out), then after 250ms take it out of the grid
//   show: put it back in the grid, then on the next frame remove "hidden-card"
// "settled" = the card has finished arriving at its last visibility.
// The effect's cleanup cancels the pending timer/frame whenever "visible"
// changes again, so a fast typist can't leave a card stuck half-hidden.
// (This replaces the old filterRun counter.)
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { trackExplore } from "../utils/tracking.js";

const HIDE_MS = 250; // matches the CSS transition length

export default function ResourceCard({ resource, visible }) {
  const [settled, setSettled] = useState(visible); // true = fully shown, false = fully gone

  // Hidden right away when filtered out; shown again only once settled.
  const faded = !visible || !settled;   // has the "hidden-card" class
  const removed = !visible && !settled; // display: none (after the fade-out)

  useEffect(() => {
    if (visible && !settled) {
      // Two frames so the browser paints the faded state first and the fade-in plays.
      let frame2;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => setSettled(true));
      });
      return () => {
        cancelAnimationFrame(frame1);
        cancelAnimationFrame(frame2);
      };
    }
    if (!visible && settled) {
      // Fade out first (class above), then take it out of the grid.
      const timer = setTimeout(() => setSettled(false), HIDE_MS);
      return () => clearTimeout(timer);
    }
  }, [visible, settled]);

  // The Mock Tests card goes to the Home page section; the others to their detail page.
  const to = resource.topic ? "/resource?topic=" + resource.topic : resource.to;

  return (
    <article
      className={"resource-card" + (faded ? " hidden-card" : "")}
      data-name={resource.searchText}
      style={{ display: removed ? "none" : "block" }}
    >
      <span className="icon">{resource.icon}</span>
      <h3>{resource.title}</h3>
      <p>{resource.text}</p>
      {/* trackExplore = the old ".track-explore" click counter (used by the Dashboard) */}
      <Link to={to} className="btn btn-outline btn-sm track-explore" onClick={trackExplore}>Explore</Link>
    </article>
  );
}
