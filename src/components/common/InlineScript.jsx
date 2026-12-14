"use client";

// Renders an inline <script> that runs during HTML parsing (before first paint),
// without React's dev warning about script tags. Pattern from the Next.js guide
// "Preventing flash before hydration".
export default function InlineScript({ html }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
