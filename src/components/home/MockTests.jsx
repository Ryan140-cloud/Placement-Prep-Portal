// Mock Tests section: 3 test cards + the quiz box (question, feedback, result).
// All quiz logic lives in useQuiz (called in HomePage); this file only draws
// whatever state it is given. Same markup/classes as the old quiz widget.
//
// Safety: question text from the online API is rendered as normal JSX text.
// React escapes it automatically, so it can never run as HTML — this replaces
// the old createTextElement()/textContent trick.
import { Link } from "react-router-dom";
import Reveal from "../Reveal.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const bandStyle = { background: "var(--card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" };

// The 3 test cards (data, so the markup isn't repeated).
const TEST_CARDS = [
  { kind: "aptitude", tag: "Aptitude", title: "Aptitude Mock Test", text: "5 questions covering quantitative aptitude, reasoning and verbal ability.", btnId: "start-aptitude-test" },
  { kind: "coding", tag: "Coding", title: "Coding Basics Test", text: "10 questions on programming fundamentals across languages.", btnId: "start-coding-test" },
  { kind: "interview", tag: "Interview", title: "Interview Basics", text: "10 questions to test your readiness for HR and technical rounds.", btnId: "start-interview-test" },
];

export default function MockTests({ sectionRef, quiz }) {
  const { user } = useAuth();
  const { status, test, index, score, selected, readiness, quizBoxRef } = quiz;
  const loading = status === "loading";

  // Draws the inside of the quiz box for the current status.
  function renderQuizContent() {
    if (status === "loading") {
      return <p className="quiz-progress">Loading questions...</p>;
    }

    if (status === "question" || status === "feedback") {
      const question = test.questions[index];
      const isLast = index === test.questions.length - 1;
      const showFeedback = status === "feedback";

      return (
        <>
          {/* Only shown on question 1, e.g. when the backup questions are used */}
          {test.note && index === 0 && (
            <p className="quiz-progress" style={{ color: "var(--text-muted)" }}>{test.note}</p>
          )}
          <p className="quiz-progress">Question {index + 1} of {test.questions.length}</p>
          <h3 className="quiz-question">{question.question}</h3>

          <div className="quiz-options">
            {question.options.map((option, i) => {
              // Classes: "selected" when picked; during feedback all are "locked",
              // the right one is "correct" and a wrong pick is "wrong".
              let cls = "quiz-option";
              if (selected === i) cls += " selected";
              if (showFeedback) {
                cls += " locked";
                if (i === question.answerIndex) cls += " correct";
                else if (i === selected) cls += " wrong";
              }
              return (
                // key = position: options never reorder within one question
                <label className={cls} key={i}>
                  <input
                    type="radio"
                    name="quizOption"
                    value={i}
                    checked={selected === i}
                    disabled={showFeedback}
                    onChange={() => quiz.selectAnswer(i)}
                  />
                  {option}
                </label>
              );
            })}
          </div>

          <button className="btn btn-primary btn-block" id="quiz-next-btn" disabled={showFeedback} onClick={quiz.next}>
            {isLast ? "Submit" : "Next"}
          </button>
        </>
      );
    }

    if (status === "result") {
      const total = test.questions.length;
      return (
        <div className="quiz-result">
          <p className="quiz-progress">Test Complete</p>
          <p className="score-num">{score} / {total}</p>
          <p style={{ margin: "12px 0 6px", color: "var(--text-muted)" }}>You answered {score} out of {total} questions correctly.</p>
          <p className="quiz-readiness">Your overall readiness is now {readiness}%.</p>
          <div className="quiz-result-actions">
            <button className="btn btn-outline" id="quiz-retry-btn" onClick={quiz.restart}>Retry Test</button>
            {/* Logged in: see the Dashboard. Guest: sign up (the Dashboard needs an account). */}
            {user
              ? <Link to="/dashboard" className="btn btn-primary">View on Dashboard</Link>
              : <Link to="/signup" className="btn btn-primary">Sign up to save your progress</Link>}
          </div>
        </div>
      );
    }

    return null; // "idle": box stays hidden
  }

  return (
    <section className="section" id="mock-tests" style={bandStyle} ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Practice</p>
          <h2>Mock Tests</h2>
          <p>Short, placement-style tests to check where you stand. Try the Aptitude test right now.</p>
        </div>

        <div className="mocktest-grid">
          {TEST_CARDS.map((card) => {
            const isCodingLoading = card.kind === "coding" && loading;
            return (
              <Reveal as="article" className="mocktest-card" key={card.kind}>
                <span className="tag">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <button className="btn btn-primary btn-block" id={card.btnId} disabled={isCodingLoading} onClick={() => quiz.startTest(card.kind)}>
                  {isCodingLoading ? "Loading questions..." : "Start Test"}
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Hidden until a test starts ("show" class) */}
        <div className={"quiz-box" + (status !== "idle" ? " show" : "")} id="quiz-box" ref={quizBoxRef}>
          {renderQuizContent()}
        </div>
      </div>
    </section>
  );
}
