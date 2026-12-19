<img width="1892" height="967" alt="image" src="https://github.com/user-attachments/assets/2333a477-2d75-4e7f-b577-db4884c46f29" />
<img width="1891" height="970" alt="image" src="https://github.com/user-attachments/assets/81ebf6c8-9c92-44c6-9112-08191cb51833" />

# ShopSphere – World of Shopping

A complete full-stack e-commerce platform: browse products, cart, checkout,
orders, admin dashboard and a retailer portal.

**Stack:** React + Tailwind CSS (frontend) · Node.js + Express (backend) ·
MongoDB Atlas + Mongoose (database) · JWT + bcrypt (auth) · Render (hosting)

---

## 1. Project architecture

The app is split into **three big pieces** that talk to each other:

```
┌──────────────────────────────┐        ┌──────────────────────────────┐        ┌──────────────────┐
│  1. FRONTEND (React)         │  HTTP  │  2. BACKEND (Express API)    │ Mongoose│  3. DATABASE     │
│  - What users see & click    │ ◄────► │  - The "brain" of the app    │ ◄────► │  MongoDB Atlas   │
│  - Pages, components, forms  │  JSON  │  - Validates, authenticates  │ driver  │  (cloud, in the  │
│  - Runs in the browser       │        │  - Talks to the database     │        │   internet)      │
│  Hosted: Render Static Site  │        │  Hosted: Render Web Service  │        │                  │
└──────────────────────────────┘        └──────────────────────────────┘        └──────────────────┘
```

### How a request flows (example: "add to cart")

1. **Browser (React)** – user clicks *Add to Cart* → React sends a `fetch()`
   POST request to `https://api.shopsphere.com/api/cart` with the product id
   and the JWT token in the `Authorization` header.
2. **Express (backend)** – middleware checks the token (is this user logged
   in?), the controller validates the input, then asks Mongoose to save it.
3. **MongoDB Atlas** – stores the document; the result travels back:
   Express → JSON response → React updates the UI with `useState`.

### Key concepts (plain English)

| Concept | What it means |
|---|---|
| **Component** | A reusable, self-contained piece of UI (Navbar, ProductCard). |
| **Props** | Read-only values a parent passes down to a child component. |
| **useState** | React "memory" – keeps a value that re-renders the UI when it changes. |
| **useEffect** | Runs code after render – e.g. fetch products from the API. |
| **JWT** | A signed "ticket" proving the user is logged in. Sent with each API request. |
| **bcrypt** | Hashes passwords so even we never store the real password. |
| **Mongoose** | A library that defines "shapes" (models) for documents in MongoDB. |
| **REST API** | Standard URL + HTTP verb conventions: `GET /api/products`, `POST /api/orders`. |
| **Role-based auth** | Routes check `req.user.role`: `customer`, `retailer` or `admin`. |

---

## 2. Folder structure (target)

```
shopsphere/
├── client/                        # ── React frontend ──
│   ├── public/                    # static files (images, favicon)
│   ├── src/
│   │   ├── utils/api.js           # fetch wrapper + JWT handling (THE api helper)
│   │   ├── components/
│   │   │   ├── layout/            # Navbar, Footer, Hero
│   │   │   ├── product/           # ProductCard, ProductGrid, Filters – Step 4
│   │   │   ├── cart/              # CartItem, CartSummary – Step 12
│   │   │   └── common/            # Spinner, Rating, Pagination – Step 4
│   │   ├── pages/                 # Home, Products, ProductDetail, Cart,
│   │   │                          # Checkout, Orders, Login, Register, Profile,
│   │   │                          # admin/ (Dashboard, Products, Orders, Customers)
│   │   ├── context/               # Auth (JWT), Cart, Orders, Products, …
│   │   ├── utils/                 # api.js (fetch+JWT), formatters, storage
│   │   ├── App.jsx                # route definitions + page layout
│   │   ├── main.jsx               # entry point
│   │   └── index.css              # Tailwind + ShopSphere theme
│   ├── index.html
│   ├── vite.config.js             # dev server + /api proxy → :5000
│   └── package.json
│
├── server/                        # ── Express backend ──
│   ├── config/db.js               # MongoDB connection
│   ├── models/                    # User.js, Product.js, Order.js
│   ├── routes/                    # auth, products, orders, admin
│   ├── middleware/auth.js         # protect (JWT) + adminOnly (role)
│   ├── utils/generateToken.js     # signs JWTs
│   ├── seed.js                    # sample products + demo admin
│   └── index.js                   # entry point – creates the Express app
│
├── .env.example                   # template for .env (real .env is gitignored)
├── DEPLOY.md                      # MongoDB Atlas + Render deploy guide
├── docs/                          # step-by-step learning notes
├── .gitignore
└── README.md                      # ← this file
```

---

## 3. Development roadmap

- [x] **Step 1** – Explain architecture
- [x] **Step 2** – Folder structure
- [x] **Step 3** – Set up React frontend (Vite + Tailwind + brand shell)
- [x] **Step 4** – Homepage + reusable components
- [x] **Step 5** – React lesson: components, props, useState, useEffect, map()
- [x] **Step 6** – Express backend setup (`server/index.js`)
- [x] **Step 7** – Connect MongoDB (`.env` → MONGODB_URI)
- [x] **Step 8** – Mongoose models (User, Product, Order)
- [x] **Step 9** – REST APIs (auth, products, orders, admin)
- [x] **Step 10** – Connect React ↔ backend with Fetch API (`utils/api.js`)
- [x] **Step 11** – Authentication (JWT + bcrypt)
- [x] **Step 12** – Cart & checkout (orders saved in MongoDB)
- [x] **Step 13** – Admin dashboard (stats, CRUD, order status – API-backed)
- [ ] **Step 14** – Retailer functionality (Phase 2)
- [ ] **Step 15** – Testing
- [ ] **Step 16** – Deploy on Render → guide in **DEPLOY.md**

---

## 4. Running the app (frontend + backend)

Two terminals – one for each half of the app:

```powershell
# ── First time only ──
Copy-Item .env.example .env     # then edit .env: MONGODB_URI + JWT_SECRET
npm run setup                   # installs root (API) + client dependencies

# ── Terminal 1: API server → http://localhost:5000 ──
npm run dev:server

# ── Terminal 2: React frontend → http://localhost:5173 ──
npm run dev:client
```

Open **http://localhost:5173** – Vite proxies everything under `/api` to
the backend, so the browser only ever talks to one address.

On first boot the server seeds 27 sample products and the demo admin
(`admin@shopsphere.com` / `admin123` at `/admin/login`).

**No MongoDB yet?** Follow **DEPLOY.md** – it sets up a free MongoDB
Atlas cluster in ~10 minutes (and shows how to deploy to Render).

**Requirements:** Node.js 20.19 or newer (https://nodejs.org – LTS version).
