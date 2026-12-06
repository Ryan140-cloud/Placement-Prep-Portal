// Privacy Policy page: static content, ported from legacy/pages/privacy.html.
// Cards fade in on scroll via <Reveal> (like the old main.js scroll reveal).
import Reveal from "../components/Reveal.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
export default function PrivacyPage() {
  useDocumentTitle("Privacy Policy | Placement Prep Portal"); // same <title> as the old HTML page
  return (
    <main className="page-offset">
      <section className="section">
        <div className="container legal-page">
          <div className="section-head">
            <p className="eyebrow">Privacy Policy</p>
            <h2>Your data stays in your browser</h2>
            <p>Placement Prep Portal is a student project with no server database. This page explains, in simple words, what is saved and where it goes.</p>
            <p className="legal-updated">Last updated: 25 October 2026</p>
          </div>

          <Reveal as="article" className="about-card legal-card">
            <h3>What is saved, and where</h3>
            <p>Everything is saved only in your own browser, using a feature called <strong>localStorage</strong>. We cannot see it, and it never reaches a database of ours, because we don't have one. It includes:</p>
            <ul className="legal-list">
              <li>Your account: name, email, phone, college, course, graduation year and password</li>
              <li>Who is signed in right now, and your email if you tick &ldquo;Remember Me&rdquo;</li>
              <li>Your mock test history and how many resources you explored</li>
              <li>A short-lived copy of your GitHub profile card</li>
              <li>Your light / dark theme choice</li>
              <li>A backup copy of messages you send through the Contact form</li>
            </ul>
            <p>Because this is a demo, passwords are stored as plain text in your browser. Please don't reuse a password you use anywhere else.</p>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>Services we send data to</h3>
            <p>A few features need another website to work. Only the data each one needs is sent:</p>
            <ul className="legal-list">
              <li><strong>Contact form</strong>: your name, email, phone, subject and message are emailed to the project team through <strong>Web3Forms</strong>.</li>
              <li><strong>Jobs page</strong>: your search words are used to fetch listings from <strong>Himalayas</strong>.</li>
              <li><strong>GitHub card</strong> on the Dashboard: the GitHub username you enter is looked up on the public <strong>GitHub API</strong>.</li>
              <li><strong>Coding Basics test</strong> and <strong>Tip of the Day</strong>: questions and tips come from Open Trivia DB and the Advice Slip API. Nothing about you is sent.</li>
              <li>Fonts are loaded from Google Fonts.</li>
            </ul>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>How to delete your data</h3>
            <p>Log out, then clear this website's data in your browser settings (often under <em>Privacy &rarr; Site data</em> or <em>Cookies and site data</em>). That removes your account, history and settings from this browser for good.</p>
            <p>Messages already sent through the Contact form are in the project team's email inbox. Ask us to delete them using the address in the footer.</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
