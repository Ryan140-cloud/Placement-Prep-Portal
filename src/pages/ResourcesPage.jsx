// Resources page with live search (part 7 of legacy/js/main.js).
// - The search text is the only state; the visible cards are DERIVED from it.
// - ?q= in the URL pre-fills the box (the Home search sends it) and is kept
//   in sync while typing, with replace: true so Back doesn't go letter by letter.
import { useState, useRef } from "react";
import { useSearchParams, useNavigationType, useLocation } from "react-router-dom";
import ResourceCard from "../components/ResourceCard.jsx";
import { RESOURCES } from "../data/resources.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function ResourcesPage() {
  useDocumentTitle("Resources | Placement Prep Portal"); // same <title> as the old HTML page
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(urlQuery);
  const inputRef = useRef(null);
  const location = useLocation();
  const navigationType = useNavigationType();

  // If the URL changes from OUTSIDE (Back/Forward = POP, or a new link = PUSH),
  // copy its ?q= into the box. Our own typing uses REPLACE, so it is skipped
  // and can never fight with what is being typed. Done during render (React's
  // "adjust state when something changes" pattern), so no extra effect is needed.
  const [lastKey, setLastKey] = useState(location.key);
  if (location.key !== lastKey) {
    setLastKey(location.key);
    if (navigationType !== "REPLACE") setQuery(urlQuery);
  }

  function updateQuery(value) {
    setQuery(value);
    setSearchParams(value ? { q: value } : {}, { replace: true });
  }

  // Same matching as before: the typed text (trimmed, lower case) must appear
  // in the card's search words.
  const typed = query.trim().toLowerCase();
  const isMatch = (r) => r.searchText.toLowerCase().includes(typed);
  const matchCount = RESOURCES.filter(isMatch).length;

  function handleClear() {
    updateQuery("");
    inputRef.current.focus(); // ref, not a DOM query
  }

  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Preparation Library</p>
            <h2>Resources</h2>
            <p>Browse every preparation topic, or search to jump straight to what you need.</p>
          </div>

          <div className="hero-search-bar resource-search-bar" style={{ maxWidth: "480px" }}>
            <label htmlFor="resource-search" className="visually-hidden">Search Resources</label>
            <input
              type="text"
              id="resource-search"
              placeholder="Search Resources (e.g. coding)"
              aria-label="Search Resources"
              ref={inputRef}
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
            />
            {/* The × only shows when there is something to clear */}
            <button type="button" className="search-clear" id="resource-search-clear" aria-label="Clear search" hidden={query === ""} onClick={handleClear}>×</button>
          </div>
          <p className="resource-count" id="resource-count" aria-live="polite">
            Showing {matchCount} of {RESOURCES.length} resources
          </p>

          {/* Resources grid — demonstrates the CSS Grid requirement */}
          <div className="resources-grid" id="resources-grid">
            {RESOURCES.map((r) => (
              <ResourceCard key={r.id} resource={r} visible={isMatch(r)} />
            ))}
          </div>

          <p className={"no-results" + (matchCount === 0 ? " show" : "")} id="no-results">No resources match your search. Try a different keyword.</p>
        </div>
      </section>
    </main>
  );
}
