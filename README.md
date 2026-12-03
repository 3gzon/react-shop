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

## This branch: `04-json-server`

### Learning objectives

- Run a mock API with JSON Server 0.17.4.
- Store products, users, and orders in `db.json`.
- Read a collection, one item, and a filtered list with GET.
- Tell GET, POST, PUT, PATCH, and DELETE apart.

### Implementation steps

1. Create this branch from `03-react-routing`.
2. Install `json-server@0.17.4` as a development dependency.
3. Add `db.json` with 16 products and empty `users` and `orders` arrays.
4. Add the `server` script: `json-server --watch db.json --port 3001`.
5. Start the API in its own terminal and test the endpoints below.
6. Leave the React product list as the static array from the previous lesson.

### Sample requests

Base URL: `http://localhost:3001`

| Request | What it returns |
| --- | --- |
| `GET /products` | All 16 products |
| `GET /products/1` | The product whose `id` is 1 |
| `GET /products?category=Electronics` | Only Electronics products |
| `GET /users` | An empty array |
| `GET /orders` | An empty array |

### Concepts introduced

JSON Server turns `db.json` into a small REST API. Each top-level key becomes a collection. `products`, `users`, and `orders` are the three collections.

- **GET**: read data. Nothing in `db.json` changes. `GET /products` reads the whole collection. `GET /products/1` reads one product. `GET /products?category=Electronics` reads only products whose `category` is Electronics.
- **POST**: create a new item. `POST /users` with a JSON body adds one user to the `users` array.
- **PUT**: replace a whole item. `PUT /products/1` sends a full product object and replaces product 1.
- **PATCH**: change part of an item. `PATCH /products/1` with `{ "stock": 4 }` updates the stock and leaves the other fields as they are.
- **DELETE**: remove an item. `DELETE /orders/1` removes the order whose `id` is 1.

The React pages do not call this API yet. The next lesson loads the products with `fetch`.

## What comes next

The next lesson, branch `05-fetch-products`, replaces the static product array with data from `GET /products`.
