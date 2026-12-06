// Holds the CAPTCHA code + shake flag for a form. The PARENT calls this hook,
// so it can check the answer (matches) and refresh after a failed attempt.
import { useState, useRef, useEffect } from "react";
import { generateCaptcha } from "../utils/authStorage.js";

export default function useCaptcha() {
  const [code, setCode] = useState(generateCaptcha);
  const [shaking, setShaking] = useState(false);
  const timerRef = useRef(null);

  const refresh = () => setCode(generateCaptcha());

  // Shake for 0.4s (same length as the CSS animation), then remove the class.
  const shake = () => {
    setShaking(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShaking(false), 400);
  };

  // Case-insensitive check, like the old code (input.toUpperCase() === code).
  const matches = (input) => input.trim().toUpperCase() === code;

  useEffect(() => () => clearTimeout(timerRef.current), []); // cleanup on unmount

  return { code, refresh, shake, shaking, matches };
}
