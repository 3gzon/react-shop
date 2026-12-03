import { Link } from "react-router-dom";
import Button from "./Button";

function ProductCard({ product, addToCart }) {
  const { id, image, title, category, price, stock } = product;
  const outOfStock = stock < 1;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {category}
        </p>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-auto text-lg font-bold text-slate-900">${price}</p>
        <Link
          to={`/products/${id}`}
          className="text-sm font-semibold text-slate-900 underline"
        >
          View Details
        </Link>
        <Button disabled={outOfStock} onClick={() => addToCart(product, 1)}>
          Add to Cart
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
