# TicketSolve Web App (React + Vite)

This repository contains a robust ticket management web application built with React and Vite. This Frontend implementation included a welcoming landing page, a secure authentication process, a high-level dashboard, and a full-featured screen for managing tickets (Create, View, Edit, Delete)..

## Required Documentation

This README includes:
- Frameworks and libraries used
- Setup and execution steps (PowerShell / Windows)
- Short explanation of UI components and state structure
- Notes on accessibility and known issues
- Example test user credentials

---

## Frameworks & libraries used

The implementation uses the following (exact versions are in `package.json`):

- react (^19.1.1)
- react-dom (^19.1.1)
- vite (^7.1.7)
- @vitejs/plugin-react (^5.0.4)
- tailwindcss (^4.1.16)
- @tailwindcss/vite (^4.1.16)
- react-router-dom (^7.9.4)
- react-hook-form (^7.65.0)
- @hookform/resolvers (^5.2.2)
- zod (^4.1.12)
- react-hot-toast (^2.6.0)

Dev / linting tools:

- eslint (^9.36.0)
- @eslint/js (^9.36.0)
- eslint-plugin-react-hooks (^5.2.0)

If you need a full list, open `package.json` in the project root.

## Setup & execution (Windows PowerShell)

1. Install Node.js (LTS) and npm/yarn/PNPM. Ensure `node` and `npm` are on your PATH.
2. From the project root, install dependencies:

```powershell
npm install
```

3. Run the dev server:

```powershell
npm run dev
```

4. Build for production:

```powershell
npm run build
```

5. Preview production build locally:

```powershell
npm run preview
```

Notes:
- Tailwind is configured as a dependency; make sure your editor rebuilds styles when running the dev server.
- If you use a different package manager, replace `npm install` with `yarn` or `pnpm install`.

## Project structure & UI components

High-level files/folders in `src/` (important ones):

- `App.jsx` — top-level app component and router mounting point.
- `main.jsx` — app entry, renders `App`.
- `index.css` — global styles (Tailwind entry).
- `auth/login.jsx`, `auth/register.jsx` — auth form pages.
- `components/landing.jsx` — public landing page.
- `components/dashboard.jsx` — protected dashboard overview.
- `components/mytickets.jsx` — list of user tickets.
- `components/ticketform.jsx` — form to create a ticket.
- `components/ticketpage.jsx` — shows a single ticket's details.
- `components/protectedRoute.jsx` — route guard that redirects unauthenticated users to login.

State shape (short):

- auth: { user: { id, name, email } | null, token?: string }
- tickets: Array<{ id, title, description, status, createdAt, createdBy }>
- ui: { loading: boolean, toastMessages: [] }

Common assumptions used by the frontend:
- Routing is client-side via `react-router-dom`.
- Forms use `react-hook-form` with `zod` for schema validation.
- Notifications use `react-hot-toast`.
- The app currently expects a simple backend API (if available) or localStorage-based mock for demo purposes.

## Accessibility

Accessibility considerations implemented:

- Semantic HTML: components should use appropriate elements (header, nav, main, article, form, label, button).
- Visible focus states: interactive controls (links, buttons, inputs) should show a visible focus ring. Tailwind focus utilities can be used (e.g., `focus:outline-none focus:ring-2`).
- Keyboard navigation: the app should be fully operable from the keyboard. Ensure `tabindex` not misused and modals trap focus.
- ARIA where needed: use `aria-label`, `aria-labelledby`, and `role` attributes for custom widgets.

Quick checklist to improve accessibility:

- Add visible focus styles to all links and buttons.
- Ensure all form inputs have associated `<label>` elements.
- Provide status messages (e.g., success/error) with `role="status"` or `aria-live` for screen readers.

Known accessibility limitations (short):

- Automated color-contrast verification not included in the repo; manual checks recommended.
- Screen reader announcements for route changes may need refinement (manage focus on route transitions).

## Known issues

- No backend provided in this repo — authentication is demo-only (localStorage or mocked). Integrate a real API for production.
- Server-side validation and error handling are not implemented; forms rely on client-side validation only.
- Minor UI polish and responsive adjustments may be required for small screens.

If you find a bug or accessibility issue, please open an issue with steps to reproduce.

## Example test user credentials

Use these credentials to sign in to the demo app (if the app uses local/demo auth):

- Email: test@example.com
- Password: Password123!

Note: These are example/demo credentials. If your instance is connected to a real backend, create a test user there or update the credentials accordingly.

## Contributing & development notes

- Run `npm run lint` to run ESLint checks.
- Keep components semantic and small; add tests where appropriate.

---
