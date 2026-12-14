import { useEffect, useRef } from "react";

// raccourcis globaux, ignorés pendant la saisie et dans les modales
export function useShortcuts(shortcuts: Record<string, () => void>) {
  const latest = useRef(shortcuts);
  useEffect(() => {
    latest.current = shortcuts;
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input, textarea, select, dialog, [contenteditable]")
      ) {
        return;
      }
      const run = latest.current[event.key.toLowerCase()];
      if (!run) return;
      // sinon la touche finit tapée dans le champ qui vient de prendre le focus
      event.preventDefault();
      run();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
