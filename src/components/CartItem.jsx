function CartItem({ item, increaseQuantity, decreaseQuantity, removeFromCart }) {
  const itemTotal = item.price * item.quantity;

  return (
    <article className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-[8rem_1fr]">
      <img
        src={item.image}
        alt={item.title}
        className="h-32 w-full rounded-lg object-cover sm:h-32"
      />
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            className="text-sm font-semibold text-red-700 hover:text-red-800"
          >
            Remove
          </button>
        </div>
        <p className="text-sm text-slate-600">Unit price: ${item.price}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            disabled={item.quantity <= 1}
            className="h-10 w-10 rounded-lg border border-slate-300 bg-white text-lg disabled:cursor-not-allowed disabled:text-slate-300"
          >
            -
          </button>
          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
          <button
            type="button"
            onClick={() => increaseQuantity(item.id)}
            disabled={item.quantity >= item.stock}
            className="h-10 w-10 rounded-lg border border-slate-300 bg-white text-lg disabled:cursor-not-allowed disabled:text-slate-300"
          >
            +
          </button>
        </div>
        <p className="font-semibold text-slate-900">Item total: ${itemTotal}</p>
      </div>
    </article>
  );
}

export default CartItem;
