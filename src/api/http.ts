import axios, {
  AxiosHeaders,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { sessionStore } from "../auth/sessionStore";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const authClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 15_000,
});

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 15_000,
});

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export function installAuthInterceptors(
  refreshAccessToken: () => Promise<string>,
) {
  const requestId = apiClient.interceptors.request.use((config) => {
    const token = sessionStore.getSnapshot().accessToken;

    config.headers = AxiosHeaders.from(config.headers);

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    } else {
      config.headers.delete("Authorization");
    }

    return config;
  });

  const responseId = apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const request = error.config as RetryConfig | undefined;

      if (error.response?.status !== 401 || !request || request._retry) {
        return Promise.reject(error);
      }

      request._retry = true;

      try {
        const token = await refreshAccessToken();

        request.headers = AxiosHeaders.from(request.headers);
        request.headers.set("Authorization", `Bearer ${token}`);

        return apiClient(request);
      } catch (refreshError) {
        sessionStore.clear();
        return Promise.reject(refreshError);
      }
    },
  );

  return () => {
    apiClient.interceptors.request.eject(requestId);
    apiClient.interceptors.response.eject(responseId);
  };
}