import { flushSync } from "react-dom";

// fait glisser la carte vers sa colonne quand le navigateur sait le faire
export function withViewTransition(update: () => void) {
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!document.startViewTransition || reducedMotion) return update();

  // flushSync : React doit avoir fini son rendu avant la capture
  document.startViewTransition(() => flushSync(update));
}
