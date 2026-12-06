// About page: static content, ported 1:1 from legacy/pages/about.html <main>.
// The team cards come from an array so we don't repeat the same markup 4 times.
// Cards fade in on scroll via <Reveal> (like the old main.js scroll reveal).
import Reveal from "../components/Reveal.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
const team = [
  { initials: "RJ", name: "Ridhi Jain", role: "Team Leader" },
  { initials: "RY", name: "Ryan", role: "Full-Stack Development" },
  { initials: "GG", name: "Garv Goel", role: "Full-Stack Development" },
  { initials: "KT", name: "Kartik Thakur", role: "Development" },
];

export default function AboutPage() {
  useDocumentTitle("About Us | Placement Prep Portal"); // same <title> as the old HTML page
  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">About Us</p>
            <h2>Built for students heading into placement season</h2>
            <p>Placement Prep Portal brings every stage of campus recruitment preparation onto one screen.</p>
          </div>

          <article className="about-block">
            <Reveal className="about-card">
              <h3>Our Mission</h3>
              <p>To give every student — regardless of college or coaching access — a structured, self-paced way to prepare for aptitude, coding and interview rounds before recruiters arrive on campus.</p>
            </Reveal>
            <Reveal className="about-card">
              <h3>Our Vision</h3>
              <p>A future where placement preparation isn't scattered across a dozen bookmarked links, but organized into one clear path a student can follow from day one of their final year.</p>
            </Reveal>
          </article>

          <Reveal as="article" className="about-card" style={{ marginBottom: "24px" }}>
            <h3>Why Placement Preparation Matters</h3>
            <p>Campus drives compress years of learning into a few rounds: an aptitude test, a coding round, and interviews — all within a single day. Without focused practice beforehand, even strong students can lose out simply from being unfamiliar with the format, timing, or type of questions asked. Structured preparation closes that gap.</p>
          </Reveal>

          <section aria-labelledby="what-students-learn" style={{ marginBottom: "56px" }}>
            <h3 id="what-students-learn" style={{ marginBottom: "16px" }}>What Students Can Learn</h3>
            <ul className="benefit-list">
              <li>Topic-wise resources for aptitude, reasoning and verbal ability</li>
              <li>Coding and DSA practice organized by language and concept</li>
              <li>Technical and HR interview preparation guides</li>
              <li>Company-wise preparation notes for common recruiters</li>
              <li>Placement-style mock tests to simulate real drives</li>
              <li>A simple account system to track your own progress</li>
            </ul>
          </section>

          <section aria-labelledby="the-team">
            <h3 id="the-team" style={{ marginBottom: "8px" }}>Built By</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.94rem", marginBottom: "8px" }}>A student team from Chitkara University, Group 3G2.</p>
            <div className="team-grid">
              {/* key = initials, unique per member (React needs a key in lists) */}
              {team.map((m) => (
                <Reveal className="team-card" key={m.initials}>
                  <div className="team-avatar">{m.initials}</div>
                  <h4>{m.name}</h4>
                  <span>{m.role}</span>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
