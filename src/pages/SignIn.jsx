import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Checkbox from "../components/common/Checkbox";
import { authenticate } from "../services/authService";
import { setAuthSession } from "../utils/authStorage";
import { ROUTES } from "../constants/routes";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await authenticate(email, password);
      setAuthSession(res.token, res.user);
      navigate(ROUTES.TIMESHEETS);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-2">
      <div className="flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-[420px] space-y-6"
        >
          <div>
            <h1 className="text-xl font-bold">
              Welcome Back
            </h1>
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Checkbox label="Remember Me" />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>
      </div>

      <div className="bg-primary-600 flex flex-col justify-center px-20 text-white">
        <h1 className="text-4xl font-medium">
          ticktock
        </h1>

        <p className="mt-6 leading-8 opacity-90">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Asperiores voluptates libero neque. Cumque, omnis natus.
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>
  );
};

export default SignIn;
