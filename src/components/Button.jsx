function Button({ children, type = "button", onClick, disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-lg px-4 py-2 text-sm font-semibold text-white ${
        disabled
          ? "cursor-not-allowed bg-slate-400"
          : "bg-slate-900 hover:bg-slate-700"
      }`}
    >
      {children}
    </button>
  );
}

export default Button;
