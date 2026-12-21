/** Garde le doigt « accroché » à l'élément pendant un glissé. Sans effet si le pointeur a déjà disparu. */
export function capturePointer(event) {
  try {
    event.currentTarget.setPointerCapture?.(event.pointerId);
  } catch {
    /* pointeur déjà relâché : rien à capturer */
  }
}
