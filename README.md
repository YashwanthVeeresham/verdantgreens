# Verdant Microgreens Global

React and Vite storefront with an Express and MongoDB API.

## Requirements

- Node.js 20.19 or newer (or 22.12 or newer) and npm.
- MongoDB, configured with a URI in `backend/.env`. Checkout uses MongoDB transactions, so the MongoDB deployment must support transactions (Atlas or a replica set).

## Setup

Install frontend dependencies from the repository root:

```sh
npm install
```

Install backend dependencies:

```sh
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`. Set `MONGO_URI`, a unique random `APP_SESSION_SECRET` of at least 32 characters, and `CORS_ORIGINS` for the frontend origin. The `.env` file is ignored by Git.

Start the backend in one terminal:

```sh
cd backend
npm run dev
```

The API listens on port 5000 by default. Start the frontend in a second terminal from the repository root:

```sh
npm run dev
```

Vite serves the frontend on port 5173. Set `VITE_API_URL` in a root `.env` only when the API is not at `http://localhost:5000/api`.

New customers register with an email or phone number and a password of at least 10 characters. The API issues an HTTP-only session cookie. Order history and checkout require this session; the frontend does not store the session token.

## Catalog inventory

Product records require a non-negative `stock` value for checkout. The seed command recreates the seeded catalog with 100 units per item and **deletes existing product records**, so do not run it against production data. For existing catalogs, initialize inventory deliberately before accepting checkout, for example by setting each product's stock in the database. Checkout atomically decrements stock and creates the order in a MongoDB transaction.

The catalog API returns products without stock counts. The server calculates prices, coupon discounts, shipping, and totals. Active coupons are `HYD15` (15% off) and `MORNING20` (20% off orders of ₹299 or more).

## Existing database rollout

The schema adds authenticated ownership to new orders and stock to products. Existing orders do not have an authenticated owner, so they will not appear in customer history until an administrator verifies ownership and backfills `customerId`; do not infer ownership from a name or unverified phone number. Existing product stock is not guessed: set each product's real stock count before enabling checkout. No production data migration has been run. Accounts currently authenticate by password, but email/phone ownership verification and password recovery are not implemented.

## Build and preview

```sh
npm run build
npm run preview
```

The backend runs directly on Node.js (`npm run start`); it has no separate compile step. Configure a production MongoDB URI, session secret, frontend origin, and `NODE_ENV=production` before deployment. Rotate any database credential that was previously committed to source control.
