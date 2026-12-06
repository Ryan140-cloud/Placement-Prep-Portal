// Home page: just puts the home sections together in the same order as
// legacy/index.html. Each section lives in src/components/home/.
import { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/home/Hero.jsx";
import SearchSection from "../components/home/SearchSection.jsx";
import Stats from "../components/home/Stats.jsx";
import Categories from "../components/home/Categories.jsx";
import FeatureGrid from "../components/home/FeatureGrid.jsx";
import Companies from "../components/home/Companies.jsx";
import MockTests from "../components/home/MockTests.jsx";
import CtaSection from "../components/home/CtaSection.jsx";
import useQuiz from "../hooks/useQuiz.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function HomePage() {
  useDocumentTitle("Placement Prep Portal | Prepare Today. Get Placed Tomorrow."); // same <title> as the old HTML page
  // Ref to the Mock Tests section so a company's "Practice" button can scroll to it.
  const mockTestsRef = useRef(null);
  // Ref to the Companies section, for "/#companies" links (Dashboard quick action).
  const companiesRef = useRef(null);

  // The quiz lives HERE (lifted up) because two sections use it: Mock Tests
  // shows it, and a company card's "Practice" button starts it. Passing one
  // quiz object to both is simpler than keeping two copies in sync.
  const quiz = useQuiz();

  // Arriving from another page via "/#mock-tests" or "/#companies" (e.g. the
  // Mock Tests resource card, Dashboard quick actions): React Router doesn't
  // scroll to #hashes, so do it here.
  const { hash } = useLocation();
  useEffect(() => {
    const target = { "#mock-tests": mockTestsRef, "#companies": companiesRef }[hash];
    if (target && target.current) target.current.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  // practice = "aptitude" | "coding" | "interview" (from the company data).
  function handlePractice(practice) {
    if (mockTestsRef.current) mockTestsRef.current.scrollIntoView({ behavior: "smooth" });
    quiz.startTest(practice); // starting a test then scrolls to the quiz box itself
  }

  return (
    <main>
      <Hero />
      <SearchSection />
      <Stats />
      <Categories />
      <FeatureGrid />
      <Companies onPractice={handlePractice} sectionRef={companiesRef} />
      <MockTests sectionRef={mockTestsRef} quiz={quiz} />
      <CtaSection />
    </main>
  );
}
