import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProducts() {
    try {
      const response = await fetch("http://localhost:3001/products");

      if (!response.ok) {
        throw new Error("Could not load products.");
      }

      const data = await response.json();
      setProducts(data);
    } catch (requestError) {
      setProducts([]);
      setError(requestError.message || "Could not load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  let content;

  if (loading) {
    content = <p className="mt-6 text-slate-600">Loading products...</p>;
  } else if (error) {
    content = <p className="mt-6 text-red-700">{error}</p>;
  } else if (products.length === 0) {
    content = <p className="mt-6 text-slate-600">No products found.</p>;
  } else {
    content = (
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900">Products</h1>
      <p className="mt-2 text-slate-600">
        Products loaded from the JSON Server API.
      </p>
      {content}
    </main>
  );
}

export default Products;
