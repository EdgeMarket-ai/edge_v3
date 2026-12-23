import { useCallback, useLayoutEffect, useRef } from "react";

// Where the pill was when the last nav bar went away (each page renders its own
// Navbar), so the next one can carry on sliding from there instead of jumping
let lastPill = null;

function rectIn(container, element) {
  const box = container.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  return { x: rect.left - box.left - container.clientLeft, width: rect.width };
}

/**
 * A highlight that slides between the items of a group (the top bar's page
 * links). Put `containerRef` on the group (positioned), `pillRef` on an absolute
 * pill inside it and `data-pill-item` on each item. `activeIndex` is the current
 * item (-1 for none); `moveTo(index)` slides there straight away, e.g. on click
 * while the next page loads. Positions are set on the DOM directly, so no state
 * changes and no re-renders.
 */
export function useSlidingPill(activeIndex) {
  const containerRef = useRef(null);
  const pillRef = useRef(null);

  const place = useCallback((index, animate) => {
    const container = containerRef.current;
    const pill = pillRef.current;
    if (!container || !pill) return;
    const target = container.querySelectorAll("[data-pill-item]")[index];
    if (!target) {
      pill.style.opacity = "0";
      return;
    }
    const { x, width } = rectIn(container, target);
    const wasHidden = pill.style.opacity !== "1";
    // Coming from nowhere (no pill shown yet): appear in place, then fade in
    pill.style.transition = animate && !wasHidden ? "" : "none";
    pill.style.width = `${width}px`;
    pill.style.transform = `translateX(${x}px)`;
    if (pill.style.transition === "none") {
      void pill.offsetWidth; // apply the jump before turning transitions back on
      pill.style.transition = "";
    }
    pill.style.opacity = "1";
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    if (!container || !pill) return undefined;

    // Start where the previous nav bar's pill was (mid-slide too), then slide on
    if (lastPill && activeIndex >= 0) {
      pill.style.transition = "none";
      pill.style.width = `${lastPill.width}px`;
      pill.style.transform = `translateX(${lastPill.x}px)`;
      pill.style.opacity = "1";
      void pill.offsetWidth;
      pill.style.transition = "";
      place(activeIndex, true);
    } else {
      place(activeIndex, false);
    }

    const observer = new ResizeObserver(() => place(activeIndex, false));
    observer.observe(container);
    return () => {
      observer.disconnect();
      const rect = pill.style.opacity === "1" ? rectIn(container, pill) : null;
      lastPill = rect?.width ? rect : null;
    };
  }, [activeIndex, place]);

  const moveTo = useCallback((index) => place(index, true), [place]);
  return { containerRef, pillRef, moveTo };
}
