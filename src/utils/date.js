import {
  MARKET_DATE_FORMAT_OPTIONS,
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
