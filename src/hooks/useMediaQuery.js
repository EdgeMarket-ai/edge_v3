import { useCallback, useSyncExternalStore } from "react";

/**
 * Returns whether `query` (a CSS media query) matches, and re-renders when that
 * changes. Always false on the server, so only use it for content rendered after
 * hydration.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener("change", onChange);
      return () => mediaQueryList.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
