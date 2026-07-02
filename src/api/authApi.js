import { delay } from "../utils/apiUtils";
import { users } from "../mocks/users";

/** POST /login */
export const login = async (email, password) => {
  await delay(700);

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    token: user.token,
  };

  return {
    success: true,
    token: user.token,
    user: safeUser,
  };
};
