// The only file that reads environment variables. A value belongs in .env only when it
// differs per server; everything else that is fixed and public goes in the files beside this one.
// Next.js replaces these at build time, so each name must be written out in full.

/** Address of edge-v3-backend, without /api. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/** Public client ID from the thirdweb dashboard. */
export const THIRDWEB_CLIENT_ID = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;

/** Public number of the Telegram bot people sign in with. Its token is in the backend only. */
export const TELEGRAM_BOT_ID = process.env.NEXT_PUBLIC_TELEGRAM_BOT_ID;
