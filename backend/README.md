# Verdant API

Express API backed by MongoDB. `src/config/loadEnv.js` loads `backend/.env` by resolving from its own module path, independent of the terminal working directory. `backend/.env` is created from `.env.example` with placeholders; replace `YOUR_DATABASE_PASSWORD` with the Atlas database password and `YOUR_GENERATED_SECRET` with a random secret of at least 32 characters before starting. The server refuses template values and never prints them. MongoDB must support transactions for checkout.

```sh
npm install
npm run dev
```

The API listens on port 5000 by default. `npm run start` starts the production server. `npm run seed` replaces the product catalog and assigns 100 units of stock to each seeded product; it deletes current products, so use only on a disposable database.

The catalog and delivery lookup are public. Account registration/login use email or phone plus password and issue a signed HTTP-only cookie. Orders, individual order reads, checkout, and payment verification require authentication. The API associates orders with the authenticated user, computes prices from MongoDB, checks inventory, and performs stock decrement plus order creation in a transaction.

To provision one default customer account, set `DEFAULT_USER_NAME`, `DEFAULT_USER_EMAIL`, and a unique `DEFAULT_USER_PASSWORD` (10–128 characters) in `backend/.env`, then run `npm run seed:user` from `backend/`. This command creates the user only when that email is not already present; it never resets an existing password. No default password is committed to the repository.

Set `CORS_ORIGINS` to the exact frontend origin(s). In production set `NODE_ENV=production` so session cookies use `Secure`. Do not commit `.env` files. Rotate any credential exposed in earlier revisions.
