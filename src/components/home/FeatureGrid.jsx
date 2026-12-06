// "Four Pillars" feature cards. Each Explore click is counted by trackExplore()
// (the old ".track-explore" links) for the Dashboard.
import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";
import { trackExplore } from "../../utils/tracking.js";
import { FEATURES } from "../../data/homeData.js";

const bandStyle = { background: "var(--card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" };

export default function FeatureGrid() {
  return (
    <section className="section" style={bandStyle}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Four Pillars</p>
          <h2>Where Your Preparation Begins</h2>
          <p>Every campus drive tests the same core areas — the portal is organized around exactly these four.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f) => (
            <Reveal as="article" className="feature-card" key={f.num}>
              <div className="feature-top">
                <span className="feature-num">{f.num}</span>
                <span className="feature-icon">{f.icon}</span>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {/* In-page anchor stays an <a>; other pages use the router <Link> */}
              {f.hash
                ? <a href={f.hash} className="btn btn-outline btn-sm track-explore" onClick={trackExplore}>Explore</a>
                : <Link to={f.to} className="btn btn-outline btn-sm track-explore" onClick={trackExplore}>Explore</Link>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
