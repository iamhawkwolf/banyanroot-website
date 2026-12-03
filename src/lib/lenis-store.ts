import type Lenis from "lenis";

let instance: Lenis | null = null;
const listeners = new Set<(l: Lenis | null) => void>();
export const getLenis = () => instance;
export const setLenis = (l: Lenis | null) => {
  instance = l;
  listeners.forEach((cb) => cb(l));
};
/** Calls back now (if Lenis is already running) and whenever it starts or stops. */
export function subscribeLenis(cb: (l: Lenis | null) => void): () => void {
  listeners.add(cb);
  if (instance) cb(instance);
  return () => {
    listeners.delete(cb);
  };
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Jumps to an element by id: smooth with Lenis, native otherwise. Moves focus there for keyboard and screen-reader users. */
export function scrollToId(id: string, offset = -72) {
  const el = document.getElementById(id);
  if (!el) return false;
  const lenis = getLenis();
  if (lenis) {
    // Layout can still be settling (the pinned section replaces the stacked one just after load),
    // so when the glide ends, check we really arrived and glide again if the target moved.
    let retries = 2;
    const glide = () =>
      lenis.scrollTo(el, {
        offset,
        duration: 1.3,
        onComplete: () => {
          const missed = Math.abs(el.getBoundingClientRect().top + offset);
          const atEnd = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
          if (missed > 8 && !atEnd && retries-- > 0) glide();
        },
      });
    glide();
  } else el.scrollIntoView({ block: "start" });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  return true;
}
