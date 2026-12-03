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

Install dependencies once:

```bash
npm install
```

Use two terminals. The React app and JSON Server are separate programs.

Terminal 1 starts the frontend:

```bash
npm run dev
```

Open the address Vite prints, usually `http://localhost:5173`.

Terminal 2 starts the mock API:

```bash
npm run server
```

The API base URL is `http://localhost:3001`. JSON Server reads and writes `db.json`.

To check that the React app builds:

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

## This branch: `07-product-details`

### Learning objectives

- Open one product with a dynamic route.
- Read the product id from the address with `useParams`.
- Load that product from JSON Server when the id changes.
- Keep the quantity between 1 and the available stock.

### Implementation steps

1. Create this branch from `06-search-filter`.
2. Add the route `/products/:id` in `App.jsx`.
3. Add a View Details link on each `ProductCard`. The link goes to `/products/` plus that product's id.
4. Create `ProductDetails.jsx`.
5. Read `id` with `useParams` and fetch `http://localhost:3001/products/:id`.
6. Store `product`, `loading`, and `error` in state.
7. Run the request in `useEffect` with `[id]` as the dependency array.
8. Show the image, title, description, price, category, stock, quantity selector, and Add to Cart button.
9. Send the user back to `/products` with `useNavigate`.

Add to Cart does not save the product yet. The button is disabled when `stock` is less than 1. An unknown id or a failed request shows an error message.

### Concepts introduced

- **Dynamic route**: a route with a changing part. `path="/products/:id"` matches `/products/1`, `/products/2`, and any other id. The `:id` piece is a parameter, not the word "id" in the address.
- **useParams**: a React Router hook that reads those parameters. `const { id } = useParams()` gives the id from the current address. On `/products/7`, `id` is `"7"`.
- **useNavigate**: a React Router hook that moves to another page from JavaScript. `const navigate = useNavigate()` creates that function. The Back to Products button calls `navigate("/products")`.
- **Dependency array with a value**: `useEffect` runs the fetch when the page first opens and again when `id` changes. Opening another product does not require a manual reload.

The quantity buttons and the number input refuse values below 1. They also refuse a quantity greater than `product.stock`.

## What comes next

The next lesson, branch `08-register`, adds the registration form.
