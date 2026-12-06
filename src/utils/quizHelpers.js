// Quiz helpers ported from part 9 of legacy/js/main.js (no React, no DOM).
import { userKey } from "./userStorage.js";
import { fetchWithTimeout } from "./promiseHelpers.js";
import { CODING_TEST_API_URL, FETCH_TIMEOUT_MS } from "../data/mockTests.js";

// Only the 50 most recent attempts are kept, newest first.
export const MAX_SAVED_ATTEMPTS = 50;

// Any error thrown here (offline, timeout, bad reply) makes this
// async function's Promise reject, and startCodingTest() then
// falls back to the built-in questions.
export async function fetchCodingQuestions() {
  // fetchWithTimeout gives up after FETCH_TIMEOUT_MS (Promise.race).
  const response = await fetchWithTimeout(CODING_TEST_API_URL, FETCH_TIMEOUT_MS);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  const data = await response.json();

  // response_code 0 = success. Anything else (e.g. 5 = too many
  // requests, the API allows 1 every 5 seconds) means no questions.
  if (data.response_code !== 0 || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error("Open Trivia DB response_code " + data.response_code);
  }

  return data.results.map(toQuizQuestion);
}

// Turns one API result into our { question, options, answerIndex }
// shape: mix the right answer in with the wrong ones, shuffle,
// then remember where the right answer ended up.
export function toQuizQuestion(item) {
  const correctAnswer = decodeURIComponent(item.correct_answer);
  const wrongAnswers = item.incorrect_answers.map((answer) => decodeURIComponent(answer));
  const options = shuffleArray([correctAnswer].concat(wrongAnswers));

  return {
    question: decodeURIComponent(item.question),
    options: options,
    answerIndex: options.indexOf(correctAnswer),
  };
}

// Fisher-Yates shuffle on a copy, so the original array is untouched.
export function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Saves one attempt into this user's "mockTestHistory" (same shape as before),
// so the Dashboard can show history and best/average scores.
export function saveMockTestAttempt(testName, score, total) {
  let history = [];
  try {
    history = JSON.parse(localStorage.getItem(userKey("mockTestHistory"))) || [];
  } catch {
    history = []; // corrupt data: start a fresh list instead of crashing
  }
  if (!Array.isArray(history)) history = [];

  history.unshift({
    date: new Date().toLocaleDateString(),
    time: Date.now(),
    test: testName,
    score: score,
    total: total,
  });

  const trimmedHistory = history.slice(0, MAX_SAVED_ATTEMPTS);
  localStorage.setItem(userKey("mockTestHistory"), JSON.stringify(trimmedHistory));
}
