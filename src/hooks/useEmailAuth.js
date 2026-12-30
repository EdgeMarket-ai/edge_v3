import { useRef, useState } from "react";
import { EMAIL_LOGIN_ERRORS } from "@/constants/connect";
import { setSignedInUser } from "@/hooks/useSession";
import { ApiError } from "@/lib/apiClient";
import { loginWithEmail, requestEmailCode, verifyEmailCode } from "@/services/authService";

// Never log a code, a password or a full email address.

function toErrorText(error, unauthorizedText) {
  if (!(error instanceof ApiError)) return EMAIL_LOGIN_ERRORS.failed;
  if (error.status === 0) return EMAIL_LOGIN_ERRORS.offline;
  if (error.status === 400) return EMAIL_LOGIN_ERRORS.invalid;
  if (error.status === 401) return unauthorizedText;
  if (error.status === 403) return EMAIL_LOGIN_ERRORS.blocked;
  if (error.status === 429) return EMAIL_LOGIN_ERRORS.tooMany;
  if (error.status === 502) return EMAIL_LOGIN_ERRORS.notSent;
  return EMAIL_LOGIN_ERRORS.failed;
}

/**
 * The email login. `pending` is true while the backend works and `error` is text for the
 * visitor. A new account and a forgotten password are the same two steps: sendCode, then
 * verifyCode with the password to set.
 */
export function useEmailAuth() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false); // state is too slow to stop a double click

  // Runs one request. Returns its result, or null when it failed.
  async function run(request, unauthorizedText) {
    if (busy.current) return null;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      return await request();
    } catch (requestError) {
      console.warn("[email] request refused:", requestError.message);
      setError(toErrorText(requestError, unauthorizedText));
      return null;
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  // The cookie is set as soon as the backend agrees, so this also counts when the modal was closed meanwhile
  function signIn(request, unauthorizedText) {
    return run(async () => {
      const user = await request();
      console.log(`[email] signed in as ${user.publicId}`);
      setSignedInUser(user);
      return user;
    }, unauthorizedText);
  }

  return {
    pending,
    error,
    clearError: () => setError(""),
    /** Emails a code. Returns true when it was sent. */
    sendCode: async (email) => (await run(() => requestEmailCode(email), EMAIL_LOGIN_ERRORS.failed)) !== null,
    /** Both return the signed-in user, or null. */
    verifyCode: (details) => signIn(() => verifyEmailCode(details), EMAIL_LOGIN_ERRORS.wrongCode),
    logIn: (details) => signIn(() => loginWithEmail(details), EMAIL_LOGIN_ERRORS.wrongPassword),
  };
}
