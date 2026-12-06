// The quiz "state machine" shared by all 3 mock tests (part 9 of main.js).
// status: "idle" -> ("loading") -> "question" <-> "feedback" -> "result"
//
// STALE REQUEST GUARD: every start (or retry) bumps requestIdRef. Each async
// step remembers the id it started with; after every await it checks the id
// is still the same and the component is still mounted. If not, the user has
// left Home or started another test, so the late result is thrown away.
import { useState, useRef, useEffect } from "react";
import { wait } from "../utils/promiseHelpers.js";
import { fetchCodingQuestions, saveMockTestAttempt } from "../utils/quizHelpers.js";
import { getSavedReadiness } from "../utils/readiness.js";
import {
  aptitudeQuestions, interviewQuestions, codingFallbackQuestions, FEEDBACK_DELAY_MS,
} from "../data/mockTests.js";

export default function useQuiz() {
  const [status, setStatus] = useState("idle");
  const [test, setTest] = useState({ name: "", questions: [], note: "" });
  const [index, setIndex] = useState(0);        // current question number (0-based)
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null); // option the student picked
  const [readiness, setReadiness] = useState(0);  // overall % shown on the result screen
  const [startTick, setStartTick] = useState(0);  // bumps on every start -> scroll to the box

  const quizBoxRef = useRef(null);
  const requestIdRef = useRef(0);    // stale request guard (see top of file)
  const mountedRef = useRef(false);
  const lockedRef = useRef(false);   // true while an answer is being checked (blocks double-click)

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false; // late async results must not touch state now
    };
  }, []);

  // Scroll the quiz box into view each time a test starts (like the old startQuiz).
  useEffect(() => {
    if (startTick > 0 && quizBoxRef.current) {
      quizBoxRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [startTick]);

  const isStale = (id) => id !== requestIdRef.current || !mountedRef.current;

  // Resets the score and shows question 1 of the given test.
  function startQuiz(name, questions, note) {
    requestIdRef.current++; // cancels anything still loading / waiting
    lockedRef.current = false;
    setTest({ name, questions, note });
    setIndex(0);
    setScore(0);
    setSelected(null);
    setStatus("question");
    setStartTick((t) => t + 1);
  }

  // PROMISE DEMO: async/await
  // `await` pauses this function until fetchCodingQuestions() is
  // done. If its Promise rejects, the error jumps to `catch`.
  async function startCodingTest() {
    const id = ++requestIdRef.current; // stale request guard
    lockedRef.current = false;
    setStatus("loading"); // shows "Loading questions..." and disables the Coding button

    let questions = codingFallbackQuestions;
    let note = "";

    try {
      questions = await fetchCodingQuestions();
    } catch (error) {
      console.warn("Coding Basics Test: using built-in questions.", error);
      note = "Couldn't reach the online question bank, so these are our built-in questions.";
    }

    // Stale request guard: user left Home or started another test meanwhile.
    if (isStale(id)) return;
    startQuiz("Coding Basics", questions, note);
  }

  // Starts a test by its short name (used by the test cards AND the company buttons).
  function startTest(kind) {
    if (kind === "aptitude") startQuiz("Aptitude", aptitudeQuestions, "");
    else if (kind === "interview") startQuiz("Interview Basics", interviewQuestions, "");
    else if (kind === "coding" && status !== "loading") startCodingTest(); // skip if already loading
  }

  function selectAnswer(optionIndex) {
    if (status !== "question" || lockedRef.current) return; // options are locked during feedback
    setSelected(optionIndex);
  }

  // PROMISE DEMO: await with our own Promise (wait)
  // This is async so it can `await wait(...)` below: the green/red
  // feedback stays on screen, then the next question appears.
  async function handleNextQuestion() {
    if (lockedRef.current || status !== "question") return; // already checking: ignore double-clicks

    if (selected === null) {
      alert("Please select an answer before continuing.");
      return;
    }

    lockedRef.current = true;
    const id = requestIdRef.current;
    const isCorrect = selected === test.questions[index].answerIndex;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);
    setStatus("feedback"); // colours the options green/red and locks them

    // Pause so the student can see the feedback colours.
    await wait(FEEDBACK_DELAY_MS);

    // Stale request guard: left the page / started another test during the pause.
    if (isStale(id)) return;
    lockedRef.current = false;

    const nextIndex = index + 1;
    if (nextIndex < test.questions.length) {
      setIndex(nextIndex);
      setSelected(null);
      setStatus("question");
    } else {
      // Saved here (in the click flow, not in an effect) so StrictMode can't save twice.
      saveMockTestAttempt(test.name, newScore, test.questions.length);
      setReadiness(getSavedReadiness().overall);
      setStatus("result");
    }
  }

  // Retry runs the same questions again (no new download needed).
  function restart() {
    requestIdRef.current++;
    lockedRef.current = false;
    setIndex(0);
    setScore(0);
    setSelected(null);
    setStatus("question");
  }

  return {
    status, test, index, score, selected, readiness, quizBoxRef,
    startQuiz, startTest, startCodingTest, selectAnswer, next: handleNextQuestion, restart,
  };
}
