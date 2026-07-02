import { getAuthToken, getAuthUser, clearAuthSession } from "../utils/authStorage";

export const useAuth = () => {
  const token = getAuthToken();
  const user = getAuthUser();

  return {
    isAuthenticated: Boolean(token),
    token,
    user,
    logout: clearAuthSession,
  };
};
