import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Input from "../components/Input";
import Button from "../components/Button";

const categories = ["All", "Electronics", "Clothing", "Accessories", "Home"];

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "low-to-high", label: "Price low to high" },
  { value: "high-to-low", label: "Price high to low" },
];

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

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

  function clearFilters() {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("default");
  }

  const normalizedSearch = search.toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesTitle = product.title.toLowerCase().includes(normalizedSearch);
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesTitle && matchesCategory;
  });

  const visibleProducts =
    sortBy === "default"
      ? filteredProducts
      : [...filteredProducts].sort((firstProduct, secondProduct) => {
          if (sortBy === "low-to-high") {
            return firstProduct.price - secondProduct.price;
          }

          return secondProduct.price - firstProduct.price;
        });

  const productCountLabel =
    visibleProducts.length === 1
      ? "1 product"
      : `${visibleProducts.length} products`;

  let content;

  if (loading) {
    content = <p className="mt-6 text-slate-600">Loading products...</p>;
  } else if (error) {
    content = <p className="mt-6 text-red-700">{error}</p>;
  } else if (products.length === 0) {
    content = <p className="mt-6 text-slate-600">No products found.</p>;
  } else {
    content = (
      <>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Input
            id="search"
            label="Search"
            placeholder="Search by title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="flex flex-col gap-1">
            <label htmlFor="category" className="text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-900"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="sort" className="text-sm font-medium text-slate-700">
              Sort by price
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-900"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="md:self-end">
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600">{productCountLabel}</p>
        {visibleProducts.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-slate-600">
            No products match these filters. Try a different title or category.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </>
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
