import type Lenis from 'lenis';

/* Shared handle to the active Lenis instance so imperative scrolling
   (scroll-to-top button, guided tour) can drive the same smoothing pipeline
   instead of fighting it with raw window.scrollTo calls. */

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/* Jump to an absolute Y position immediately, bypassing the smoothing tween.
   Used by the guided tour which animates scroll itself, frame by frame. */
export function scrollToInstant(y: number) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(y, { immediate: true, force: true });
    return;
  }
  window.scrollTo(0, y);
}

/* Smoothly glide to an absolute Y position (defaults to the top). */
export function scrollToSmooth(y = 0) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.2 });
    return;
  }
  window.scrollTo({ top: y, behavior: 'smooth' });
}
