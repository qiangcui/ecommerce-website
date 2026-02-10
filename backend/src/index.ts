import { config } from 'dotenv';
import { resolve } from 'path';

// Load backend/.env (ensures STRIPE_SECRET_KEY etc. are loaded when run from repo root)
config({ path: resolve(__dirname, '../.env') });
import express from 'express';
import cookieParser from 'cookie-parser';
import cron from 'node-cron';
import { setupCors } from './cors';
import { setupAuthRoutes, getCurrentUser } from './auth';
import { setupStoreRoutes } from './routes/store';
import { setupDashboardRoutes } from './routes/dashboard';
import { setupStripeWebhook } from './routes/webhooks/stripe';
import { runMigrations } from './db';
import { runCloverSync } from './clover-sync';
import { isCloverConfigured } from './clover-client';

const app = express();
app.set('trust proxy', 1);

app.use(cookieParser());
setupCors(app);

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Stripe webhook first (must use raw body; register before express.json())
setupStripeWebhook(app);

app.use(express.json());

// Auth (signup, login, logout, me, forgot-password, reset-password)
setupAuthRoutes(app);

// Storefront API (public)
setupStoreRoutes(app);

// Dashboard API (auth required)
setupDashboardRoutes(app, getCurrentUser);

const PORT = process.env.PORT || 4000;

function startCloverSyncSchedule() {
  if (!isCloverConfigured()) return;
  const cronExpr = process.env.CLOVER_SYNC_CRON || '*/10 * * * *'; // every 10 minutes
  cron.schedule(cronExpr, async () => {
    const result = await runCloverSync();
    if (result.error) console.error('Clover scheduled sync error:', result.error);
    else if (result.synced > 0) console.log(`Clover sync: ${result.synced} item(s) updated.`);
  });
  console.log(`Clover sync scheduled: ${cronExpr}`);
}

async function start() {
  // Run schema on startup (idempotent: IF NOT EXISTS, ON CONFLICT)
  if (process.env.RUN_MIGRATIONS !== 'false') {
    await runMigrations();
    console.log('Database schema applied.');
  }
  // One-time Clover → DB sync on startup so product list is populated before first request
  if (isCloverConfigured()) {
    const result = await runCloverSync();
    if (result.error) console.error('Clover initial sync error:', result.error);
    else if (result.synced > 0) console.log(`Clover initial sync: ${result.synced} item(s).`);
    else console.log('Clover initial sync: 0 items (Clover may have no items, or check CLOVER_API_TOKEN / CLOVER_MERCHANT_ID).');
  } else {
    console.log('Clover not configured (set CLOVER_API_TOKEN, CLOVER_MERCHANT_ID, CLOVER_BASE_URL). Product table will stay empty until you configure Clover and run POST /api/dashboard/clover/sync or load the product list.');
  }
  startCloverSyncSchedule();
  app.listen(PORT, () => {
    console.log(`Clover ecommerce backend listening on port ${PORT}`);
  });
}
start().catch((e) => {
  console.error('Startup error:', e);
  process.exit(1);
});
