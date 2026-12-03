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

## This branch: `11-local-storage`

### Learning objectives

- Save the cart in the browser with Local Storage.
- Read the saved cart when the app opens.
- Keep the cart after a refresh.
- Ignore saved data that is not a cart array.

### Implementation steps

1. Create this branch from `10-shopping-cart`.
2. Store the cart under the key `react-shop-cart`.
3. Read that key when `App` first renders and use it as the starting cart.
4. Save the cart again with `useEffect` whenever `cart` changes.
5. Leave checkout for the next lesson.

The signed-in user is still kept only in React state. A refresh signs the user out, but the cart remains.

### Concepts introduced

- **Local Storage**: a small store in the browser. `localStorage.setItem(key, value)` saves a string. `localStorage.getItem(key)` reads it back. The data stays after refresh and after the tab is closed.
- **JSON**: Local Storage only stores strings. `JSON.stringify(cart)` turns the array into text. `JSON.parse(savedCart)` turns that text back into an array.
- **useEffect dependency**: `[cart]` means the save runs after the first render and again after every cart change. Adding, removing, or clearing items writes the new array.

If the saved text is missing or broken, the cart starts as `[]`.

## What comes next

The next lesson, branch `12-checkout-orders`, turns the checkout button into an order form.
