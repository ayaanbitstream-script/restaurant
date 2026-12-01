<div align="center">
  <img width="110" alt="Foodie Logo" src="https://github.com/user-attachments/assets/3f8f5319-74a3-4025-8e09-337f47468342" />

  <h3>A modern restaurant ordering & table booking web app</h3>

  <p>
    <img src="https://img.shields.io/badge/status-active-2ea44f?style=flat-square" alt="Status" />
    <img src="https://img.shields.io/badge/license-private-lightgrey?style=flat-square" alt="License" />
    <img src="https://img.shields.io/badge/PRs-welcome-blueviolet?style=flat-square" alt="PRs Welcome" />
  </p>

  <br />

  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,vitest,npm,git,github&theme=dark" alt="Tech stack icons" />
</div>

---

## About

**Foodie** is a customer-facing restaurant web app where users can browse a dynamic menu, add dishes to their cart, book a table, and manage their profile — all wrapped in a smooth, animated UI. The app uses **TanStack Router's file-based routing** with **code splitting**, a typed **Axios** API layer, and **OTP-based authentication**.

---

## Features

| Feature | Description |
| :--- | :--- |
| 🔐 **Authentication** | Register, login, and OTP verification flow |
| 🍔 **Dynamic Menu** | Browse dishes by category with live data from the API |
| 🛒 **Cart System** | Add, update, and manage cart items with reusable cart controls |
| 📅 **Table Booking** | Search and reserve available restaurant tables in real time |
| 👤 **Profile Management** | View and manage user profile (auth-protected) |
| 🎬 **Smooth Animations** | Page and component transitions powered by Framer Motion |
| 🧭 **File-based Routing** | Auto code-split routes via `@tanstack/router-plugin` |
| 📱 **Responsive UI** | Mobile-first layout styled with Tailwind CSS v4 |

---

## Tech Stack

<table>
  <tr>
    <td valign="top" width="50%">

**Core**
- ⚛️ React 19
- 🔷 TypeScript
- ⚡ Vite 7
- 🧭 TanStack Router (file-based)
- 🎨 Tailwind CSS v4

    </td>
    <td valign="top" width="50%">

**Supporting Libraries**
- 🌐 Axios — API requests
- 🎬 Framer Motion — animations
- 🎯 Lucide React / React Icons / Heroicons
- 🔔 Sonner — toast notifications
- 🧪 Vitest + Testing Library — testing

    </td>
  </tr>
</table>

---

## Project Structure

```text
Foodie_Frontend-main/
├── public/                    # Static assets (images, favicon)
├── src/
│   ├── api/                   # Axios API modules
│   │   ├── auth.ts            # Login, register, OTP
│   │   ├── base.ts            # Axios instance & base config
│   │   ├── cart.ts            # Cart endpoints
│   │   ├── category.ts        # Menu categories
│   │   ├── dishes.ts          # Dish/menu endpoints
│   │   └── table.ts           # Table booking endpoints
│   │
│   ├── components/            # Shared UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── LoginRequired.tsx
│   │   └── cartControls.tsx
│   │
│   ├── hooks/                 # Custom React hooks
│   │   └── useAuth.ts
│   │
│   ├── routes/                # File-based routes (TanStack Router)
│   │   ├── __root.tsx
│   │   ├── index.tsx
│   │   ├── auth/              # /auth — login, register, OTP
│   │   └── public/            # /public — menu, cart, booking, profile
│   │       └── dishes/$menu.tsx # Dynamic dish detail route
│   │
│   ├── types/                 # TypeScript type definitions
│   ├── utils/                 # Helpers (e.g. auth checker)
│   ├── styles.css
│   └── main.tsx               # App entry point
│
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm**, **bun**, or your preferred package manager

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Foodie_Frontend-main

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://your-backend-api-url.com
```

### Run the Dev Server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Run Tests

```bash
npm run test
```

---

## Routing Overview

This project uses **TanStack Router's file-based routing** with `autoCodeSplitting` enabled, meaning each route is automatically split into its own JS chunk.

| Route | Description |
| :--- | :--- |
| `/` | Landing / home page |
| `/public` | Public layout (Header + Footer wrapper) |
| `/public/Menu` | Browse the dish menu |
| `/public/dishes/$menu` | Dynamic dish detail page |
| `/public/Cart` | Shopping cart |
| `/public/BookATable` | Table availability & booking |
| `/public/About` | About the restaurant |
| `/public/profile` | User profile (auth-protected) |
| `/auth/login` | Login |
| `/auth/Register` | Sign up |
| `/auth/verifyOtp` | OTP verification |

> ⚠️ **Deployment note:** Since this is a client-side rendered SPA, make sure your hosting platform is configured with a **fallback rewrite to `index.html`** for all unmatched routes (e.g., Appwrite Sites → set **Fallback file** to `index.html`, Vercel → `vercel.json` rewrite, Netlify → `_redirects`). Without this, refreshing on any non-root route will 404.

---

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is private and intended for personal/organizational use.

---

<div align="center">
  Made with ❤️ and 🍜 using React + TanStack Router
</div>