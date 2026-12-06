// Resource detail page (legacy/js/resource-detail.js).
// URL: /resource?topic=coding. Shows 6 category cards; clicking one shows
// its links in the panel below. Unknown/missing topic -> "not found" message.
import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TOPICS, CATEGORIES } from "../data/resourceDetails.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

// The small diamond icon on every category card (was an HTML string before).
function CategoryIcon() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 2 70 22 50 42 30 22z" /><path d="M26 26 46 46 26 66 6 46z" />
      <path d="M74 26 94 46 74 66 54 46z" /><path d="M50 50 70 70 50 90 30 70z" />
    </svg>
  );
}

// Category cards + panel for ONE topic. It is rendered with key={topicKey},
// so when the topic changes (e.g. Back button) React makes a fresh copy and
// the selected category resets automatically.
function TopicCategories({ topic }) {
  const [selectedKey, setSelectedKey] = useState(null);
  const panelRef = useRef(null);
  const [scrollTick, setScrollTick] = useState(0);
  const category = CATEGORIES.find((c) => c.key === selectedKey) || null;
  const items = category ? topic[category.key] || [] : [];

  // Scroll the panel into view after each click (like the old showPanel).
  useEffect(() => {
    if (scrollTick > 0 && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [scrollTick]);

  function select(key) {
    setSelectedKey(key);
    setScrollTick((t) => t + 1);
  }

  return (
    <>
      {/* Category cards */}
      <div className="rd-grid" id="rd-grid">
        {CATEGORIES.map((cat) => (
          <button type="button" key={cat.key} className={"rd-card" + (cat.key === selectedKey ? " active" : "")} onClick={() => select(cat.key)}>
            <span className="rd-icon"><CategoryIcon /></span>
            <h3>{cat.label}</h3>
          </button>
        ))}
      </div>

      {/* Links for the selected category (hidden until one is picked) */}
      <div className="rd-panel" id="rd-panel" hidden={!category} ref={panelRef}>
        <h3 id="rd-panel-title">{category ? topic.title + " — " + category.label : ""}</h3>
        <ul id="rd-panel-list">
          {category && items.length === 0 && <li className="rd-empty">Resources coming soon.</li>}
          {items.map((item, i) => (
            // Static data that never reorders, so title + position is a stable key.
            <li key={i + "-" + item.title}>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
              ) : (
                // Books: plain text "Title — Author", no link
                <span className="rd-book">{item.title + (item.by ? " — " + item.by : "")}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function ResourceDetailPage() {
  const [searchParams] = useSearchParams();
  const topicKey = searchParams.get("topic");
  // hasOwnProperty: only our own topics count, not built-in names like "toString".
  const topic = topicKey && Object.prototype.hasOwnProperty.call(TOPICS, topicKey) ? TOPICS[topicKey] : null;

  // Browser tab title per topic, like the old page ("Resource | ..." if not found).
  useDocumentTitle((topic ? topic.title : "Resource") + " | Placement Prep Portal");

  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" id="rd-eyebrow">Preparation Library</p>
            <h2 id="rd-title">{topic ? topic.title : "Resource"}</h2>
            <p id="rd-desc">{topic ? topic.desc : "Pick a category to see the study material."}</p>
          </div>

          <Link to="/resources" className="btn btn-outline btn-sm rd-back">← Back to Resources</Link>

          {topic ? (
            <TopicCategories key={topicKey} topic={topic} />
          ) : (
            <p className="no-results" id="rd-notfound" style={{ display: "block" }}>
              That resource was not found. <Link to="/resources">Go back to Resources</Link>.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
