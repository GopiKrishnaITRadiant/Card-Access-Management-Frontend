import axios from "axios";
import { authClient } from "./http";
import { sessionStore, type AuthUser } from "../auth/sessionStore";

type ApiEnvelope<T> = { data: T };
type AuthData = { accessToken: string; user: AuthUser };

export async function loginRequest(email: string, password: string) {
  const response = await authClient.post<ApiEnvelope<AuthData>>(
    "/api/auth/login",
    { email: email.trim(), password },
  );

  return response.data.data;
}

let refreshPromise: Promise<string> | null = null;

export function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = authClient
      .post<ApiEnvelope<AuthData>>("/api/auth/refresh")
      .then(({ data }) => {
        const auth = data.data;

        if (!auth?.accessToken || !auth.user) {
          throw new Error("Refresh response did not contain an access token and user.");
        }

        sessionStore.setSession(auth.accessToken, auth.user);
        return auth.accessToken;
      })
      .catch((error: unknown) => {
        // Log only diagnostic details in development; never log tokens.
        if (import.meta.env.DEV && axios.isAxiosError(error)) {
          console.error("Refresh request failed", {
            status: error.response?.status,
            message: error.response?.data?.message,
            traceId: error.response?.data?.traceId,
          });
        }

        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function logoutRequest(): Promise<void> {
  await authClient.post("/api/auth/logout");
}