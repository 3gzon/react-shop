import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16">
      <p className="text-sm font-medium text-blue-700">Unity Tech Hub</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Gear for class and projects
      </h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600">
        Browse headphones, keyboards, and other study tools in the React Shop.
      </p>
      <Link
        to="/products"
        className="mt-8 inline-flex w-fit rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
      >
        Shop Now
      </Link>
    </main>
  );
}

export default Home;
