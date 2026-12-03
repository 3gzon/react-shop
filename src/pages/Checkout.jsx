import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";

const shippingCost = 5;

function Checkout({ currentUser, cart, clearCart }) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const total = subtotal + shippingCost;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    const customer = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
    };

    const hasEmptyField = Object.values(customer).some((value) => value === "");

    if (hasEmptyField) {
      setError("Please fill in all fields.");
      return;
    }

    const order = {
      userId: currentUser.id,
      customer,
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping: shippingCost,
      total,
      status: "pending",
      paymentMethod: "cash_on_delivery",
      createdAt: new Date().toISOString(),
    };

    try {
      setIsSubmitting(true);

      const response = await fetch("http://localhost:3001/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        throw new Error("Could not place the order.");
      }

      const savedOrder = await response.json();
      setCompletedOrder(savedOrder);
      clearCart();
    } catch (requestError) {
      setError("Could not place the order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (completedOrder) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900">Order placed</h1>
        <p className="mt-4 text-slate-700">
          Your order number is <span className="font-semibold">{completedOrder.id}</span>.
        </p>
        <p className="mt-2 text-slate-600">
          Payment method: Cash on Delivery. The order status is pending.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex text-sm font-semibold text-slate-900 underline"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-slate-600">
          Your cart is empty. Add a product before checking out.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex text-sm font-semibold text-slate-900 underline"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4"
        >
          <h2 className="text-lg font-bold text-slate-900">Delivery details</h2>
          <Input
            id="full-name"
            label="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="phone"
            label="Phone number"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <Input
            id="address"
            label="Address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />
          <Input
            id="city"
            label="City"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
          <Input
            id="postal-code"
            label="Postal code"
            value={postalCode}
            onChange={(event) => setPostalCode(event.target.value)}
          />
          <p className="text-sm text-slate-700">Payment method: Cash on Delivery</p>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Placing order..." : "Place Order"}
          </Button>
        </form>
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {cart.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-4 text-sm">
                <span>
                  {item.title}
                  <span className="block text-slate-500">Quantity: {item.quantity}</span>
                </span>
                <span className="font-semibold">€{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 text-sm">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>€{subtotal}</span>
            </p>
            <p className="flex justify-between">
              <span>Shipping</span>
              <span>€{shippingCost}</span>
            </p>
            <p className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span>€{total}</span>
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
