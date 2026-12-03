import { Link } from "react-router-dom";

function Login() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Login</h1>
      <p className="mt-2 max-w-xl text-slate-600">
        The login form arrives in a later lesson. This page is only a
        placeholder.
      </p>
      <p className="mt-6 text-sm text-slate-600">
        New here?{" "}
        <Link to="/register" className="font-semibold text-slate-900 underline">
          Create an account
        </Link>
      </p>
    </main>
  );
}

export default Login;
