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

## This branch: `10-shopping-cart`

### Learning objectives

- Keep one cart array in `App` and share it with the other pages.
- Add a product once, then increase its quantity on the next add.
- Stop a quantity from going above the product's stock.
- Calculate the cart total with `reduce()`.

### Implementation steps

1. Create this branch from `09-login`.
2. Add `cart` state in `App.jsx`. It starts as `[]`.
3. Write `addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`, and `clearCart`.
4. Pass `addToCart` to `Products` and `ProductDetails`.
5. Pass the cart array and the cart functions to `Cart`.
6. Show each row with `CartItem`.
7. Show the total quantity beside the Cart label in the navbar.
8. Show an empty message when the cart has no items.

Each cart item keeps the product fields plus `quantity`. Checkout and Local Storage are not built yet. The Checkout button is only a label.

### Concepts introduced

- **Shared state**: the cart belongs in `App` because Products, Product Details, Cart, and the navbar all use it. `App` passes the array and the functions down through props.
- **Immutable array updates**: state is not changed with `push` or `item.quantity = 2`. `map()` returns a new array when a quantity changes. `filter()` returns a new array without the removed item. The spread operator copies a product into a new cart item: `{ ...product, quantity }`.
- **Functional state setters**: `setCart((currentCart) => ...)` receives the latest cart. That matters when two updates happen close together, because the next update starts from the result of the previous one.
- **find()**: looks for a cart item with the same product id. If it finds one, `addToCart` increases that quantity instead of adding a second row.
- **reduce()**: walks through the cart and builds one number. The navbar adds every `quantity` for the Cart label. The cart page adds `price * quantity` for the subtotal and adds the quantities again for the item count.

A quantity cannot go below 1 with the minus button, and it cannot go above `stock`. Adding the same product again also stops at `stock`.

## What comes next

The next lesson, branch `11-local-storage`, saves the cart so it stays after a refresh.
