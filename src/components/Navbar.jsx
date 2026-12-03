import { Link, NavLink } from "react-router-dom";

function Navbar({ currentUser, handleLogout, cart }) {
  const links = [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "Cart", to: "/cart" },
  ];
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
          React Shop
        </Link>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end
                className={({ isActive }) =>
                  isActive
                    ? "text-slate-900 underline decoration-2 underline-offset-4"
                    : "text-slate-600 hover:text-slate-900"
                }
              >
                {link.to === "/cart" ? `Cart (${totalQuantity})` : link.label}
              </NavLink>
            </li>
          ))}
          {currentUser ? (
            <>
              <li className="text-slate-900">{currentUser.name}</li>
              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-slate-600 hover:text-slate-900"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive
                      ? "text-slate-900 underline decoration-2 underline-offset-4"
                      : "text-slate-600 hover:text-slate-900"
                  }
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    isActive
                      ? "text-slate-900 underline decoration-2 underline-offset-4"
                      : "text-slate-600 hover:text-slate-900"
                  }
                >
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
