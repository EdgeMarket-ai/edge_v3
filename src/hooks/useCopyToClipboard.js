import { useCallback, useEffect, useRef, useState } from "react";

/**
 * `copy(text)` puts text on the clipboard; `copied` is true for `resetMs`
 * afterwards (e.g. to show "Link copied").
 */
export function useCopyToClipboard(resetMs) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetMs);
    },
    [resetMs],
  );

  return [copied, copy];
}
