import { useEffect, useSyncExternalStore } from "react";
import { WALLET_LOGIN_ERRORS, WALLET_OPTIONS } from "@/constants/connect";
import { ApiError } from "@/lib/apiClient";
import { WalletCancelledError, connectWallet } from "@/lib/thirdweb";
import {
  endSession,
  fetchCurrentUser,
  requestWalletMessage,
  verifyWalletSignature,
} from "@/services/authService";

// Every page has its own Navbar, so the login lives outside React: moving to
// another page keeps the user and does not ask the backend again.
const INITIAL_STATE = {
  user: null, // the signed-in user as the backend sends it, or null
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

// The connected wallet, kept to disconnect it on logout. Null after a page reload.
let activeWallet = null;
// Number of the newest login. A login with an older number was cancelled.
let currentAttempt = 0;
let sessionRequested = false;
let loggingOut = false;

// 0x1234...abcd, so full addresses do not end up in the console
const shortAddress = (address) => `${address.slice(0, 6)}...${address.slice(-4)}`;

/** Restores the login after a page load. Asks the backend once per load, whoever calls it. */
async function restoreSession() {
  if (sessionRequested) return;
  sessionRequested = true;
  try {
    const user = await fetchCurrentUser();
    console.log(user ? `[wallet] session restored for ${user.publicId}` : "[wallet] no session");
    // A login that finished while we waited is newer than this answer
    if (user && !state.user) setState({ user });
  } catch (error) {
    // A warning, not an error: the page works without a login, e.g. while the backend is starting
    console.warn("[wallet] could not restore the session:", error.message);
  }
}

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
    activeWallet = wallet;
    console.log(`[wallet] signed in as ${user.publicId}`);
    setState({ user, pendingWallet: null, error: null });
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

/** Ends the session in the backend first: only the backend can remove the cookie. */
async function logout() {
  if (loggingOut || !state.user) return;
  loggingOut = true;
  try {
    await endSession();
    setState({ user: null });
    console.log("[wallet] signed out");
    await activeWallet?.disconnect();
    activeWallet = null;
  } catch (error) {
    console.error("[wallet] signing out failed:", error.message);
  } finally {
    loggingOut = false;
  }
}

/** The wallet login: who is signed in, and the actions to sign in and out. */
export function useWalletAuth() {
  const { user, pendingWallet, error } = useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL_STATE,
  );

  useEffect(() => {
    restoreSession();
  }, []);

  return { user, pendingWallet, error, login, cancelLogin, logout };
}
