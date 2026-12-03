import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">
        That address is not part of React Shop.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex text-sm font-semibold text-slate-900 underline"
      >
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
