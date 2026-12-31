import { useEffect, useRef, useState } from "react";
import { setSignedInUser } from "@/hooks/useSession";
import { ApiError } from "@/lib/apiClient";

function toErrorText(error, errors) {
  if (!(error instanceof ApiError)) return errors[error.reason] ?? errors.failed;
  if (error.status === 0) return errors.offline;
  if (error.status === 401) return errors.expired;
  if (error.status === 403) return errors.blocked;
  if (error.status === 429) return errors.tooMany;
  return errors.failed;
}

/**
 * A login that opens a window of another site (Telegram, X), for the modal that shows it.
 * `pending` is true while that window is open or the backend checks its answer, `error` is text
 * for the visitor. Closing the modal cancels a login that still waits for the window.
 *
 * `flow` is a constant outside the component:
 * - `name`: for the console.
 * - `preload()`: gets things ready when the modal opens, so the window opens right after the click.
 * - `getProof()`: opens the window. Returns what the backend needs, or null when it was closed.
 * - `verify(proof)`: sends that to the backend, which sets the login cookie. Returns the user.
 * - `errors`: the texts. An error with a `reason` gets the text of that name.
 *
 * Never log the proof: for a few minutes it is enough to sign in.
 */
export function useWindowAuth({ name, preload, getProof, verify, errors }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false); // state is too slow to stop a double click
  const modalOpen = useRef(false);

  useEffect(() => {
    modalOpen.current = true;
    preload();
    return () => {
      modalOpen.current = false;
    };
  }, [preload]);

  /** Runs the whole login. Returns the user, or null when it failed or was cancelled. */
  async function logIn() {
    if (busy.current) return null;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      console.log(`[${name}] 1/2 waiting for its window`);
      const proof = await getProof();
      if (!modalOpen.current) return null;
      if (!proof) {
        console.log(`[${name}] its window was closed`);
        setError(errors.cancelled);
        return null;
      }

      // The backend decides. What the window says is not proof of anything here.
      console.log(`[${name}] 2/2 the backend is checking the answer`);
      const user = await verify(proof);

      // The cookie is set now, so this also counts when the modal was closed meanwhile
      console.log(`[${name}] signed in as ${user.publicId}`);
      setSignedInUser(user);
      return user;
    } catch (loginError) {
      console.warn(`[${name}] sign-in stopped:`, loginError.message);
      setError(toErrorText(loginError, errors));
      return null;
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { pending, error, logIn };
}
