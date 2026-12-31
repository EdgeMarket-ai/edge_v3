import { TELEGRAM_BOT_ID } from "@/config/env";

const SCRIPT_URL = "https://telegram.org/js/telegram-widget.js?22";
const LOAD_TIMEOUT_MS = 10_000;

/** Telegram's script did not load: no connection to Telegram, or something blocks it. */
export class TelegramUnreachableError extends Error {
  constructor() {
    super("Telegram's login script did not load");
    this.name = "TelegramUnreachableError";
    this.reason = "unreachable"; // key of TELEGRAM_LOGIN_ERRORS
  }
}

let loading = null;

function loadTelegram() {
  // Also true when it arrived after we had stopped waiting for it
  if (window.Telegram?.Login) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      loading = null; // the next try loads it again
      reject(new TelegramUnreachableError());
    };
    // Where Telegram is blocked the browser keeps waiting, so we decide when it takes too long
    const timer = setTimeout(fail, LOAD_TIMEOUT_MS);
    script.onload = () => {
      if (!window.Telegram?.Login) return fail();
      clearTimeout(timer);
      resolve();
    };
    script.onerror = fail;
    // Without data attributes it draws no button of its own: our modal has one
    script.async = true;
    script.src = SCRIPT_URL;
    document.head.append(script);
  });
  return loading;
}

/**
 * Loads Telegram's script ahead of the click. Without this Telegram's window can be
 * blocked, because browsers allow a new window only right after a click.
 */
export function preloadTelegram() {
  loadTelegram().catch(() => {}); // the real call reports the error
}

/**
 * Opens Telegram's own window, where the visitor agrees to sign in. Returns Telegram's signed
 * answer, or null when the window was closed. Send the answer to the backend unchanged: only
 * the backend can tell whether it is real.
 */
export async function openTelegramLogin() {
  if (!TELEGRAM_BOT_ID) throw new Error("NEXT_PUBLIC_TELEGRAM_BOT_ID is missing (see .env.example)");
  await loadTelegram();
  return new Promise((resolve) => {
    // "write" lets the bot send this person messages, as on the old site. They can say no.
    window.Telegram.Login.auth({ bot_id: TELEGRAM_BOT_ID, request_access: "write" }, (answer) => resolve(answer || null));
  });
}
