/** Petite vibration sur les téléphones qui le permettent (Android). */
export function buzz(pattern) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* non pris en charge */
  }
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

/** Relance une animation CSS même si la classe est déjà présente. */
export function replayAnimation(element, className) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}
