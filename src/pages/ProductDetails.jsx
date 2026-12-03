import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  async function getProduct() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`http://localhost:3001/products/${id}`);

      if (!response.ok) {
        throw new Error("This product does not exist.");
      }

      const data = await response.json();
      setProduct(data);
      setQuantity(data.stock > 0 ? 1 : 0);
    } catch (requestError) {
      setProduct(null);
      setError(requestError.message || "Could not load this product.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProduct();
  }, [id]);

  function decreaseQuantity() {
    if (!product || product.stock < 1 || quantity <= 1) {
      return;
    }

    setQuantity(quantity - 1);
  }

  function increaseQuantity() {
    if (!product || quantity >= product.stock) {
      return;
    }

    setQuantity(quantity + 1);
  }

  function changeQuantity(event) {
    const nextQuantity = Number(event.target.value);

    if (!product || Number.isNaN(nextQuantity)) {
      return;
    }

    if (product.stock < 1) {
      setQuantity(0);
      return;
    }

    if (nextQuantity < 1) {
      setQuantity(1);
      return;
    }

    if (nextQuantity > product.stock) {
      setQuantity(product.stock);
      return;
    }

    setQuantity(nextQuantity);
  }

  let content;

  if (loading) {
    content = <p className="mt-6 text-slate-600">Loading product...</p>;
  } else if (error) {
    content = <p className="mt-6 text-red-700">{error}</p>;
  } else if (product) {
    const outOfStock = product.stock < 1;

    content = (
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 w-full rounded-xl object-cover md:h-[28rem]"
        />
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold text-slate-900">{product.title}</h1>
          <p className="text-slate-600">{product.description}</p>
          <p className="text-2xl font-bold text-slate-900">${product.price}</p>
          <p className="text-sm text-slate-600">
            {outOfStock ? "Out of stock" : `${product.stock} in stock`}
          </p>
          <div className="flex flex-col gap-1">
            <label htmlFor="quantity" className="text-sm font-medium text-slate-700">
              Quantity
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={outOfStock || quantity <= 1}
                className="h-10 w-10 rounded-lg border border-slate-300 bg-white text-lg disabled:cursor-not-allowed disabled:text-slate-300"
              >
                -
              </button>
              <input
                id="quantity"
                type="number"
                min={outOfStock ? 0 : 1}
                max={product.stock}
                value={quantity}
                onChange={changeQuantity}
                disabled={outOfStock}
                className="h-10 w-20 rounded-lg border border-slate-300 bg-white px-3 text-center text-sm disabled:bg-slate-100"
              />
              <button
                type="button"
                onClick={increaseQuantity}
                disabled={outOfStock || quantity >= product.stock}
                className="h-10 w-10 rounded-lg border border-slate-300 bg-white text-lg disabled:cursor-not-allowed disabled:text-slate-300"
              >
                +
              </button>
            </div>
          </div>
          <Button
            disabled={outOfStock}
            onClick={() => addToCart(product, quantity)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <button
        type="button"
        onClick={() => navigate("/products")}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
      >
        Back to Products
      </button>
      {content}
    </main>
  );
}

export default ProductDetails;
