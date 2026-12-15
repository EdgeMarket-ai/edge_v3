import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns false on SSR and true after hydration on the client.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
