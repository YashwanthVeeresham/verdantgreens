
import './config/loadEnv.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db.js';

import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import deliveryRoutes from './routes/deliveryRoutes.js';
import authRoutes from './routes/authRoutes.js';

const required = ['MONGO_URI', 'APP_SESSION_SECRET'];
const missing = required.filter((key) => !process.env[key]);
const invalid = [];

if (
  process.env.MONGO_URI &&
  /YOUR_DATABASE_PASSWORD|replace-with-/i.test(process.env.MONGO_URI)
) {
  invalid.push('MONGO_URI');
}

if (
  process.env.APP_SESSION_SECRET &&
  (
    process.env.APP_SESSION_SECRET.length < 32 ||
    /^(replace-with-|YOUR_GENERATED_SECRET$)/i.test(
      process.env.APP_SESSION_SECRET
    )
  )
) {
  invalid.push('APP_SESSION_SECRET');
}

if (missing.length) {
  console.error(
    `Missing required backend configuration: ${missing.join(', ')}.`
  );
  process.exit(1);
}

if (invalid.length) {
  const details = invalid.map((key) =>
    key === 'APP_SESSION_SECRET'
      ? `${key} must contain at least 32 non-placeholder characters`
      : `${key} must contain real Atlas credentials, not template placeholders`
  );

  console.error(`Invalid backend configuration: ${details.join('; ')}.`);
  process.exit(1);
}

const app = express();

const defaultOrigins = [
  'https://verdantgreens.onrender.com',
  'http://localhost:5173',
];

const allowedOrigins = (
  process.env.CORS_ORIGINS || defaultOrigins.join(',')
)
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.disable('x-powered-by');

// CORS must run before API routes.
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
        return callback(null, true);
      }

      const error = new Error('Origin not allowed by CORS');
      error.status = 403;

      return callback(error);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
  })
);

app.use(helmet());

app.use(express.json({ limit: '32kb' }));

app.use(
  morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev')
);

app.get('/api/health', (_req, res) => {
  res.json({ success: true });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/delivery', deliveryRoutes);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('Request failed:', err.message);

  const status = err.status || err.statusCode || 500;

  res.status(status).json({
    success: false,
    message:
      status === 403
        ? 'Origin not allowed'
        : status < 500
          ? err.message
          : 'Internal server error',
  });
});

const port = Number(process.env.PORT || 5000);

connectDB()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`Verdant API listening on port ${port}`);
      console.log('Allowed frontend origins:', allowedOrigins);
    });
  })
  .catch((error) => {
    const message = String(
      error?.message || 'Unknown database error'
    ).replace(
      /mongodb(?:\+srv)?:\/\/[^\s'"`]+/gi,
      '[redacted MongoDB connection string]'
    );

    console.error('Database connection failed:', message);
    process.exit(1);
  });

export default app;
