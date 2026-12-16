import {
  MARKET_DATE_FORMAT_OPTIONS,
  MARKET_EVENT_DATE_FORMAT_OPTIONS,
  MARKET_LONG_DATE_FORMAT_OPTIONS,
  MARKET_DATE_LOCALE,
  MARKET_SHORT_DATE_LOCALE,
} from "@/constants/config";

// UTC keeps server and browser date formatting identical across time zones.
export function formatMarketEndDate(iso) {
  return new Intl.DateTimeFormat(MARKET_DATE_LOCALE, MARKET_DATE_FORMAT_OPTIONS).format(
    new Date(iso),
  );
}

// "Nov 13", for the meta row on mobile market cards.
export function formatMarketShortDate(iso) {
  return new Intl.DateTimeFormat(MARKET_SHORT_DATE_LOCALE, MARKET_DATE_FORMAT_OPTIONS).format(
    new Date(iso),
  );
}

// "Thu, Nov 13, 2026", for the event date on the market page.
export function formatMarketEventDate(iso) {
  return new Intl.DateTimeFormat(MARKET_SHORT_DATE_LOCALE, MARKET_EVENT_DATE_FORMAT_OPTIONS).format(
    new Date(iso),
  );
}

// "Nov 13, 2026", for the Validate Outcome question and Market Info.
export function formatMarketLongDate(iso) {
  return new Intl.DateTimeFormat(MARKET_SHORT_DATE_LOCALE, MARKET_LONG_DATE_FORMAT_OPTIONS).format(
    new Date(iso),
  );
}
