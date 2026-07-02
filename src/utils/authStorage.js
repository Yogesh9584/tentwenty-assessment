import { AUTH_STORAGE_KEYS } from "../constants/auth";

export const setAuthSession = (token, user) => {
  sessionStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, token);
  sessionStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(user));
};

export const getAuthToken = () =>
  sessionStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);

export const getAuthUser = () => {
  const raw = sessionStorage.getItem(AUTH_STORAGE_KEYS.USER);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const clearAuthSession = () => {
  sessionStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  sessionStorage.removeItem(AUTH_STORAGE_KEYS.USER);
};

export const isAuthenticated = () => Boolean(getAuthToken());
