import { useSyncExternalStore } from "react";
import { WALLET_LOGIN_ERRORS, WALLET_OPTIONS } from "@/constants/connect";
import { setSignedInUser } from "@/hooks/useSession";
import { ApiError } from "@/lib/apiClient";
import { WalletCancelledError, connectWallet } from "@/lib/thirdweb";
import { requestWalletMessage, verifyWalletSignature } from "@/services/authService";
import { shortAddress } from "@/utils/account";

// Outside React, so a login that is waiting for the wallet survives moving to another page
const INITIAL_STATE = {
  pendingWallet: null, // id of the WALLET_OPTIONS entry that is signing in
  error: null, // text for the visitor when signing in failed
};
let state = INITIAL_STATE;
const listeners = new Set();

function setState(changes) {
  state = { ...state, ...changes };
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Number of the newest login. A login with an older number was cancelled.
let currentAttempt = 0;

function toErrorText(error) {
  if (error instanceof ApiError) {
    if (error.status === 0) return WALLET_LOGIN_ERRORS.offline;
    if (error.status === 400) return WALLET_LOGIN_ERRORS.unsupported;
    if (error.status === 403) return WALLET_LOGIN_ERRORS.blocked;
    if (error.status === 429) return WALLET_LOGIN_ERRORS.tooMany;
    return WALLET_LOGIN_ERRORS.failed;
  }
  // Standard wallet error codes: 4001 = the user said no, -32002 = a request is already open
  const code = error?.code ?? error?.cause?.code;
  if (code === 4001 || /reject|denied|cancel/i.test(error?.message ?? "")) return WALLET_LOGIN_ERRORS.rejected;
  if (code === -32002) return WALLET_LOGIN_ERRORS.alreadyOpen;
  return WALLET_LOGIN_ERRORS.failed;
}

/** Runs the whole wallet login. Returns the user, or null when it failed or was cancelled. */
async function login(walletId) {
  if (state.pendingWallet) return null; // one login at a time
  const attempt = ++currentAttempt;
  const isCancelled = () => attempt !== currentAttempt;
  const { thirdwebId } = WALLET_OPTIONS.find(({ id }) => id === walletId);

  setState({ pendingWallet: walletId, error: null });
  let wallet = null;
  try {
    console.log(`[wallet] 1/4 connecting ${walletId}`);
    wallet = await connectWallet(thirdwebId);
    if (isCancelled()) return null;

    // Short, so full addresses do not end up in the console
    console.log(`[wallet] 2/4 connected ${shortAddress(wallet.address)}, asking the backend for a message`);
    const { nonce, message } = await requestWalletMessage(wallet.address);
    if (isCancelled()) return null;

    // Free: a signature is not a transaction
    console.log("[wallet] 3/4 waiting for the signature");
    const signature = await wallet.signMessage(message);
    if (isCancelled()) return null;

    // The backend decides. What the wallet says here is not proof of anything.
    console.log("[wallet] 4/4 signed, the backend is checking it");
    const user = await verifyWalletSignature({ walletAddress: wallet.address, nonce, signature });

    // The cookie is set now, so from here the visitor is signed in even if they just pressed cancel
    console.log(`[wallet] signed in as ${user.publicId}`);
    const connectedWallet = wallet;
    setSignedInUser(user, { onLogout: () => connectedWallet.disconnect() });
    setState({ pendingWallet: null, error: null });
    return user;
  } catch (error) {
    if (isCancelled()) return null;
    console.warn("[wallet] sign-in stopped:", error?.message ?? error);
    setState({
      pendingWallet: null,
      error: error instanceof WalletCancelledError ? null : toErrorText(error),
    });
    return null;
  }
}

/** Forgets a login that is waiting for the wallet, and any error text. */
function cancelLogin() {
  if (state.pendingWallet) console.log("[wallet] sign-in cancelled");
  currentAttempt += 1;
  setState({ pendingWallet: null, error: null });
}

/** The wallet login: its state and the actions to start and cancel it. useSession has the user. */
export function useWalletAuth() {
  const { pendingWallet, error } = useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL_STATE,
  );

  return { pendingWallet, error, login, cancelLogin };
}
