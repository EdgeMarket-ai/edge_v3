export const APP_METADATA = {
  title: "Edge Market",
  description: "Explore prediction markets on real world events, crypto, sports and more.",
};

export const MARKET_DATE_LOCALE = "en-GB";
// Mobile market cards show the date month first ("Nov 13")
export const MARKET_SHORT_DATE_LOCALE = "en-US";

export const MARKET_DATE_FORMAT_OPTIONS = {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
};

// Match Tailwind's breakpoints so JS layout switches line up with the CSS ones.
export const MEDIA_QUERIES = {
  mdUp: "(min-width: 48rem)",
};
