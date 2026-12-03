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

## This branch: `12-checkout-orders`

### Learning objectives

- Protect `/checkout` so only a signed-in user can open it.
- Collect delivery details in a form and check that every field is filled.
- Send the cart as one order with `POST /orders`.
- Show the new order id, then clear the cart.

### Implementation steps

1. Create this branch from `11-local-storage`.
2. Add `ProtectedRoute`. It sends a visitor to `/login` when `currentUser` is missing.
3. Add the `/checkout` route and wrap `Checkout` with `ProtectedRoute`.
4. Make the cart Checkout button go to `/checkout`. An empty cart stays on the cart page. A signed-out user goes to `/login`.
5. Prefill full name and email from `currentUser`.
6. Show the products, quantities, subtotal, a shipping cost of €5, and the final total.
7. On submit, `POST` the order. Clear the cart only after JSON Server saves it.
8. Show the order id from the response. Payment is Cash on Delivery only.

The order stores `userId`, a `customer` object, and an `items` array. Each item keeps `id`, `title`, `price`, and `quantity`. The request does not include the password.

### Concepts introduced

- **Protected routes**: a route wrapper checks a condition before showing the page. `ProtectedRoute` receives `currentUser`. When it is `null`, the component returns `<Navigate to="/login" replace />` instead of the checkout page.
- **Nested objects**: one order value can contain other objects and arrays. `customer` groups the delivery fields. `items` is an array of product objects. JSON Server stores that whole shape in `db.json`.
- **POST requests**: `fetch("http://localhost:3001/orders", { method: "POST", headers, body })` asks the server to create a record. `JSON.stringify(order)` turns the object into text. The response includes the new order with an `id`.
- **Form submission**: the form `onSubmit` handler calls `event.preventDefault()` so the browser does not reload the page. The handler validates the fields, sets a loading state, and disables Place Order while the request is running.

## What comes next

The next lesson can list the orders that belong to the signed-in user.
