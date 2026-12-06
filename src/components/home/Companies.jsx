// Company-wise prep. Ported from part 8 of main.js.
// Clicking a card (or Enter/Space on it) selects it: the selected id is kept
// in state, the card gets "active" and the details panel below is shown.
import { useState, useEffect, useRef } from "react";
import Reveal from "../Reveal.jsx";
import { COMPANIES, PRACTICE_TEST_NAMES } from "../../data/homeData.js";

export default function Companies({ onPractice, sectionRef }) {
  const [selectedId, setSelectedId] = useState(null);
  const panelRef = useRef(null);
  const company = COMPANIES.find((c) => c.id === selectedId) || null;

  // After a card is picked, scroll the panel into view (old code did this too).
  // A counter makes it scroll again even when the same card is clicked twice.
  const [scrollTick, setScrollTick] = useState(0);
  useEffect(() => {
    if (scrollTick > 0 && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [scrollTick]);

  function select(id) {
    setSelectedId(id);
    setScrollTick((t) => t + 1);
  }

  // Cards are <article>s, so Enter/Space must be handled by hand.
  function handleKeyDown(e, id) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault(); // stop Space from scrolling the page
      select(id);
    }
  }

  return (
    <section className="section" id="companies" ref={sectionRef}>
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Company-Wise Prep</p>
          <h2>Prepare for Top Companies</h2>
          <p>Get a feel for the recruitment style of leading recruiters that visit Indian campuses.</p>
        </div>

        <div className="company-grid">
          {COMPANIES.map((c) => (
            <Reveal
              as="article"
              key={c.id}
              className={"company-card" + (c.id === selectedId ? " active" : "")}
              data-company={c.id}
              tabIndex={0}
              onClick={() => select(c.id)}
              onKeyDown={(e) => handleKeyDown(e, c.id)}
            >
              <div className="company-mark">{c.mark}</div>
              <h4>{c.name}</h4>
              <span>{c.tagline}</span>
            </Reveal>
          ))}
        </div>

        {/* Details panel: hidden until a company is selected ("show" class) */}
        <div className={"company-panel" + (company ? " show" : "")} id="company-note" aria-live="polite" ref={panelRef}>
          {company && (
            <>
              <h3>{company.name}</h3>
              <p className="company-panel-exam">Exam: {company.exam}</p>
              <h4>Selection rounds</h4>
              <ol>
                {company.rounds.map((round) => <li key={round}>{round}</li>)}
              </ol>
              <h4>Tips</h4>
              <ul>
                {company.tips.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
              <div className="company-panel-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onPractice(company.practice)}>
                  Practice {PRACTICE_TEST_NAMES[company.practice]} test
                </button>
                <a href={company.careersUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Official careers page ↗</a>
              </div>
              <p className="company-panel-note">Patterns change every year, so confirm the latest details on the official careers page.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
