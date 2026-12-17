// src/services/adminApi.ts
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const adminApi = axios.create({
  baseURL: API_URL,
  withCredentials: true, // send/receive the httpOnly admin cookies
});

// The store registers a callback here, so this file never imports the store
// (that would create a circular import).
let onSessionExpired: (() => void) | null = null;

export function registerSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler;
}

// Auth endpoints must never trigger the refresh-and-retry logic.
const AUTH_PATHS = [
  "/admin/auth/login",
  "/admin/auth/refresh",
  "/admin/auth/logout",
];

// One shared refresh request, even if several calls fail with 401 at once.
let refreshPromise: Promise<void> | null = null;

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

adminApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined;
    const url = original?.url ?? "";

    const shouldTryRefresh =
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !AUTH_PATHS.some((path) => url.includes(path));

    if (!shouldTryRefresh || !original) {
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      refreshPromise ??= adminApi
        .post("/admin/auth/refresh")
        .then(() => undefined)
        .finally(() => {
          refreshPromise = null;
        });

      await refreshPromise;
      return adminApi(original); // retry the original request once
    } catch (refreshError) {
      onSessionExpired?.();
      return Promise.reject(refreshError);
    }
  }
);

export default adminApi;