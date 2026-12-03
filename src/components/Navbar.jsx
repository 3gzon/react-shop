import { Link, NavLink } from "react-router-dom";

function Navbar({ currentUser, handleLogout, cart }) {
  const links = [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
  ];

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  function linkClass({ isActive }) {
    if (isActive) {
      return "text-indigo-600 font-semibold";
    }

    return "text-slate-600 hover:text-indigo-600 transition-colors";
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200">
            R
          </span>
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            React Shop
          </span>
        </Link>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}

          <li>
            <NavLink to="/cart" className={linkClass}>
              <span className="relative inline-flex items-center gap-1">
                Cart
                {totalQuantity > 0 ? (
                  <span className="ml-1 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 px-1.5 py-0.5 text-[11px] font-bold text-white shadow">
                    {totalQuantity}
                  </span>
                ) : null}
              </span>
            </NavLink>
          </li>

          {currentUser ? (
            <>
              <li>
                <NavLink to="/my-orders" className={linkClass}>
                  My Orders
                </NavLink>
              </li>
              <li className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700 shadow-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
                <span className="text-xs font-semibold">{currentUser.name}</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-1 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" className={linkClass}>
                  Login
                </NavLink>
              </li>
              <li>
                <Link
                  to="/register"
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-1.5 text-white shadow-sm transition-all hover:shadow-md hover:shadow-indigo-200"
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
