// Hero section (top of Home). Ported from legacy/index.html + part 15 of main.js.
// - typing effect: useTypingEffect
// - readiness score card: real score when logged in, sample 82 for guests
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import useTypingEffect from "../../hooks/useTypingEffect.js";
import useHeroScore from "../../hooks/useHeroScore.js";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion.js";
import { getSavedReadiness } from "../../utils/readiness.js";
import { HERO_TYPING_WORDS } from "../../data/homeData.js";

const SAMPLE_SCORE = 82; // shown to guests, same as the old HTML

// Small reusable check-mark icon used in the trust list.
const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" };

export default function Hero() {
  const { user } = useAuth();
  const reducedMotion = usePrefersReducedMotion();

  // Logged in -> the student's real overall readiness; guest -> sample score.
  // useMemo so it is only recalculated when the user changes.
  const target = useMemo(() => (user ? getSavedReadiness().overall : SAMPLE_SCORE), [user]);
  const label = user ? "Your Readiness Score" : "Sample Readiness Score";

  const typed = useTypingEffect(HERO_TYPING_WORDS, !reducedMotion);
  const { score, fill } = useHeroScore(target, !reducedMotion);

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-badge"><span className="hero-badge-dot"></span>Placement Prep Portal · Smart Practice</p>

          <h1>
            <span className="hero-line">Practice Smart.</span>
            <span className="hero-line">Crack Interviews.</span>
            <span className="hero-line accent-word">Get Placed.</span>
          </h1>

          <p className="hero-subtitle">Aptitude, coding, DSA, <strong>mock tests</strong> and <strong>interview prep</strong> in one free platform, built for campus placement drives.</p>

          {/* The company/role name is typed out by useTypingEffect.
              Screen readers get the plain sentence instead. */}
          <p className="hero-typing">
            Currently preparing for{" "}
            <span id="typing-text" className="typing-text" aria-hidden="true">{typed}</span>
            <span className="visually-hidden">companies like TCS, Infosys, Wipro and Accenture</span>
          </p>

          <div className="hero-cta">
            <a href="#mock-tests" className="btn btn-primary hero-btn-main">Start Free Mock Test <span aria-hidden="true">→</span></a>
            <div className="hero-cta-row">
              {/* Members go to their dashboard, guests to sign up */}
              {user
                ? <Link to="/dashboard" className="btn btn-outline member-only">Check Your Readiness</Link>
                : <Link to="/signup" className="btn btn-outline guest-only">Check Your Readiness</Link>}
              <Link to="/resources" className="hero-text-link">
                Explore Resources
                <svg {...svgProps} width="16" height="16"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </div>

          <ul className="hero-trust">
            <li>
              <svg {...svgProps} width="16" height="16"><path d="M20 6 9 17l-5-5" /></svg>
              100% free
            </li>
            <li>
              <svg {...svgProps} width="16" height="16"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
              No credit card
            </li>
            <li>
              <svg {...svgProps} width="16" height="16"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 7h6M9 11h6M9 15h4" /></svg>
              Progress saved on your device
            </li>
          </ul>

          <ul className="hero-features">
            <li>
              <svg {...svgProps} width="15" height="15"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
              Aptitude
            </li>
            <li>
              <svg {...svgProps} width="15" height="15"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" /></svg>
              Coding &amp; DSA
            </li>
            <li>
              <svg {...svgProps} width="15" height="15"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              Interview Prep
            </li>
          </ul>
        </div>

        {/* Decorative mock "practice interview" window (hidden from
            screen readers). Text colours come from the theme variables. */}
        <div className="hero-visual" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-bar">
              <span className="mock-dots"><span className="mock-dot dot-red"></span><span className="mock-dot dot-orange"></span><span className="mock-dot dot-teal"></span></span>
              <span className="mock-url">placementprep.app/mock-interview</span>
            </div>

            <div className="mock-tabs">
              <span className="mock-tab active">Interview</span>
              <span className="mock-tab">Analysis</span>
              <span className="mock-tab">Report</span>
            </div>

            <div className="mock-body">
              <div className="mock-bubble mock-question">
                <span className="mock-label">Practice Interviewer</span>
                <p>Tell me about a project where you improved performance. What was your approach?</p>
              </div>

              <div className="mock-answer-row">
                <div className="mock-bubble mock-answer">
                  <span className="mock-label">Your Answer</span>
                  <p>I found a slow database query using profiling, added the right index, and cut load time by half...</p>
                </div>
                <span className="mock-avatar">Y</span>
              </div>
            </div>

            <div className="mock-footer">
              <span className="sound-wave"><span></span><span></span><span></span><span></span></span>
              <span>Checking your answer...</span>
            </div>
          </div>

          <div className="float-card float-score">
            <span className="float-label" id="hero-score-label">{label}</span>
            <p className="score-line"><strong id="hero-score" data-target={target}>{score}</strong> <span>/100</span></p>
            <div className="score-track"><div className="score-fill" id="hero-score-fill" style={{ width: fill + "%" }}></div></div>
          </div>

          <div className="float-card float-feedback">
            <span className="float-icon">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            </span>
            <span className="float-text">
              <strong>Feedback</strong>
              <span className="analyzing">Analyzing<span className="bounce-dots"><span></span><span></span><span></span></span></span>
            </span>
          </div>

          <div className="float-card float-ready">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            Interview Ready
          </div>
        </div>
      </div>
    </section>
  );
}
