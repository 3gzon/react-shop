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

## This branch: `13-my-orders`

### Learning objectives

- Load only the signed-in user's orders.
- Show each order's products, date, total, payment method, and status.
- Cancel a pending order and delete a cancelled order.
- Update the list from the API response without reloading the page.

### Implementation steps

1. Create this branch from `12-checkout-orders`.
2. Add `MyOrders.jsx` and the protected route `/my-orders`.
3. Show a My Orders link in the navbar only when `currentUser` exists.
4. On the page, `GET /orders?userId=` plus the signed-in user's id.
5. Sort a copy of the list so the newest `createdAt` is first.
6. Pending orders get a Cancel Order button. Cancelled orders get a Delete Order button.
7. Ask with `window.confirm` before either request.
8. `PATCH /orders/:id` sets `status` to `cancelled`. `DELETE /orders/:id` removes a cancelled order.
9. After a successful response, update the `orders` state with `map` or `filter`.

### Concepts introduced

- **Query parameters**: the part of a URL after `?`. `userId=1` tells JSON Server to return orders whose `userId` is `1`. The page reads `currentUser.id` and builds that URL.
- **PATCH**: updates part of a record. The body is `{ status: "cancelled" }`. The other order fields stay as they are. The response is the updated order.
- **DELETE**: removes one record. `DELETE /orders/3` deletes the order whose id is `3`. There is no request body.
- **Date formatting**: `createdAt` is an ISO string such as `2026-12-03T15:26:44.461Z`. `new Date(createdAt).toLocaleDateString(...)` turns it into a readable date. The raw string is still used for sorting.
- **Updating local state after a request**: the page does not wait for a second GET. After PATCH, `map` replaces the matching order with the saved order. After DELETE, `filter` returns a new array without that id.

Pending orders use an amber badge. Cancelled orders use a red badge.

**Warning:** filtering with `?userId=` is not authorization. The browser decides which id to send. JSON Server does not check who is signed in, and it does not stop another request from reading or changing a different user's order. This page is a lesson about query strings and local state, not a secure account system.

## What comes next

The next lesson reviews the full shop.
