import { TELEGRAM_LOGIN_ERRORS } from "@/constants/connect";
import { useWindowAuth } from "@/hooks/useWindowAuth";
import { openTelegramLogin, preloadTelegram } from "@/lib/telegram";
import { verifyTelegramLogin } from "@/services/authService";

const TELEGRAM_FLOW = {
  name: "telegram",
  preload: preloadTelegram,
  getProof: openTelegramLogin,
  verify: verifyTelegramLogin,
  errors: TELEGRAM_LOGIN_ERRORS,
};

/** The Telegram login: `{ pending, error, logIn }`. */
export const useTelegramAuth = () => useWindowAuth(TELEGRAM_FLOW);
