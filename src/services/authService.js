import { ApiError, apiRequest } from "@/lib/apiClient";

/** Step 1 of the wallet login: `{ nonce, message }`. The wallet signs `message` as it is. */
export function requestWalletMessage(walletAddress) {
  return apiRequest("/auth/wallet/nonce", { method: "POST", body: { walletAddress } });
}

/** Step 2: the backend checks the signature, sets the login cookie and returns the user. */
export async function verifyWalletSignature({ walletAddress, nonce, signature }) {
  const { user } = await apiRequest("/auth/wallet/verify", {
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
    // 401 is the normal answer for a visitor, 403 for a blocked account
    if (error instanceof ApiError && [401, 403].includes(error.status)) return null;
    throw error;
  }
}

export function endSession() {
  return apiRequest("/auth/logout", { method: "POST" });
}
