import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

function Login({ currentUser, handleLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      navigate("/products");
    }
  }, [currentUser]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:3001/users?email=${encodeURIComponent(normalizedEmail)}`,
      );

      if (!response.ok) {
        throw new Error("Could not sign in.");
      }

      const users = await response.json();
      const matchingUser = users.find((user) => user.email === normalizedEmail);

      if (!matchingUser || matchingUser.password !== password) {
        setError("Incorrect email or password.");
        return;
      }

      handleLogin({
        id: matchingUser.id,
        name: matchingUser.name,
        email: matchingUser.email,
      });
      navigate("/products");
    } catch (requestError) {
      setError(requestError.message || "Could not sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6"
      >
        <h1 className="text-2xl font-bold text-slate-900">Login</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in with the email and password from registration.
        </p>
        {error ? (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-4">
          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="ada@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </Button>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          New here?{" "}
          <Link to="/register" className="font-semibold text-slate-900 underline">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
