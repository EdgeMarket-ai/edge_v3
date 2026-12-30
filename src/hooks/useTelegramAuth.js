import { useEffect, useRef, useState } from "react";
import { TELEGRAM_LOGIN_ERRORS } from "@/constants/connect";
import { setSignedInUser } from "@/hooks/useSession";
import { ApiError } from "@/lib/apiClient";
import { TelegramUnreachableError, openTelegramLogin, preloadTelegram } from "@/lib/telegram";
import { verifyTelegramLogin } from "@/services/authService";

// Never log Telegram's answer: for a few minutes it is enough to sign in.

function toErrorText(error) {
  if (error instanceof TelegramUnreachableError) return TELEGRAM_LOGIN_ERRORS.unreachable;
  if (!(error instanceof ApiError)) return TELEGRAM_LOGIN_ERRORS.failed;
  if (error.status === 0) return TELEGRAM_LOGIN_ERRORS.offline;
  if (error.status === 401) return TELEGRAM_LOGIN_ERRORS.expired;
  if (error.status === 403) return TELEGRAM_LOGIN_ERRORS.blocked;
  if (error.status === 429) return TELEGRAM_LOGIN_ERRORS.tooMany;
  return TELEGRAM_LOGIN_ERRORS.failed;
}

/**
 * The Telegram login, for the modal that shows it. `pending` is true while Telegram's window is
 * open or the backend checks the answer, `error` is text for the visitor.
 * Closing the modal cancels a login that still waits for Telegram.
 */
export function useTelegramAuth() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false); // state is too slow to stop a double click
  const modalOpen = useRef(false);

  useEffect(() => {
    modalOpen.current = true;
    preloadTelegram();
    return () => {
      modalOpen.current = false;
    };
  }, []);

  /** Runs the whole login. Returns the user, or null when it failed or was cancelled. */
  async function logIn() {
    if (busy.current) return null;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      console.log("[telegram] 1/2 waiting for Telegram's window");
      const answer = await openTelegramLogin();
      if (!modalOpen.current) return null;
      if (!answer) {
        console.log("[telegram] its window was closed");
        setError(TELEGRAM_LOGIN_ERRORS.cancelled);
        return null;
      }

      // The backend decides. What this answer says is not proof of anything here.
      console.log("[telegram] 2/2 the backend is checking the answer");
      const user = await verifyTelegramLogin(answer);

      // The cookie is set now, so this also counts when the modal was closed meanwhile
      console.log(`[telegram] signed in as ${user.publicId}`);
      setSignedInUser(user);
      return user;
    } catch (loginError) {
      console.warn("[telegram] sign-in stopped:", loginError.message);
      setError(toErrorText(loginError));
      return null;
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { pending, error, logIn };
}
