import { useEffect } from "react";

/**
 * While `active`, the page behind an overlay (the hamburger drawer, a modal) can't
 * scroll. Hiding the page's scrollbar frees its width; --scroll-lock-gap
 * (globals.css) hands that width to the page and the fixed bottom tab bar, so
 * neither shifts sideways.
 */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const { overflow } = document.body.style;
    // Fractional (scrollbars can be 15.2px wide), so nothing moves even a sub-pixel
    const scrollbarWidth = window.innerWidth - root.getBoundingClientRect().width;
    document.body.style.overflow = "hidden";
    root.style.setProperty("--scroll-lock-gap", `${scrollbarWidth}px`);
    return () => {
      document.body.style.overflow = overflow;
      root.style.removeProperty("--scroll-lock-gap");
    };
  }, [active]);
}
