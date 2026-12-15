import { MARKET_DATE_FORMAT_OPTIONS, MARKET_DATE_LOCALE } from "@/constants/config";

// UTC keeps server and browser date formatting identical across time zones.
export function formatMarketEndDate(iso) {
  return new Intl.DateTimeFormat(MARKET_DATE_LOCALE, MARKET_DATE_FORMAT_OPTIONS).format(
    new Date(iso),
  );
}
