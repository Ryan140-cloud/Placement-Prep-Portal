// "What do you want to prepare today?" search. Ported from part 6 of main.js.
// Search or a chip -> /resources?q=<term> (same "q" param the old site used,
// so the Resources page can read it and filter).
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SEARCH_CHIPS } from "../../data/homeData.js";

export default function SearchSection() {
  const [term, setTerm] = useState(""); // controlled input
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const q = term.trim();
    navigate("/resources" + (q ? "?q=" + encodeURIComponent(q) : ""));
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-panel">
          <h2>What do you want to prepare today?</h2>
          <form id="hero-search-form" onSubmit={handleSubmit}>
            <div className="hero-search-bar">
              <label htmlFor="hero-search-input" className="visually-hidden">Search Aptitude, Coding, DSA, Interviews</label>
              <input type="text" id="hero-search-input" placeholder="Search Aptitude, Coding, DSA, Interviews..." value={term} onChange={(e) => setTerm(e.target.value)} />
              <button type="submit">Search</button>
            </div>
          </form>
          <div className="search-chips">
            {SEARCH_CHIPS.map((chip) => (
              <button type="button" className="chip" data-term={chip.term} key={chip.term}
                onClick={() => navigate("/resources?q=" + encodeURIComponent(chip.term))}>
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
