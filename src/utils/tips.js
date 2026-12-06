// Tip of the Day data source (ported from legacy/js/dashboard.js).
const ADVICE_API_URL = "https://api.adviceslip.com/advice";

// Shown instead when the Advice Slip API can't be reached.
export const PLACEMENT_TIPS = [
  "Solve at least one aptitude set every day; speed comes from practice.",
  "Before an interview, read the company's recent news and products.",
  "Explain your projects out loud: what you built, why, and what you learned.",
  "Revise arrays, strings and linked lists first; they appear in most coding rounds.",
  "Keep your resume to one page and be ready to talk about every line on it.",
];

export const randomPlacementTip = () =>
  PLACEMENT_TIPS[Math.floor(Math.random() * PLACEMENT_TIPS.length)];

// Gets one piece of advice, or throws if anything goes wrong.
export const fetchAdvice = async () => {
  // no-store: ask the browser for a fresh tip every time.
  const response = await fetch(ADVICE_API_URL, { cache: "no-store" });
  if (!response.ok) throw new Error(`Advice Slip returned ${response.status}`);
  const data = await response.json();
  if (!data.slip || !data.slip.advice) throw new Error("Advice Slip sent no advice");
  return data.slip.advice;
};
