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

## This branch: `08-register`

### Learning objectives

- Build a controlled registration form.
- Validate the fields before sending them to the API.
- Stop a second account from using the same email.
- Save a new user with `POST /users`.

### Implementation steps

1. Create this branch from `07-product-details`.
2. Replace the placeholder in `src/pages/Register.jsx` with a form.
3. Store the full name, email, password, confirm password, error message, and submitting state with `useState`.
4. Use the `Input` and `Button` components.
5. Handle `onChange` for each field and `onSubmit` for the form.
6. Call `event.preventDefault()` so the browser does not reload the page.
7. Require every field, check the email format, require at least 6 characters, and require the passwords to match.
8. Normalize the email with `trim()` and `toLowerCase()`.
9. `GET /users?email=` with `encodeURIComponent` before creating the account.
10. `POST` only `name`, `email`, and `password`. JSON Server creates the `id`.
11. Show validation and API errors. Disable the button while the request is running.
12. After success, navigate to `/login`.

Login itself is still a placeholder.

### Concepts introduced

- **Controlled form**: each input's `value` comes from state, and `onChange` writes the typed text back into state.
- **onSubmit**: runs when the user submits the form. `preventDefault()` stops the normal browser submission.
- **Validation**: checks that happen before the `POST`. A failed check sets `error` and returns, so the request is not sent.
- **Duplicate check**: `GET /users?email=ada%40example.com` asks JSON Server for users with that email. `encodeURIComponent` makes characters such as `@` safe inside the URL. If the array is not empty, registration stops.

### Security warning

This lesson stores the password as plain text in `db.json`. That is insecure. Anyone who can read the file can read the password. It is acceptable only for this local mock demonstration with fake credentials. Do not use this pattern in a real application, and do not register a password you use anywhere else.

## What comes next

The next lesson, branch `09-login`, checks the email and password and signs the user in.
