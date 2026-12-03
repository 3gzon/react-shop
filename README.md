# React Shop

React Shop is an educational e-commerce application for Unity Tech Hub students. Each Git branch is one lesson. Later branches build on earlier ones, so the project stays small and easy to follow.

## Technology stack

- React JS with Vite
- JavaScript (not TypeScript)
- Tailwind CSS v4
- React Router DOM
- JSON Server 0.17.4
- Fetch API
- `useState` and `useEffect`
- Props
- Local Storage

## How we build it

- Components are regular functions.
- API requests use `async` / `await`.
- Shared UI lives in reusable components.
- Mock login uses fake credentials.
- We do not use Redux, the Context API, Axios, or custom hooks.

## Run the project

```bash
npm install
npm run dev
```

Open the local address that Vite prints, usually `http://localhost:5173`.

To check that the project builds:

```bash
npm run build
```

## Lesson branches

| Branch | Lesson |
| --- | --- |
| `main` | Project introduction and repository setup |
| `01-project-setup` | Vite, React, and Tailwind CSS |
| `02-components-props` | Components and props |
| `03-react-routing` | React Router |
| `04-json-server` | JSON Server and mock data |
| `05-fetch-products` | Load products with Fetch |
| `06-search-filter` | Search and filter |
| `07-product-details` | Product details page |
| `08-register` | Registration |
| `09-login` | Login |
| `10-shopping-cart` | Shopping cart |
| `11-local-storage` | Save the cart in Local Storage |
| `12-checkout-orders` | Checkout and orders |
| `13-my-orders` | My orders page |
| `14-final-project` | Final review of the full shop |

Branches are not merged into each other. Each one is a complete, working version of the shop up to that lesson.

## This branch: `03-react-routing`

### Learning objectives

- Move between pages without reloading the browser.
- Keep the navbar and footer on every page.
- Show which navigation link matches the current page.
- Send unknown addresses to a not-found page.

### Implementation steps

1. Create this branch from `02-components-props`.
2. Install `react-router-dom`.
3. Wrap the app in `BrowserRouter` inside `src/main.jsx`.
4. Define the routes in `src/App.jsx`.
5. Move the product grid from `Home` to `Products`.
6. Add a hero section on `Home` with a Shop Now link to `/products`.
7. Add placeholder pages for Login, Register, and Cart, plus a Not Found page.
8. Replace internal `<a>` tags with `Link` and `NavLink`.

### Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/products` | Products |
| `/login` | Login |
| `/register` | Register |
| `/cart` | Cart |
| `*` | Not Found |

### Concepts introduced

- **BrowserRouter**: the component that watches the browser address and lets the rest of the app read it. It wraps `<App />` in `main.jsx`.
- **Routes**: the list of pages the app can show. React Router looks through this list and picks one match.
- **Route**: one address and the component to show there. `path="/products"` and `element={<Products />}` means that address renders the products page. `path="*"` matches any address that the other routes did not match.
- **Link**: a component for moving to another page inside the app. `<Link to="/products">` changes the address without a full page reload. Use it instead of `<a>` for shop pages.
- **NavLink**: a `Link` that knows when its address is the current one. The `className` function receives `isActive`. The active link is underlined. The `end` prop makes Home active only on `/`, not on every page.

Login, Register, and Cart do not check users or store products yet.

## What comes next

The next lesson, branch `04-json-server`, adds mock product data with JSON Server.
