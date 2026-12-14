import { flushSync } from "react-dom";

// anime le déplacement d'une carte quand le navigateur le permet
export function withViewTransition(update: () => void) {
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!document.startViewTransition || reducedMotion) return update();

  document.startViewTransition(() => flushSync(update));
}
