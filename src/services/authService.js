import { ApiError, apiRequest } from "@/lib/apiClient";

/** Step 1 of the wallet login: `{ nonce, message }`. The wallet signs `message` as it is. */
export function requestWalletMessage(walletAddress) {
  return apiRequest("/auth/wallet/nonce", {
    method: "POST",
    body: { walletAddress },
  });
}

/** Step 2: the backend checks the signature, sets the login cookie and returns the user. */
export async function verifyWalletSignature({
  walletAddress,
  nonce,
  signature,
}) {
  const { user } = await apiRequest("/auth/wallet/verify", {
    method: "POST",
    body: { walletAddress, nonce, signature },
  });
  return user;
}

/** Emails a 6-digit code to the address. The answer never says whether it has an account. */
export function requestEmailCode(email) {
  return apiRequest("/auth/email/code", { method: "POST", body: { email } });
}

/** Checks the code, sets the password, sets the login cookie and returns the user. */
export async function verifyEmailCode({ email, code, password }) {
  const { user } = await apiRequest("/auth/email/verify", {
    method: "POST",
    body: { email, code, password },
  });
  return user;
}

export async function loginWithEmail({ email, password }) {
  const { user } = await apiRequest("/auth/email/login", {
    method: "POST",
    body: { email, password },
  });
  return user;
}

/** `login` is Telegram's answer, unchanged. The backend checks it, sets the login cookie and returns the user. */
export async function verifyTelegramLogin(login) {
  const { user } = await apiRequest("/auth/telegram/verify", {
    method: "POST",
    body: { login },
  });
  return user;
}

/**
 * Same proof as verifyWalletSignature, but with the wallet thirdweb keeps for an X account. The
 * backend asks thirdweb whose it is, sets the login cookie and returns the user.
 */
export async function verifyXLogin({ walletAddress, nonce, signature }) {
  const { user } = await apiRequest("/auth/x/verify", {
    method: "POST",
    body: { walletAddress, nonce, signature },
  });
  return user;
}

/** The signed-in user, or null for a visitor who is not signed in. */
export async function fetchCurrentUser() {
  try {
    const { user } = await apiRequest("/auth/me");
    return user;
  } catch (error) {
    if (error instanceof ApiError && [401, 403].includes(error.status))
      return null;
    throw error;
  }
}

export function endSession() {
  return apiRequest("/auth/logout", { method: "POST" });
}
