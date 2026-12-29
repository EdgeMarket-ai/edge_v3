import { API_URL } from "@/config/env";

const TIMEOUT_MS = 15_000;

/** An answer from the API that is not a success. `status` is 0 when no answer came at all. */
export class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

/**
 * Every request to the backend goes through here. `path` starts after /api,
 * e.g. apiRequest("/auth/me"). Returns the JSON answer or throws an ApiError.
 */
export async function apiRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      method,
      // Sends the login cookie along. The page itself cannot read that cookie.
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(0, "Could not reach the server");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, data?.message ?? "Something went wrong", data?.errors);
  }
  return data;
}
