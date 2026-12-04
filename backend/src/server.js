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
if (process.env.MONGO_URI && /YOUR_DATABASE_PASSWORD|replace-with-/i.test(process.env.MONGO_URI)) invalid.push('MONGO_URI');
if (process.env.APP_SESSION_SECRET && (process.env.APP_SESSION_SECRET.length < 32 || /^(replace-with-|YOUR_GENERATED_SECRET$)/i.test(process.env.APP_SESSION_SECRET))) invalid.push('APP_SESSION_SECRET');
if (missing.length) {
  console.error(`Missing required backend configuration: ${missing.join(', ')}. Set these in backend/.env.`);
  process.exit(1);
}
if (invalid.length) {
  const details = invalid.map((key) => key === 'APP_SESSION_SECRET' ? `${key} must contain at least 32 non-placeholder characters` : `${key} must contain real Atlas credentials, not template placeholders`);
  console.error(`Invalid backend configuration: ${details.join('; ')}. Update backend/.env.`);
  process.exit(1);
}

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    console.warn('CORS blocked:', { origin, allowedOrigins });
    const err = new Error('Origin not allowed');
    err.status = 403;
    return callback(err);
  },
  credentials: true
}));
app.use(express.json({ limit: '32kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/api/health', (_req, res) => res.json({ success: true }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/delivery', deliveryRoutes);

app.use((err, _req, res, _next) => {
  console.error('Request failed:', err.stack || err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.status ? err.message : 'Internal server error'
  });
});

const port = Number(process.env.PORT || 5000);
connectDB()
  .then(() => app.listen(port, '0.0.0.0', () => console.log(`Verdant API listening on port ${port}`)))
  .catch((error) => {
    const message = String(error?.message || 'Unknown database error').replace(/mongodb(?:\+srv)?:\/\/[^\s'"`]+/gi, '[redacted MongoDB connection string]');
    console.error('Database connection failed:', message);
    process.exit(1);
  });

export default app;