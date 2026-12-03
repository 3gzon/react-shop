import { Link } from "react-router-dom";

function Cart() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Cart</h1>
      <p className="mt-2 max-w-xl text-slate-600">
        Your cart is empty for now. Adding products comes in a later lesson.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex text-sm font-semibold text-slate-900 underline"
      >
        Browse products
      </Link>
    </main>
  );
}

export default Cart;
