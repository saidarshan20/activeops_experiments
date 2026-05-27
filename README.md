# ActiveOps — Frontend

Internal workforce operations portal for NTT Data. Built with **Vite + React + TypeScript**, styled using the **Dimension** dark design system.

---

## Prerequisites

- [Node.js](https://nodejs.org/) **v18 or higher**
- npm (comes with Node.js)

---

## Getting Started

### 1. Install dependencies

```bash
cd activeops-ui
npm install
```

### 2. Configure environment

Copy the example env file and set your API base URL:

```bash
# The file already exists — just edit it when the backend is ready
# activeops-ui/.env
VITE_API_BASE_URL=http://localhost:3000/api
```

> ⚠️ All auth calls are currently **stubbed** — no backend needed to run the app. When the real API is ready, update `VITE_API_BASE_URL` and uncomment the real API calls in [`src/services/authService.ts`](./src/services/authService.ts).

### 3. Start the dev server

```bash
npm run dev
```

App will be available at **http://localhost:5173**

---

## Demo Login Credentials

Use these Portal IDs on the login screen (any password ≥ 4 characters):

| Portal ID | Role        | Landing Page               |
|-----------|-------------|----------------------------|
| `123456`  | Admin       | `/admin/employees`         |
| `234567`  | Employee    | `/employee/profile`        |
| `345678`  | Leader      | `/leader/dashboard`        |
| `456789`  | Super Admin | `/super-admin/dashboard`   |

---

## Other Commands

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npx tsc --noEmit` | Run TypeScript type-check without emitting files |

---

## Project Structure

```
activeops-ui/
├── .env                         # API base URL config
├── src/
│   ├── styles/
│   │   ├── tokens.css           # Dimension design tokens (colors, spacing, radii)
│   │   └── global.css           # Reset, typography, animations
│   ├── context/
│   │   ├── AuthContext.tsx      # Auth state (user, role, token, login/logout)
│   │   └── NotificationContext.tsx
│   ├── services/
│   │   └── authService.ts       # Auth API calls (stubbed — swap for real API)
│   ├── data/
│   │   └── mockData.ts          # Stub data for all non-auth pages
│   ├── router/
│   │   ├── AppRouter.tsx        # All routes with role guards
│   │   └── ProtectedRoute.tsx   # Auth + role-based route guard HOC
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx     # Sidebar + TopBar + content outlet
│   │   │   ├── Sidebar.tsx      # Role-aware collapsible nav
│   │   │   └── TopBar.tsx       # Search, notifications, profile, role switcher
│   │   └── ui/
│   │       ├── Button.tsx       # pill / ghost / icon / danger variants
│   │       ├── DataTable.tsx    # Sort, filter, pagination, bulk select
│   │       └── Badge.tsx        # All status/priority badge variants
│   ├── pages/
│   │   ├── auth/                # Login, Forgot Password, Reset, Change Password
│   │   ├── admin/               # 8 admin pages
│   │   ├── employee/            # 5 employee pages
│   │   ├── leader/              # 5 leader pages
│   │   └── superadmin/          # Super admin dashboard + user setup
│   ├── types/
│   │   └── index.ts             # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
```

---

## Wiring the Real Backend

When the backend is ready:

1. **Update `.env`**:
   ```
   VITE_API_BASE_URL=https://your-api-url.com/api
   ```

2. **Uncomment real API calls** in [`src/services/authService.ts`](./src/services/authService.ts) — each stub has the real `axios` call commented directly below it.

3. **Replace mock data** in [`src/data/mockData.ts`](./src/data/mockData.ts) with live API calls from a new `src/services/dataService.ts`.

---

## Design System

Visual language based on the **Dimension** "deep-space command center" theme:

| Token | Value | Usage |
|---|---|---|
| `--color-midnight-base` | `#0a0a0a` | Page background |
| `--color-ghost-white` | `#e5e5e5` | Primary body text |
| `--color-interactive-glow` | `#6b62f2` | Accent, active states |
| `--color-canvas-white` | `#ffffff` | Primary CTA buttons |
| `--font-geist` | Geist / Inter | Headings |
| `--font-dm-sans` | DM Sans / Inter | Body text |
| `--radius-button` | `9999px` | All pill buttons |
| `--radius-card` | `24px` | All card containers |

Full token reference: [`src/styles/tokens.css`](./src/styles/tokens.css)
