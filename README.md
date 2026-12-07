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

## This branch: `01-project-setup`

### Learning objectives

- Create a React project with Vite.
- Use JavaScript instead of TypeScript.
- Connect Tailwind CSS v4 so pages can be styled with utility classes.
- Start the development server and create a production build.

### Implementation steps

1. Create this branch from `main`.
2. Add `package.json`, `vite.config.js`, and `index.html`.
3. Add `src/main.jsx`, `src/App.jsx`, and `src/index.css`.
4. Install React, Vite, and Tailwind CSS.
5. Show a simple welcome page so the setup can be checked in the browser.
6. Run `npm run build` before committing.

### Concepts introduced

- **Vite**: the tool that starts the dev server and builds the app.
- **React**: the library that renders the user interface.
- **Component**: a function that returns JSX. `App` is the first component.
- **JSX**: HTML-like syntax inside JavaScript.
- **Tailwind CSS**: styling with class names such as `text-4xl` and `bg-slate-50`.
- **Entry file**: `src/main.jsx` finds the `#root` element and renders `App` into it.

## What comes next

The next lesson, branch `02-components-props`, splits the page into reusable components and shows a grid of sample products.
