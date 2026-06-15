# NexShop — Full-Stack E-Commerce Platform

<div align="center">

![NexShop Banner](https://via.placeholder.com/1200x400/1a1a2e/e94560?text=NexShop+%E2%80%94+Premium+E-Commerce+Platform)

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql)](https://postgresql.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**A production-ready, full-featured e-commerce web application built for modern businesses.**
Dark/light themes · Fully responsive · Admin dashboard · Stripe payments · Auth system

[🎥 Full Demo Video](./public/demo.mp4) · [🚀 Live Preview](#) · [📖 Documentation](#-documentation) · [🛒 Buy on Envato](#)


</div>

---

<!-- ## 📽 Video Demos -->

<!-- > Click any thumbnail to watch the full walkthrough on YouTube.

| Demo | Description | Duration |
|------|-------------|----------|
| [![Full App Walkthrough](https://img.youtube.com/vi/YOUR_VIDEO_ID_1/mqdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1) | **Full App Walkthrough** — Complete tour of all 18 pages, light/dark mode, mobile responsiveness | ~8 min |
| [![Storefront Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID_2/mqdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2) | **Storefront & Shopping Flow** — Homepage → Browse → Product Detail → Cart → Checkout | ~5 min |
| [![Admin Panel Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID_3/mqdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3) | **Admin Dashboard** — KPI cards, revenue charts, product CRUD, order management | ~4 min |
| [![Auth System Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID_4/mqdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID_4) | **Auth System** — Login, Signup, Google OAuth, password reset, role-based access | ~3 min |
| [![Mobile & Dark Mode](https://img.youtube.com/vi/YOUR_VIDEO_ID_5/mqdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID_5) | **Mobile Responsive + Dark Mode** — Full mobile experience across all pages | ~3 min |

> **Replace** `YOUR_VIDEO_ID_*` with your actual YouTube video IDs once uploaded.

--- -->

## ✨ Features

### 🛒 Storefront
- **Homepage** — Full-bleed hero, category grid, flash sale countdown banner, featured products with tab filters, customer testimonials, newsletter signup
- **Product Listing** — Live search with debouncing, sidebar filters (category, price range, rating), grid/list view toggle, active filter chips, mobile filter drawer, loading skeletons
- **Product Detail** — Multi-image gallery with thumbnails, variant selector (size/color), quantity stepper, add to cart, wishlist, star ratings, review section with rating breakdown, related products
- **Cart** — Persistent cart (localStorage + DB sync), quantity stepper, item removal, coupon code (`NEXSHOP10`), free shipping progress bar, full order summary with tax
- **Checkout** — 3-step multi-page flow: shipping address → shipping method → payment (Stripe)
- **Wishlist** — Save products, move to cart, share wishlist

### 👤 Customer Account
- **Profile** — Edit name, email, phone, avatar upload (Cloudinary)
- **Address Book** — Default shipping address management
- **Order History** — Expandable order rows with visual progress tracker (Pending → Processing → Shipped → Delivered)
- **Password Management** — Change password with current password verification

### 🔐 Authentication
- **Login** — Email/password + Google OAuth + GitHub OAuth
- **Signup** — Full registration with password strength indicator, email verification flow
- **Forgot Password** — Email-based reset link with 15-minute expiry
- **Role-Based Access** — `USER` and `ADMIN` roles enforced via middleware

### ⚙️ Admin Panel
- **Dashboard** — KPI cards (revenue, orders, customers, products), revenue area chart, orders bar chart, status pie chart, revenue vs orders line comparison, recent orders table, top products leaderboard
- **Orders** — Status tabs, search, live status updater dropdown, export to CSV
- **Products** — Data table with search, bulk select/delete, publish/unpublish toggle, add/edit product drawer
- **Users** — User table, role toggle (USER ↔ ADMIN), delete user
- **Settings** — Store info, email config (Resend), payment gateway (Stripe), shipping rules, admin notifications

### 🎨 Design System
- **Themes** — Full light and dark mode via `next-themes`, no flash on load
- **Palette** — Deep Navy `#1a1a2e` · Crimson `#e94560` · Teal `#0f9b8e` · Amber `#f5a623`
- **Typography** — Playfair Display (headings) + DM Sans (body)
- **Responsive** — Mobile-first, tested from 320px to 1920px

---

## 🗂 Project Structure

```
nexshop/
├── app/
│   ├── (store)/                  # Public storefront
│   │   ├── page.tsx              # Homepage
│   │   ├── products/page.tsx     # Product listing
│   │   ├── products/[slug]/      # Product detail
│   │   ├── cart/page.tsx
│   │   ├── checkout/page.tsx
│   │   └── wishlist/page.tsx
│   ├── (auth)/                   # Auth pages (split layout)
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (account)/                # Protected customer pages
│   │   ├── account/page.tsx
│   │   └── orders/page.tsx
│   ├── (admin)/                  # Admin-only panel
│   │   ├── layout.tsx            # Collapsible sidebar + topbar
│   │   └── admin/
│   │       ├── page.tsx          # Dashboard with charts
│   │       ├── products/page.tsx
│   │       ├── orders/page.tsx
│   │       ├── users/page.tsx
│   │       └── settings/page.tsx
│   ├── api/                      # REST API route handlers
│   │   ├── auth/[...nextauth]/   # NextAuth handler
│   │   ├── auth/register/        # POST create account
│   │   ├── products/             # GET list, POST create
│   │   ├── products/[id]/        # GET, PATCH, DELETE
│   │   ├── orders/               # GET my orders, POST create
│   │   ├── orders/[id]/          # GET, PATCH status
│   │   ├── cart/                 # POST sync cart
│   │   ├── reviews/              # GET, POST review
│   │   ├── user/profile/         # GET, PATCH profile
│   │   ├── user/password/        # PATCH change password
│   │   └── admin/stats/          # GET dashboard KPIs
│   ├── layout.tsx                # Root layout + ThemeProvider
│   ├── not-found.tsx             # Custom 404 page
│   └── globals.css               # CSS design tokens
├── components/
│   ├── ui/                       # Button, Input, Badge, Card…
│   ├── shared/                   # Navbar, Footer, ThemeToggle
│   ├── store/                    # ProductCard, Hero, CategoryGrid…
│   ├── admin/                    # Charts, KPI cards, data tables
│   ├── auth/                     # Login/Signup forms
│   └── providers/                # ThemeProvider, SessionProvider
├── lib/
│   ├── prisma.ts                 # Prisma client singleton
│   ├── auth.ts                   # NextAuth config + helpers
│   ├── validations.ts            # Zod schemas
│   ├── api-helpers.ts            # Response helpers
│   └── utils.ts                  # cn(), formatPrice(), slugify()
├── store/
│   └── cart.ts                   # Zustand cart (persisted)
├── types/
│   ├── index.ts                  # All TypeScript types
│   └── next-auth.d.ts            # Extended session types
├── prisma/
│   ├── schema.prisma             # Full DB schema
│   └── seed.ts                   # Demo data seeder
├── middleware.ts                 # Route protection
├── tailwind.config.js
└── .env.example
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router, Server Components) |
| **Language** | TypeScript 5 (strict mode) |
| **Styling** | Tailwind CSS 3 + CSS custom properties |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **State Management** | Zustand 4 (cart, persisted to localStorage) |
| **Forms & Validation** | React Hook Form + Zod |
| **ORM** | Prisma 5 |
| **Database** | PostgreSQL (via Supabase or Neon) |
| **Authentication** | NextAuth.js 4 (credentials + Google OAuth) |
| **Payments** | Stripe (Elements + Webhooks) |
| **Image Storage** | Cloudinary |
| **Email** | Resend (transactional) |
| **Charts** | Recharts |
| **Deployment** | Vercel |

---

## 📋 Pages Overview

| Route | Page | Auth Required |
|-------|------|--------------|
| `/` | Homepage | Public |
| `/products` | Product listing with filters | Public |
| `/products/[slug]` | Product detail + reviews | Public |
| `/cart` | Shopping cart | Public |
| `/checkout` | Multi-step checkout | 🔒 Login |
| `/wishlist` | Saved products | Public |
| `/login` | Login (credentials + OAuth) | Public |
| `/signup` | Create account | Public |
| `/forgot-password` | Password reset | Public |
| `/account` | Profile & settings | 🔒 Login |
| `/orders` | Order history | 🔒 Login |
| `/admin` | Dashboard (KPIs + charts) | 🔒 Admin |
| `/admin/products` | Product management | 🔒 Admin |
| `/admin/orders` | Order management + graphs | 🔒 Admin |
| `/admin/users` | User management | 🔒 Admin |
| `/admin/settings` | Store configuration | 🔒 Admin |
| `/*` | 404 Not Found | Public |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database ([Supabase](https://supabase.com) recommended — free tier)
- Stripe account
- Google Cloud project (for OAuth)

### 1. Clone & Install

```bash
git clone https://github.com/alirazamehar732-hub/nexshop.git
cd nexshop
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your credentials:

```env
# Database (Supabase / Neon / local PostgreSQL)
DATABASE_URL="postgresql://postgres:password@localhost:5432/nexshop"

# NextAuth
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-key"
CLOUDINARY_API_SECRET="your-secret"

# Resend email
RESEND_API_KEY="re_..."
EMAIL_FROM="NexShop <hello@yourdomain.com>"
```

### 3. Database Setup

```bash
# Create tables from Prisma schema
npx prisma db push

# Generate Prisma client
npx prisma generate

# Seed with 20 products, users, orders (recommended)
npx prisma db seed
```

### 4. Run

```bash
npm run dev
# → http://localhost:3000
```

---

## 🌱 Demo Credentials

After running `npx prisma db seed`:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@nexshop.com` | `Admin1234!` |
| Customer | `sarah@example.com` | `Customer123!` |
| Customer | `james@example.com` | `Customer123!` |

**Coupon code:** `NEXSHOP10` — 10% off at checkout.

---

## 🗄 Database Schema

```
User          orders, reviews, wishlist, OAuth accounts
Category      products
Product       variants, reviews, orderItems, wishlist
Variant       size/color options per product
Order         items, shipping address (JSON snapshot)
OrderItem     product, quantity, price at purchase time
Review        rating 1–5, one per user per product
WishlistItem  saved products per user

NextAuth:
Account       OAuth provider tokens
Session       active login sessions
VerificationToken  email verification & password reset
```

**Key design decisions:**
- Address stored as JSON on Order — preserves delivery info even if user later updates theirs
- Price stored on OrderItem — historical orders unaffected by future price changes
- `@@unique([userId, productId])` on Review and WishlistItem enforces no-duplicate rule at the DB level

---

## 🔌 API Reference

All endpoints return `{ success: boolean, data?: T, message?: string }`.

### Products
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List with filters + pagination | Public |
| POST | `/api/products` | Create product | Admin |
| GET | `/api/products/:id` | Single product by ID or slug | Public |
| PATCH | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |

### Orders
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/orders` | My orders (paginated) | Login |
| POST | `/api/orders` | Create order | Login |
| GET | `/api/orders/:id` | Single order | Login |
| PATCH | `/api/orders/:id` | Update status | Admin |

### Auth & User
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| * | `/api/auth/[...nextauth]` | NextAuth (login, OAuth, session) |
| GET/PATCH | `/api/user/profile` | View/update profile |
| PATCH | `/api/user/password` | Change password |

### Other
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews?productId=` | Product reviews |
| POST | `/api/reviews` | Submit review |
| POST | `/api/cart` | Sync cart with DB |
| GET | `/api/admin/stats` | Dashboard KPIs |

**Product query parameters:**

| Param | Type | Example |
|-------|------|---------|
| `q` | string | `?q=headphones` |
| `category` | string | `?category=electronics` |
| `minPrice` | number | `?minPrice=50` |
| `maxPrice` | number | `?maxPrice=200` |
| `sort` | string | `?sort=price-asc` |
| `featured` | boolean | `?featured=true` |
| `page` | number | `?page=2` |
| `pageSize` | number | `?pageSize=24` |

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Set all environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Supabase (Database)

1. Create a project at [supabase.com](https://supabase.com)
2. Copy the **Session mode** connection string from **Settings → Database**
3. Paste it as `DATABASE_URL` in your environment
4. Run `npx prisma db push`

### Stripe Webhooks

Register this endpoint in your Stripe dashboard after deploying:

```
https://your-domain.com/api/webhooks/stripe
```

Listen for: `payment_intent.succeeded`, `payment_intent.payment_failed`

---

## 🧪 Scripts

```bash
npm run dev              # Development server → localhost:3000
npm run build            # Production build
npm run start            # Start production server
npm run lint             # ESLint

npx prisma db push       # Push schema to DB (no migration history)
npx prisma generate      # Regenerate Prisma client after schema changes
npx prisma studio        # Visual database browser
npx prisma db seed       # Seed with demo data
npx prisma migrate reset # Reset database (⚠️ deletes all data)
```

---

## 📦 What's Included

```
✅ 18 fully designed pages
✅ Light + dark mode (no flash on load)
✅ Mobile responsive (320px → 1920px)
✅ Complete auth system (credentials + Google OAuth)
✅ Role-based middleware (USER / ADMIN)
✅ PostgreSQL schema with Prisma ORM
✅ 16 REST API endpoints with Zod validation
✅ Zustand cart with localStorage persistence
✅ Admin dashboard with 4 Recharts chart types
✅ Product CRUD with drawer UI
✅ Order management with status workflow
✅ Customer order history with progress tracker
✅ Stripe payment integration (ready to wire)
✅ Cloudinary image upload (ready to wire)
✅ Resend email integration (ready to wire)
✅ Database seed with 20 products + demo orders
✅ Full TypeScript strict mode (zero `any`)
✅ .env.example with all variables documented
✅ Custom 404 page
✅ Open Graph metadata on all pages
```

---

## 🗺 Roadmap

- [ ] Stripe webhook handler for payment confirmation
- [ ] Product image upload via Cloudinary in admin panel
- [ ] Email templates (order confirmation, shipping update, welcome)
- [ ] Discount code management in admin
- [ ] Inventory alerts (low stock notifications)
- [ ] Customer review moderation in admin
- [ ] Sales analytics export (PDF / Excel)
- [ ] i18n internationalisation support
- [ ] Unit and integration tests (Jest + Playwright)

---

## 📜 License & Commercial Use

MIT License — free for personal and commercial projects.

**You can:**
- ✅ Use as a starter for client projects
- ✅ Build and sell SaaS products on top of this
- ✅ Modify and redistribute as a template

**You cannot:**
- ❌ Resell the original unmodified source code

---

## 📬 Contact & Support

- 🐛 **Bug reports** → [Open an issue](https://github.com/alirazamehar732-hub/nexshop/issues)
- 💬 **Questions** → [GitHub Discussions](https://github.com/alirazamehar732-hub/nexshop/discussions)
- 💼 **LinkedIn** → [linkedin.com/in/ali32](https://linkedin.com/in/ali32)
- 🐙 **GitHub** → [alirazamehar732-hub](https://github.com/alirazamehar732-hub)

---

## ⭐ Acknowledgements

- [Next.js](https://nextjs.org) — The React framework for production
- [Tailwind CSS](https://tailwindcss.com) — Utility-first CSS framework
- [Prisma](https://prisma.io) — Next-generation Node.js ORM
- [NextAuth.js](https://next-auth.js.org) — Authentication for Next.js
- [Zustand](https://zustand-demo.pmnd.rs) — Lightweight state management
- [Recharts](https://recharts.org) — Composable charting library
- [Radix UI](https://radix-ui.com) — Accessible, unstyled components
- [Lucide React](https://lucide.dev) — Beautiful icon library
- [Zod](https://zod.dev) — TypeScript-first schema validation

---

<div align="center">

Made with ❤️ by **Ali Raza Mehar**

[⭐ Star this repo](https://github.com/alirazamehar732-hub/nexshop) &nbsp;·&nbsp; [🛒 Buy on Envato](#) &nbsp;·&nbsp; [🍋 Buy on Gumroad](#)

</div>