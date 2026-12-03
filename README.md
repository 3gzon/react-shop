# React Shop

React Shop is an educational e-commerce application for Unity Tech Hub students. Each Git branch is one lesson. Later branches build on earlier ones, so the project stays small and easy to follow.

This repository starts with documentation only. The React application is added in the next lesson.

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

## This branch: `main`

### Learning objectives

- Explain what React Shop is and who it is for.
- Recognize the tools used in later lessons.
- See how the course is split into Git branches.
- Create the first commit with a README and a `.gitignore`.

### Implementation steps

1. Confirm `origin` points to `https://github.com/3gzon/react-shop.git`.
2. Add `README.md` with the course plan.
3. Add `.gitignore` so dependency folders and build output stay out of Git.
4. Commit these files on `main`.
5. Push `main` to GitHub.

### Concepts introduced

- **Repository**: the project folder tracked by Git.
- **README**: the first file a reader opens. It explains the project.
- **`.gitignore`**: a list of files Git should not commit, such as `node_modules` and `dist`.
- **Commit**: a saved snapshot of the project.
- **Branch**: a named line of work. `main` is the starting line for this course.
- **Remote**: the copy of the repository on GitHub.

## What comes next

The next lesson, branch `01-project-setup`, creates the Vite React application and connects Tailwind CSS. No shop features are added in that step.
