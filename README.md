<div align="center">

# ✨ SAUDI BRAND | سعودي براند

### Luxury Arabic (RTL) Full-Stack E-Commerce Platform & Mini-ERP Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-saudi--brand.vercel.app-b18a50?style=for-the-badge&logo=vercel&logoColor=white)](https://saudi-brand.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%2F6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

<br />

![SAUDI BRAND Desktop & Mobile Preview](./docs/preview.jpg)

</div>

---

## 📖 Overview

**SAUDI BRAND (سعودي براند)** is a production-ready, full-stack e-commerce platform and integrated operations dashboard designed for a luxury cosmetics, perfumes, skincare, haircare, handmade, and gifts brand serving customers across Egypt.

Built with a **mobile-first Arabic (RTL)** luxury aesthetic (`#FAF7F2` warm ivory & `#B18A50` burnished gold), the platform bridges **frictionless WhatsApp-assisted shopping** for customers with a **comprehensive Admin & Financial Mini-ERP** for store owners.

---

## ✨ Key Features

### 🛍️ Customer Storefront
- **Luxury Arabic RTL Experience:** Custom warm ivory & gold design system powered by Tailwind CSS v4 and Cairo typography, fully responsive across mobile, tablet, and desktop.
- **Dynamic Catalog & Filtering:** Browse by categories, search products instantly, inspect rich product detail pages with discounts, original vs. sale pricing, and stock status.
- **Smart Persistent Cart:** Powered by Zustand for instant state updates, quantity controls, and automatic order/shipping calculation.
- **1-Click Quick Buy & WhatsApp Commerce:**
  - Customers can place orders directly from any product with minimal friction.
  - Orders are persisted immediately to MongoDB while generating a pre-formatted WhatsApp confirmation message routed dynamically to the store's Orders WhatsApp number configured in the dashboard.
- **Social Sharing Ready (Open Graph):** Pre-configured Open Graph & Twitter Card meta tags so shared links render crisp brand previews on WhatsApp, Facebook, and Telegram.
- **Polished UX & Validation:** Non-intrusive toast notifications via Sonner and custom client-side validation.

### 📊 Admin Dashboard & Mini-ERP
- **Analytics Overview:** Real-time store KPIs and interactive sales/revenue charts powered by Recharts.
- **Financial & Profit/Loss Engine:**
  - Tracks Gross Revenue, Cost of Goods Sold (COGS), Operating Expenses by category, **Waste & Spoilage Tracking**, and Net Profit Margin across daily, monthly, yearly, and custom date ranges.
- **Products & Inventory Management:**
  - Full CRUD with Cloudinary image uploads or direct URLs, featured product pinning, product duplication, cost/profit margin preview, low-stock alerts, and **inline Quick-Add Category** directly from the product modal.
- **Categories Management:** Full CRUD with instant toggle (active/inactive) and safe deletion (blocks deleting categories that still have linked products to maintain database integrity).
- **Orders Management:** End-to-end order lifecycle tracking (`pending`, `confirmed`, `completed`, `cancelled`) with customer and shipping details.
- **Role-Based Access Control (RBAC):**
  - Granular permissions system (`manage_products`, `manage_categories`, `manage_orders`, `view_overview`, `manage_admins`, `manage_settings`, `manage_finance`) with Super Admin & Sub-Admin roles.
- **Dynamic Store Settings:** Live control over WhatsApp contact channels (Orders & Support), shipping fees, and store metadata without code changes.

### ⚡ Performance & Security Engineering
- **Route-Level Code Splitting:** All admin pages and heavy charting libraries (Recharts) are lazily loaded via React Router v8, keeping the customer storefront bundle lean (**~168 KB gzipped**).
- **Hardened Backend:** JWT authentication via HTTP-only cookies, `bcrypt` password hashing, `helmet` security headers, strict CORS policy, `express-validator` input validation, and centralized error handling.
- **Serverless Ready:** Configured for seamless deployment on Vercel (Frontend & Backend) + MongoDB Atlas + Cloudinary.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v8 |
| **State & Data** | TanStack React Query v5, Zustand |
| **UI & Charts** | Recharts, Lucide React, Sonner |
| **Backend** | Node.js, Express 5, TypeScript |
| **Database** | MongoDB Atlas, Mongoose 9 |
| **Media & Email** | Cloudinary, Multer, Nodemailer |
| **Auth & Security** | JWT, HTTP-only Cookies, Bcrypt, Helmet, CORS, Express Validator |
| **Deployment** | Vercel (Serverless Backend + Static Frontend) |

---

## 📁 Project Structure

```text
SAUDI-BRAND/
├── docs/
│   └── preview.jpg              # Desktop & Mobile showcase banner
├── frontend/
│   ├── public/                  # Static brand assets & logo
│   └── src/
│       ├── app/                 # Router (with lazy admin routes) & providers
│       ├── components/          # Shared UI kit, layout & homepage sections
│       ├── features/
│       │   ├── admin/           # Dashboard pages, modular product components & API
│       │   ├── auth/            # Admin auth store & guards
│       │   ├── cart/            # Persistent cart state & drawer
│       │   ├── checkout/        # Checkout & order success flows
│       │   ├── pages/           # Policy & About pages
│       │   ├── products/        # Catalog, Product Detail & Quick Buy modal
│       │   └── settings/        # Dynamic store settings store
│       ├── lib/                 # API client, formatters & WhatsApp helpers
│       └── types/               # Shared TypeScript interfaces
└── backend/
    ├── app.ts                   # Express app, DB connection, middleware & routes
    └── src/
        ├── auth/                # Authentication & JWT cookie flows
        ├── cart/                # Cart endpoints
        ├── category/            # Category CRUD + safe delete validation
        ├── finance/             # Revenue, COGS, expenses & waste analytics
        ├── middlewares/         # Auth, RBAC permissions & validation handlers
        ├── order/               # Order placement & lifecycle management
        ├── product/             # Product CRUD + Cloudinary upload
        ├── setting/             # Dynamic store settings
        └── user/                # Admin users & RBAC management
```

---

## 🔌 API Modules Overview

| Base Route | Description |
| :--- | :--- |
| `/api/auth` | Login, logout, current session & token verification |
| `/api/product` | Public catalog queries & admin product CRUD |
| `/api/category` | Public categories & admin category CRUD (with safe delete) |
| `/api/order` | Order placement (checkout & quick buy) & admin order management |
| `/api/cart` | Cart operations |
| `/api/finance` | Financial summaries, expenses, and waste/spoilage records |
| `/api/settings` | Store configuration & WhatsApp contact channels |
| `/api/user` | Admin user management & granular RBAC permissions |

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- **Node.js** `>= 20`
- **MongoDB** (Local or MongoDB Atlas)
- **Cloudinary** account (for product image uploads)

### 1. Clone the Repository
```bash
git clone https://github.com/Mahmoud3zb/SAUDI-BRAND--------------.git
cd SAUDI-BRAND--------------
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
```
Configure `backend/.env`:
```env
PORT=3000
DB_URL=your_mongodb_connection_string
DB_NAME=SAUDI-BRAND
secretKey=your_jwt_secret_key
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Run the backend server:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
```
Configure `frontend/.env`:
```env
VITE_API_URL=http://localhost:3000/api
```
Run the frontend dev server:
```bash
npm run dev
```

---

## 👨‍💻 Author

**Mahmoud 3zb** — Full-Stack Developer

- GitHub: [@Mahmoud3zb](https://github.com/Mahmoud3zb)
- Facebook: [Mahmoud Azaab](https://www.facebook.com/mahmoud.azaab.376)

---

<div align="center">
  <sub>Built with care for <strong>SAUDI BRAND COSMETICS</strong> ✨</sub>
</div>

