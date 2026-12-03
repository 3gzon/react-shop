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

## This branch: `09-login`

### Learning objectives

- Sign in by checking the email and password against JSON Server.
- Keep the signed-in user in `App` and pass it down through props.
- Show the user name and a Logout button after sign-in.
- Keep the password out of the saved user object.

### Implementation steps

1. Create this branch from `08-register`.
2. Add `currentUser` state in `App.jsx`. It starts as `null`.
3. Write `handleLogin` and `handleLogout` in `App`.
4. Pass `handleLogin` to `Login`, and pass `currentUser` and `handleLogout` to `Navbar`.
5. Build the login form with email, password, loading, and error state.
6. Normalize the email with `trim()` and `toLowerCase()`.
7. `GET /users?email=` using `encodeURIComponent`, then compare the password.
8. On success, save only `id`, `name`, and `email`, then go to `/products`.
9. Show Login and Register when nobody is signed in. Show the name and Logout when someone is.
10. Send signed-in users away from `/login` and `/register`.

Logout sets `currentUser` back to `null` and navigates to `/login`. Nothing is stored in Local Storage yet, so a refresh signs the user out.

### Concepts introduced

- **Lifting state up**: `currentUser` lives in `App` because both the navbar and the login page need it. A child does not keep its own copy. `Login` asks `App` to update the user by calling `handleLogin`.
- **Passing a callback through props**: `handleLogin` and `handleLogout` are functions created in `App` and passed as props. `Login` calls `handleLogin(user)`. `Navbar` calls `handleLogout` when the button is clicked. The child does not need to know how the state is stored.
- **Conditional rendering**: `Navbar` chooses what to show. When `currentUser` is `null`, it renders the Login and Register links. When `currentUser` is an object, it renders `currentUser.name` and the Logout button.

### Security warning

This is simulated client-side authentication, not real security. The password check happens in the browser, and the password is still stored as plain text in `db.json`. A refresh forgets who is signed in. Never use a real password in this project. Use a fake password that you do not use anywhere else.

## What comes next

The next lesson, branch `10-shopping-cart`, adds products to a cart.
