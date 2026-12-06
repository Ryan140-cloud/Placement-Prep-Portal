// Hero typing effect, ported from part 15 of main.js.
// Types a word letter by letter, holds it, deletes it, moves to the next, forever.
// Only ONE timeout is ever pending (kept in a ref) and it is cleared on unmount,
// so going Home -> About -> Home never leaves an old loop running (no speed-up).
import { useState, useEffect, useRef } from "react";

const TYPE_LETTER_MS = 90;    // time between typed letters
const DELETE_LETTER_MS = 45;  // deleting is a bit faster
const HOLD_WORD_MS = 1500;    // pause on the full word
const NEXT_WORD_MS = 400;     // pause before typing the next word

export default function useTypingEffect(words, enabled) {
  // Reduced motion (enabled = false): just show the first word.
  const [text, setText] = useState(enabled ? "" : words[0]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    // Loop state lives inside the effect, so each mount starts fresh.
    let wordIndex = 0;
    let letterCount = 0;
    let isDeleting = false;

    function step() {
      const word = words[wordIndex];
      letterCount += isDeleting ? -1 : 1;
      setText(word.slice(0, letterCount));

      let delay = isDeleting ? DELETE_LETTER_MS : TYPE_LETTER_MS;
      if (!isDeleting && letterCount === word.length) {
        isDeleting = true; // whole word typed: hold, then delete
        delay = HOLD_WORD_MS;
      } else if (isDeleting && letterCount === 0) {
        isDeleting = false; // word gone: next word
        wordIndex = (wordIndex + 1) % words.length;
        delay = NEXT_WORD_MS;
      }
      timerRef.current = setTimeout(step, delay);
    }

    step();
    return () => clearTimeout(timerRef.current);
  }, [words, enabled]);

  return text;
}
