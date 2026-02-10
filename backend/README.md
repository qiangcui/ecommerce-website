# Clover ecommerce backend

Backend for the Clover ecommerce flow: PostgreSQL, same auth as [gloria-food-delivery-service](https://github.com/gloria-food-delivery-service), Stripe (Payment Intents, card/Apple Pay/Google Pay), booking-in-checkout, Clover catalog and optional order sync, merchant dashboard (orders, stats, inventory CRUD, booking slot blocks), and EZRentOut sync when an order is completed.

## Environment variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` or `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | PostgreSQL connection |
| `CLOVER_API_TOKEN`, `CLOVER_MERCHANT_ID`, `CLOVER_BASE_URL` | Clover API (catalog, optional order creation) |
| `STRIPE_SECRET_KEY` | Stripe API key (PaymentIntents, webhook verification) |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret for Stripe (`whsec_...`) |
| `EZRENTOUT_SUBDOMAIN`, `EZRENTOUT_API_TOKEN` | EZRentOut API; set `EZRENTOUT_ENABLED=true` to sync orders |
| `APP_URL` | Base URL for password-reset links (optional) |
| `NODE_ENV` | `production` / `development` |
| `RUN_MIGRATIONS` | Set to `false` to skip migrations on startup (default: run automatically) |
| `CLOVER_SYNC_CRON` | Cron for Clover → DB sync (default: `*/10 * * * *`, every 10 min). Only used when Clover is configured. |
| `PORT` | Server port (default 4000) |

Copy `.env.example` to `.env` and fill in values.

## Docker (Postgres + ngrok)

From the **ecommerce-website** repo root (not `backend/`):

1. **Set ngrok in repo root `.env`:**  
   `NGROK_AUTHTOKEN` (from [dashboard.ngrok.com](https://dashboard.ngrok.com)) and `NGROK_DOMAIN` (your reserved domain, e.g. `nonremedially-unparticipant-marica.ngrok-free.dev`).

2. **Connect the backend to the database:**  
   In `backend/.env` set:
   ```env
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ecommerce_web
   ```
   This matches the Postgres service in `docker-compose.yml` (user `postgres`, password `postgres`, database `ecommerce_web`).

3. **Start frontend and backend together (from repo root):**  
   `npm run dev`  
   This runs the frontend (Vite, port 3000) and backend (port 4000) with hot reload. Migrations run on backend startup.

4. **Start Postgres and ngrok:**  
   `docker compose up -d`  
   Ngrok tunnels to the frontend (3000). The same ngrok URL serves the app and the API (Vite proxies `/api` and `/health` to the backend). Use it for Stripe webhooks, Clover app Site URL, etc.

**Data persistence:** The Postgres service uses a Docker volume (`postgres_data`). Data persists when you run `docker compose down` and then `docker compose up -d`. Data is only lost if you remove volumes (e.g. `docker compose down -v`).

## Setup

1. Create a PostgreSQL database and set `DATABASE_URL` (or `DB_*`). If using Docker above, use the URL in step 2.
2. Install and run:
   - `npm install`
   - `npm run build`
   - `npm start` (or `npm run dev` for development)

   Migrations run automatically on startup. Set `RUN_MIGRATIONS=false` in `.env` to skip.

## API overview

### Auth (same contract as gloria-food-delivery-service)

- `POST /api/auth/signup` – body: `email`, `password`, `fullName` (or `full_name`)
- `POST /api/auth/login` – body: `email`, `password`
- `POST /api/auth/logout` – session from cookie or `X-Session-Id` header
- `GET /api/auth/me` – current user
- `POST /api/auth/forgot-password` – body: `email`
- `POST /api/auth/reset-password` – body: `token`, `newPassword`

Session: cookie `sessionId` (httpOnly, sameSite: lax, 24h) or header `X-Session-Id`. CORS allows `X-Session-Id`.

### Storefront (public)

- `GET /api/store/items` – list products from DB (query: `limit`, `offset`). Catalog is kept in sync with Clover by a scheduled job and optional manual sync.
- `GET /api/store/categories` – list categories (from DB, or Clover if DB has none)
- `POST /api/store/create-payment-intent` – create Stripe PaymentIntent; body: `amount`, `currency`, `line_items`, `customer_email`, `customer_name`, `customer_phone`, optional `booking_type`, `booking_date`, `booking_time_slot`. Returns `{ clientSecret }`.
- `GET /api/store/booking/availability?date=YYYY-MM-DD` – available time slots for the date

### Webhook

- `POST /api/webhooks/stripe` – Stripe webhook (raw body). On `payment_intent.succeeded`: create order (idempotent by `stripe_payment_intent_id`), optional Clover order, then EZRentOut sync if enabled. Do not use JSON body parser for this route.

### Dashboard (auth required)

All dashboard routes require authentication (cookie or `X-Session-Id`); 401 if not authenticated.

- `GET /api/dashboard/ecommerce/orders` – list orders (query: `limit`, `offset`, `date`, `status`)
- `GET /api/dashboard/ecommerce/stats` – order count and revenue
- `GET /api/dashboard/products` – list products from DB
- `GET /api/dashboard/clover/items` – list products from DB (same catalog; sync is scheduled or manual)
- `POST /api/dashboard/clover/sync` – trigger Clover → DB sync now (auth required)
- `GET /api/dashboard/clover/items/:id` – single item (from Clover API for live data when editing)
- `POST /api/dashboard/clover/items` – create item (DB + Clover)
- `PATCH /api/dashboard/clover/items/:id` – update item (DB + Clover)
- `DELETE /api/dashboard/clover/items/:id` – delete item (DB + Clover)
- `GET /api/dashboard/bookings` – orders with a booking
- `POST /api/dashboard/booking-blocks` – block slot; body: `date` (YYYY-MM-DD), optional `time_slot` (null = full day)
- `DELETE /api/dashboard/booking-blocks` – unblock; query: `date`, optional `time_slot`

## Checkout flow (storefront)

1. Storefront collects cart, customer details, and optional booking (type, date, time_slot). No order or booking is stored yet.
2. `POST /api/store/create-payment-intent` with amount, currency, line_items, customer_*, and optional booking_*. Backend creates a Stripe PaymentIntent and puts customer + order summary + booking in metadata. Returns `{ clientSecret }`.
3. Storefront uses Stripe.js **Payment Element** with `clientSecret` (card, Apple Pay, Google Pay in one component). Enable in Stripe Dashboard: Cards, Apple Pay, Google Pay.
4. Customer pays; Stripe sends `payment_intent.succeeded` to `POST /api/webhooks/stripe`.
5. Webhook: idempotent by `stripe_payment_intent_id`. Creates order in DB (from metadata), optional confirmation email, optional Clover order, then EZRentOut sync if enabled. EZRentOut errors are logged only and do not fail the webhook.

## Booking and availability

- Booking data is collected at checkout and sent in create-payment-intent metadata; no separate booking table—booking columns live on the order.
- Availability is computed from: (1) default time slots for the day, (2) orders with `booking_date` and `booking_time_slot` (status not cancelled), (3) `booking_slot_blocks` for that date (merchant-blocked slots). Full-day blocks remove all slots for that date.

## Clover two-way sync

- **Clover → DB (scheduled):** A cron job runs every 10 minutes (configurable via `CLOVER_SYNC_CRON`). It fetches all items from Clover (with categories), upserts them into the `products` table, and keeps the storefront/dashboard catalog up to date. On server startup, an initial sync runs once so the DB is populated before the first request.
- **Clover → DB (manual):** `POST /api/dashboard/clover/sync` (auth required) runs the same sync on demand.
- **DB → Clover (on save):** When a product is created, updated, or deleted in the dashboard, the backend calls Clover’s create/update/delete item API so changes are reflected in Clover.
- **Product list endpoints** (`GET /api/store/items`, `GET /api/dashboard/products`, `GET /api/dashboard/clover/items`) read only from the DB; they do not call the Clover API on each request.

## EZRentOut

When an order is completed (after order is persisted in the webhook), if `EZRENTOUT_ENABLED=true`: find or create customer by email, create basket (order) with order_number and optional expected_checkout_date from booking_date. Optional booking/reservation can be added via EZRentOut reservation API. Line items can be synced if EZRentOut catalog is mapped. On 4xx/429, errors are logged and the webhook still returns 200.
