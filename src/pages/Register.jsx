import { Link } from "react-router-dom";

function Register() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Register</h1>
      <p className="mt-2 max-w-xl text-slate-600">
        Account registration is not built yet. This page is only a placeholder.
      </p>
      <p className="mt-6 text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-slate-900 underline">
          Log in
        </Link>
      </p>
    </main>
  );
}

export default Register;
