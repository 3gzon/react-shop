import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import CartItem from "../components/CartItem";

function Cart({
  cart,
  currentUser,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
}) {
  const navigate = useNavigate();

  function handleCheckout() {
    if (cart.length === 0) {
      return;
    }

    if (!currentUser) {
      navigate("/login");
      return;
    }

    navigate("/checkout");
  }
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900">Cart</h1>
      {cart.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-slate-600">
          Your cart is empty.
        </p>
      ) : (
        <>
          <p className="mt-2 text-slate-600">
            {totalQuantity} {totalQuantity === 1 ? "item" : "items"} in your cart.
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:max-w-sm">
            <p className="text-lg font-bold text-slate-900">Subtotal: ${totalPrice}</p>
            <Button onClick={handleCheckout}>Checkout</Button>
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
      <Link
        to="/products"
        className="mt-6 inline-flex text-sm font-semibold text-slate-900 underline"
      >
        Continue Shopping
      </Link>
    </main>
  );
}

export default Cart;
