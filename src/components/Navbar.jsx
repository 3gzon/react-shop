function Navbar() {
  const links = ["Home", "Products", "Cart", "Login"];

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="text-xl font-bold tracking-tight text-slate-900">
          React Shop
        </a>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
          {links.map((label) => (
            <li key={label}>
              <a href="#home" className="hover:text-slate-900">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
