<div align="center">
  <img width="110" alt="Saffron & Salt Logo" src="https://github.com/user-attachments/assets/3f8f5319-74a3-4025-8e09-337f47468342" />

  <h1>Saffron & Salt</h1>
  <h3>A modern restaurant ordering & table booking web application</h3>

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

**Saffron & Salt** is a customer-facing restaurant web application where guests can explore a curated menu, customize and add dishes to their cart, reserve a dining table, and manage their user profile — all wrapped in a smooth, responsive interface. Built with **React 19**, **TypeScript**, and **TanStack Router's file-based routing** with automatic **code splitting**, the application features a modular API layer, local structured data mocks, and **OTP-based authentication**.

---

## Features

| Feature | Description |
| :--- | :--- |
| 🔐 **Authentication** | Complete user registration, login, and OTP verification flow |
| 🍔 **Dynamic Menu** | Browse curated dishes by category with rich dish detail views |
| 🛒 **Cart System** | Add, update, and manage cart items using reusable cart controls |
| 📅 **Table Booking** | Search availability and reserve restaurant tables in real time |
| 👤 **Profile Management** | View and manage user account details (auth-protected) |
| 🎨 **Brand Identity** | Custom `BrandLogo` component and cohesive visual styling |
| 🎬 **Smooth Animations** | Fluid page transitions and micro-interactions powered by Framer Motion |
| 🧭 **File-based Routing** | Auto code-split routes managed via `@tanstack/router-plugin` |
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
- 🌐 Axios — API client & base configuration
- 🎬 Framer Motion — UI & route animations
- 🎯 Lucide React / React Icons / Heroicons
- 🔔 Sonner — toast notifications
- 🧪 Vitest + Testing Library — unit & component testing

    </td>
  </tr>
</table>

---

## Project Structure

```text
saffron-and-salt/
├── public/                        # Static assets (images, favicon)
├── src/
│   ├── api/                       # API service modules
│   │   ├── auth.ts                # Login, registration, and OTP verification
│   │   ├── base.ts                # Base API configuration & client setup
│   │   ├── cart.ts                # Cart operations & state endpoints
│   │   ├── category.ts            # Menu category endpoints
│   │   ├── dishes.ts              # Dish catalog & detail endpoints
│   │   └── table.ts               # Table availability & booking endpoints
│   │
│   ├── components/                # Reusable UI components
│   │   ├── BrandLogo.tsx          # Custom Saffron & Salt brand logo component
│   │   ├── Header.tsx             # Responsive navigation header
│   │   ├── Footer.tsx             # Site footer
│   │   ├── LoginRequired.tsx      # Auth guard wrapper for protected views
│   │   └── cartControls.tsx       # Quantity & cart action controls
│   │
│   ├── data/                      # Local structured JSON datasets
│   │   ├── categories.json        # Menu categories data
│   │   ├── dishes.json            # Full menu & dish details data
│   │   ├── tables.json            # Restaurant table layouts & capacity data
│   │   └── users.json             # Mock user records
│   │
│   ├── hooks/                     # Custom React hooks
│   │   └── useAuth.ts             # Authentication state & session hook
│   │
│   ├── routes/                    # File-based routes (TanStack Router)
│   │   ├── __root.tsx             # Root layout shell
│   │   ├── index.tsx              # Root entry redirect / landing route
│   │   ├── auth/                  # /auth layout & authentication routes
│   │   │   ├── route.tsx          # Auth layout wrapper
│   │   │   ├── login.tsx          # User login page
│   │   │   ├── Register.tsx       # User registration page
│   │   │   └── verifyOtp.tsx      # OTP verification page
│   │   └── public/                # /public layout & customer-facing routes
│   │       ├── route.tsx          # Public layout wrapper (Header + Footer)
│   │       ├── index.tsx          # Restaurant home / showcase page
│   │       ├── About.tsx          # About Saffron & Salt
│   │       ├── Menu.tsx           # Interactive dish menu
│   │       ├── Cart.tsx           # Shopping cart & checkout summary
│   │       ├── BookATable.tsx     # Table reservation system
│   │       ├── profile.tsx        # Protected user profile page
│   │       └── dishes/
│   │           └── $menu.tsx      # Dynamic dish detail route
│   │
│   ├── types/                     # TypeScript interfaces & types
│   │   ├── auth.ts
│   │   ├── cart.ts
│   │   ├── category.ts
│   │   ├── dishes.ts
│   │   └── table.ts
│   │
│   ├── utils/                     # Utility helpers
│   │   └── authChecker.ts         # Session & token validation helper
│   │
│   ├── App.css                    # Component-level custom styles
│   ├── styles.css                 # Global styles & Tailwind CSS v4 imports
│   ├── logo.svg                   # Vector brand asset
│   ├── main.tsx                   # Application entry point
│   ├── reportWebVitals.ts         # Performance metrics reporting
│   └── routeTree.gen.ts           # Auto-generated TanStack Router tree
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
cd saffron-and-salt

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

The application will be available at **http://localhost:3000**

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

This project uses **TanStack Router's file-based routing** (`src/routeTree.gen.ts`) with automatic code splitting enabled, ensuring each route loads only the JavaScript chunk it needs.

| Route | File | Description |
| :--- | :--- | :--- |
| `/` | `src/routes/index.tsx` | Entry landing / redirect route |
| `/public` | `src/routes/public/index.tsx` | Saffron & Salt main home page |
| `/public/Menu` | `src/routes/public/Menu.tsx` | Browse the full restaurant menu |
| `/public/dishes/$menu` | `src/routes/public/dishes/$menu.tsx` | Dynamic single dish detail view |
| `/public/Cart` | `src/routes/public/Cart.tsx` | Shopping cart & order summary |
| `/public/BookATable` | `src/routes/public/BookATable.tsx` | Real-time table availability & booking |
| `/public/About` | `src/routes/public/About.tsx` | About Saffron & Salt |
| `/public/profile` | `src/routes/public/profile.tsx` | User profile (auth-protected) |
| `/auth/login` | `src/routes/auth/login.tsx` | User login |
| `/auth/Register` | `src/routes/auth/Register.tsx` | New account registration |
| `/auth/verifyOtp` | `src/routes/auth/verifyOtp.tsx` | One-time password (OTP) verification |

> ⚠️ **Deployment note:** Because this is a client-side rendered SPA, configure your hosting platform with a **fallback rewrite to `index.html`** for all unmatched routes (e.g., Appwrite Sites → set **Fallback file** to `index.html`, Vercel → `vercel.json` rewrite, Netlify → `_redirects`). Without this, refreshing on nested routes will return a `404`.

---

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is private and intended for personal/organizational use.

---

<div align="center">
  Made with ❤️ and 🧂 for <strong>Saffron & Salt</strong> using React + TanStack Router
</div>