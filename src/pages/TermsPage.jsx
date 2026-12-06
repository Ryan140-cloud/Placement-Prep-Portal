// Terms & Conditions page: static content, ported from legacy/pages/terms.html.
// Cards fade in on scroll via <Reveal> (like the old main.js scroll reveal).
import Reveal from "../components/Reveal.jsx";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function TermsPage() {
  useDocumentTitle("Terms & Conditions | Placement Prep Portal"); // same <title> as the old HTML page
  return (
    <main className="page-offset">
      <section className="section">
        <div className="container legal-page">
          <div className="section-head">
            <p className="eyebrow">Terms &amp; Conditions</p>
            <h2>Using Placement Prep Portal</h2>
            <p>Please read these simple terms before using the site.</p>
            <p className="legal-updated">Last updated: 25 October 2026</p>
          </div>

          <Reveal as="article" className="about-card legal-card">
            <h3>A free educational project</h3>
            <p>Placement Prep Portal is a free, non-commercial college project built by <strong>Group 3G2 at Chitkara University</strong>. It is made for learning and practice. There are no fees and nothing to buy.</p>
            <p>We try to keep questions, tips and company details correct, but they may contain mistakes, and hiring patterns change every year. Always check important details on official sources.</p>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>Links to other websites</h3>
            <p>Many links (resources, YouTube, books, company careers pages, job listings, GitHub) go to <strong>third-party websites</strong>. We don't control them, and their own terms and privacy policies apply when you visit them.</p>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>Job listings</h3>
            <p>Jobs are fetched automatically from Himalayas and are <strong>not checked or verified by us</strong>. Research the employer before applying, and never pay anyone to get a job or an interview.</p>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>No guarantee of placement</h3>
            <p>Using this site does <strong>not guarantee</strong> a job, an interview or any result. Mock test scores and the readiness score are practice guides only, not predictions.</p>
          </Reveal>
          <Reveal as="article" className="about-card legal-card">
            <h3>Your account</h3>
            {/* internal link -> router <Link> (was privacy.html) */}
            <p>Accounts are a demo and are saved only in your own browser (see the <Link to="/privacy">Privacy Policy</Link>). Don't use a real password, and remember that clearing your browser data deletes your account.</p>
            <p>We may update these terms as the project changes. The date at the top shows the latest version.</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
