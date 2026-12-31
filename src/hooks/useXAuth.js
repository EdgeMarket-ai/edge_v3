import { X_LOGIN_ERRORS } from "@/constants/connect";
import { useWindowAuth } from "@/hooks/useWindowAuth";
import { connectX, preloadX } from "@/lib/thirdweb";
import { requestWalletMessage, verifyXLogin } from "@/services/authService";

/** Signs in at X, then signs our message with the wallet thirdweb keeps for that X account. */
async function getXProof() {
  const wallet = await connectX();
  if (!wallet) return null;
  try {
    const { nonce, message } = await requestWalletMessage(wallet.address);
    // Nobody sees this one: thirdweb signs without asking
    const signature = await wallet.signMessage(message);
    return { walletAddress: wallet.address, nonce, signature };
  } finally {
    // The wallet was only the proof. Our own cookie keeps the visitor signed in.
    await wallet.disconnect().catch(() => {});
  }
}

const X_FLOW = {
  name: "x",
  preload: preloadX,
  getProof: getXProof,
  verify: verifyXLogin,
  errors: X_LOGIN_ERRORS,
};

/** The X login: `{ pending, error, logIn }`. */
export const useXAuth = () => useWindowAuth(X_FLOW);
