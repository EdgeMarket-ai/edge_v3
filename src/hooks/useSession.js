import { useEffect, useSyncExternalStore } from "react";
import { endSession, fetchCurrentUser } from "@/services/authService";

// Every page has its own Navbar, so the session lives outside React: moving to
// another page keeps the user and does not ask the backend again.
const INITIAL_SESSION = {
  user: null, // the signed-in user as the backend sends it, or null
  checking: true, // after a page load, until the backend has said who this is
};
let session = INITIAL_SESSION;
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setUser(nextUser) {
  session = { user: nextUser, checking: false };
  listeners.forEach((listener) => listener());
}

let sessionRequested = false;
let loggingOut = false;
// What to do after signing out, e.g. disconnect the wallet. Set by the login that was used.
let afterLogout = null;

/** Called by each way to sign in once the backend has set the login cookie. */
export function setSignedInUser(nextUser, { onLogout = null } = {}) {
  afterLogout = onLogout;
  setUser(nextUser);
}

/** Restores the login after a page load. Asks the backend once per load, whoever calls it. */
async function restoreSession() {
  if (sessionRequested) return;
  sessionRequested = true;
  try {
    const savedUser = await fetchCurrentUser();
    console.log(savedUser ? `[session] restored for ${savedUser.publicId}` : "[session] none");
    // A login that finished while we waited is newer than this answer
    setUser(session.user ?? savedUser);
  } catch (error) {
    // A warning, not an error: the page works without a login, e.g. while the backend is starting
    console.warn("[session] could not restore it:", error.message);
    setUser(session.user);
  }
}

/** Ends the session in the backend first: only the backend can remove the cookie. */
async function logout() {
  if (loggingOut || !session.user) return;
  loggingOut = true;
  try {
    await endSession();
    setUser(null);
    console.log("[session] signed out");
    await afterLogout?.();
    afterLogout = null;
  } catch (error) {
    console.error("[session] signing out failed:", error.message);
  } finally {
    loggingOut = false;
  }
}

/** Who is signed in, however they signed in, whether that is still being checked, and the way to sign out. */
export function useSession() {
  const { user, checking } = useSyncExternalStore(
    subscribe,
    () => session,
    () => INITIAL_SESSION,
  );

  useEffect(() => {
    restoreSession();
  }, []);

  return { user, checking, logout };
}
