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

## This branch: `05-fetch-products`

### Learning objectives

- Load products from JSON Server when the Products page opens.
- Store the result, the loading state, and the error message with `useState`.
- Run the request once with `useEffect`.
- Show a different message for loading, failure, and an empty list.

### Implementation steps

1. Create this branch from `04-json-server`.
2. Start JSON Server with `npm run server` so `http://localhost:3001` is available.
3. Remove the static product array from `src/pages/Products.jsx`.
4. Add `products`, `loading`, and `error` state.
5. Write `getProducts` in the same file. It uses `fetch` and `async` / `await`.
6. Call `getProducts` from `useEffect` with an empty dependency array.
7. Render a loading message, an error message, "No products found.", or the product grid.

`ProductCard` still receives one `product` object through props. The fetch stays inside `Products.jsx` so the request is easy to read.

### Concepts introduced

- **useState**: remembers a value between renders. `products` starts as `[]`, `loading` starts as `true`, and `error` starts as `""`. Calling `setProducts`, `setLoading`, or `setError` updates the value and renders the component again.
- **useEffect**: runs code after the component appears on the page. The products request belongs here because it talks to the network, which is not part of drawing the page.
- **Dependency array**: the second argument of `useEffect`. `[]` means "run this once, when the component first mounts." Later lessons can put values in the array when the effect should run again after those values change.
- **async / await**: `async` marks `getProducts` as a function that waits on a promise. `await fetch(...)` pauses that function until the response arrives, then continues on the next line. `response.ok` is checked before `response.json()` so a failed HTTP status is not treated as product data.
- **try, catch, and finally**: `try` wraps the request. `catch` runs when the request throws, including a failed `response.ok`, and stores the error message. `finally` runs after success or failure and sets `loading` to `false`.
- **Conditional rendering**: the page chooses one piece of JSX. While `loading` is true, it shows "Loading products...". If `error` has text, it shows that message. If `products` is empty, it shows "No products found." Otherwise `products.map()` renders a `ProductCard` for each item.

## What comes next

The next lesson, branch `06-search-filter`, lets students search and filter the products loaded from the API.
