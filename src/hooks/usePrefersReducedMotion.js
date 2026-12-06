// True if the visitor asked their OS for less animation.
// Read once per component mount, like the old code read it once per page load.
import { useState } from "react";

export default function usePrefersReducedMotion() {
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduced;
}
