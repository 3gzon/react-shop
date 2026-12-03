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

## This branch: `02-components-props`

### Learning objectives

- Split the page into small, reusable components.
- Pass data into a component with props.
- Read props with destructuring.
- Render a list of products with `map()`.

### Implementation steps

1. Create this branch from `01-project-setup`.
2. Add `Navbar`, `Footer`, `Button`, `Input`, and `ProductCard` in `src/components`.
3. Add `Home` in `src/pages` with an array of 6 sample products.
4. Render each product with `map()` and pass the product object to `ProductCard`.
5. Show the cards in a Tailwind grid: 1 column on mobile, 2 on tablets, and 3 on desktop.
6. Keep routing, API calls, and the shopping cart for later lessons.

### Concepts introduced

- **Component**: a function that returns JSX. `Navbar`, `Footer`, `Button`, `Input`, `ProductCard`, and `Home` are components. `App` places `Navbar`, `Home`, and `Footer` on the page.
- **Props**: inputs a parent passes to a child. `Home` passes one product like this: `<ProductCard product={product} />`. Inside `ProductCard`, the argument `{ product }` receives that object.
- **Destructuring**: reading fields from an object in one step. `const { image, title, category, price } = product;` creates a variable for each field. The same idea is used in `function Button({ children, type, onClick })`.
- **Rendering an array**: `products.map()` walks through the array and returns one `ProductCard` for each item. React needs `key={product.id}` so it can tell the cards apart.
- **Reusable component**: `Button` is written once and used inside every product card. `Input` is ready for later forms. It is not shown on this page yet.

`Button` does not add items to a cart yet. The label is only visual.

## What comes next

The next lesson, branch `03-react-routing`, connects the navigation labels to real pages.
