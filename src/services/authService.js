import * as authApi from "../api/authApi";

export const authenticate = (email, password) =>
  authApi.login(email, password);
