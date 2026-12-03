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

## This branch: `06-search-filter`

### Learning objectives

- Search products by title without another API request.
- Filter by category and sort by price.
- Keep the fetched `products` array unchanged.
- Show how many products match, and a message when none match.

### Implementation steps

1. Create this branch from `05-fetch-products`.
2. Add `search`, `selectedCategory`, and `sortBy` state in `Products.jsx`.
3. Place a search input, category dropdown, price dropdown, and Clear Filters button above the grid.
4. Build the visible list with `filter()` and `sort()` while rendering.
5. Copy the filtered list before sorting so `products` stays in its original order.
6. Show the number of matches, the grid, or a message when nothing matches.

The controls stay above the product grid. There is no sidebar. `useEffect` still only loads products. Filtered results are not stored in state, and `useMemo` is not used.

### Concepts introduced

- **Controlled input**: React state is the source of the value. The search box uses `value={search}`, so the text on screen is whatever `search` currently is.
- **onChange**: the function that runs when the user types or picks an option. `onChange={(event) => setSearch(event.target.value)}` saves the new text and React renders the page again.
- **filter()**: returns a new array with the items that pass a test. The test checks the title with `toLowerCase()` and `includes()`, so `lamp` matches `Desk Lamp`. It also keeps every product when the category is `All`, or only products whose `category` matches the dropdown.
- **sort()**: changes the order of the array it is called on. Price low to high uses `firstProduct.price - secondProduct.price`. Price high to low subtracts in the other direction. Default leaves the API order as it is. Because `sort()` edits its array, the code copies the filtered list with `[...filteredProducts]` before sorting. The original `products` array is not reordered.
- **Derived data**: `visibleProducts` is calculated from `products`, `search`, `selectedCategory`, and `sortBy` during render. It is not a separate state variable. When one of those values changes, React renders again and the list is calculated again.

Clear Filters sets the search text to `""`, the category to `All`, and the sort option to `Default`.

## What comes next

The next lesson, branch `07-product-details`, opens one product on its own page.
