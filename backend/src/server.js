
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

// ==========================================
// 1. REQUIRED ENVIRONMENT VALIDATION
// ==========================================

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

// ==========================================
// 2. EXPRESS APPLICATION
// ==========================================

const app = express();

app.disable('x-powered-by');

// ==========================================
// 3. CORS CONFIGURATION
// ==========================================

// Add your actual Hostinger frontend domain
// in Hostinger Environment Variables: CORS_ORIGINS

const defaultOrigins = [
  'http://localhost:5173',
];

const allowedOrigins = (
  process.env.CORS_ORIGINS || defaultOrigins.join(',')
)
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without an Origin header,
      // such as server-to-server and health checks.
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/+$/, '');

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      console.warn('Blocked CORS origin:', origin);

      const error = new Error('Origin not allowed by CORS');
      error.status = 403;

      return callback(error);
    },

    credentials: true,

    methods: [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE',
      'OPTIONS',
    ],

    allowedHeaders: [
      'Content-Type',
      'Authorization',
    ],

    optionsSuccessStatus: 204,
  })
);

// ==========================================
// 4. SECURITY & MIDDLEWARE
// ==========================================

app.use(helmet());

app.use(express.json({ limit: '32kb' }));

app.use(
  morgan(
    process.env.NODE_ENV === 'production'
      ? 'combined'
      : 'dev'
  )
);

// ==========================================
// 5. HEALTH CHECK
// ==========================================

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Verdant Greens API is running',
  });
});

// ==========================================
// 6. API ROUTES
// ==========================================

app.use('/api/auth', authRoutes);

app.use('/api/products', productRoutes);

app.use('/api/orders', orderRoutes);

app.use('/api/delivery', deliveryRoutes);

// ==========================================
// 7. GLOBAL ERROR HANDLER
// ==========================================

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

// ==========================================
// 8. START SERVER
// ==========================================

const port = Number(process.env.PORT || 5000);

connectDB()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`Verdant API listening on port ${port}`);

      console.log(
        'Allowed frontend origins:',
        allowedOrigins
      );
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
