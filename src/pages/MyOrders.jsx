import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function formatOrderDate(createdAt) {
  return new Date(createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatPaymentMethod(paymentMethod) {
  if (paymentMethod === "cash_on_delivery") {
    return "Cash on Delivery";
  }

  return paymentMethod;
}

function statusBadge(status) {
  if (status === "cancelled") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
  }

  return "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
}

function MyOrders({ currentUser }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`http://localhost:3001/orders?userId=${currentUser.id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load orders.");
        }
        return response.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((requestError) => {
        setOrders([]);
        setError(requestError.message);
        setLoading(false);
      });
  }, [currentUser.id]);

  function handleCancel(orderId) {
    const confirmed = window.confirm("Cancel this order?");

    if (!confirmed) {
      return;
    }

    setActionError("");
    setUpdatingOrderId(orderId);

    fetch(`http://localhost:3001/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not cancel the order.");
        }
        return response.json();
      })
      .then((savedOrder) => {
        setOrders((currentOrders) =>
          currentOrders.map((order) =>
            order.id === savedOrder.id ? savedOrder : order,
          ),
        );
        setUpdatingOrderId(null);
      })
      .catch((requestError) => {
        setActionError(requestError.message);
        setUpdatingOrderId(null);
      });
  }

  function handleDelete(orderId) {
    const confirmed = window.confirm("Delete this cancelled order?");

    if (!confirmed) {
      return;
    }

    setActionError("");
    setUpdatingOrderId(orderId);

    fetch(`http://localhost:3001/orders/${orderId}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not delete the order.");
        }

        setOrders((currentOrders) =>
          currentOrders.filter((order) => order.id !== orderId),
        );
        setUpdatingOrderId(null);
      })
      .catch((requestError) => {
        setActionError(requestError.message);
        setUpdatingOrderId(null);
      });
  }

  const newestOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Account
        </span>
        <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">
          My Orders
        </h1>
        <p className="mt-2 text-slate-600">
          Track the status of every order you have placed.
        </p>
      </div>

      {loading ? (
        <div className="mt-8 flex flex-col gap-4">
          {[1, 2].map((key) => (
            <div
              key={key}
              className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : null}

      {error ? (
        <p className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      {actionError ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
          {actionError}
        </p>
      ) : null}

      {!loading && !error && newestOrders.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
            📦
          </div>
          <p className="font-semibold text-slate-900">
            You have no orders yet.
          </p>
          <Link
            to="/products"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5"
          >
            Start Shopping <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : null}

      {!loading && !error && newestOrders.length > 0 ? (
        <div className="mt-8 flex flex-col gap-4">
          {newestOrders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Order
                  </p>
                  <h2 className="font-mono text-lg font-bold text-slate-900">
                    #{order.id}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {formatOrderDate(order.createdAt)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${statusBadge(order.status)}`}
                >
                  {order.status}
                </span>
              </div>

              <ul className="mt-5 flex flex-col gap-2 rounded-xl bg-slate-50 p-4 text-sm">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4">
                    <span className="text-slate-700">
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-slate-500">
                        {" "}· × {item.quantity}
                      </span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-4">
                <div className="text-sm text-slate-600">
                  <p>
                    Payment:{" "}
                    <span className="font-semibold text-slate-900">
                      {formatPaymentMethod(order.paymentMethod)}
                    </span>
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Total
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    ${order.total}
                  </p>
                </div>
              </div>

              {order.status === "pending" ? (
                <button
                  type="button"
                  onClick={() => handleCancel(order.id)}
                  disabled={updatingOrderId === order.id}
                  className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updatingOrderId === order.id
                    ? "Cancelling..."
                    : "Cancel Order"}
                </button>
              ) : null}

              {order.status === "cancelled" ? (
                <button
                  type="button"
                  onClick={() => handleDelete(order.id)}
                  disabled={updatingOrderId === order.id}
                  className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updatingOrderId === order.id
                    ? "Deleting..."
                    : "Delete Order"}
                </button>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}
    </main>
  );
}

export default MyOrders;
