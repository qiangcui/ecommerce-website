# Testing frontend and backend

## Is the frontend connected to the backend?

**Infrastructure: yes.** The Vite dev server proxies `/api` and `/health` to the backend, so any request to the same origin (localhost:3000 or your ngrok URL) that hits `/api/*` or `/health` goes to the backend.

**Pages: not yet.** Shop, Login, and Checkout still use mock/local data:

- **Shop** uses `PRODUCTS` and `CATEGORIES` from `data.ts` instead of `GET /api/store/items` and `GET /api/store/categories`.
- **Login** uses hardcoded credentials and does not call `POST /api/auth/login`.
- **Checkout** simulates success and does not call `POST /api/store/create-payment-intent` or Stripe.

So you can test the **backend** and **proxy** now; wiring the **pages** to the real API is the next step.

---

## Quick tests (backend and proxy)

### 1. Health check

- **Local:** Open [http://localhost:3000/health](http://localhost:3000/health)  
  Expected: `{"ok":true}`
- **Ngrok:** Open `https://nonremedially-unparticipant-marica.ngrok-free.dev/health`  
  Expected: same JSON (confirms proxy + backend work).

### 2. Store API (no auth)

- **Categories:**  
  [http://localhost:3000/api/store/categories](http://localhost:3000/api/store/categories)  
  Expect JSON (empty array if Clover is not configured, or categories from Clover).
- **Items:**  
  [http://localhost:3000/api/store/items](http://localhost:3000/api/store/items)  
  Expect JSON (items from Clover or error if not configured).

### 3. Auth (optional)

- **Signup:**  
  `curl -X POST http://localhost:3000/api/auth/signup -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"test123","fullName":"Test User"}'`  
  Expect `{ "success": true, "user": {...}, "sessionId": "..." }` or validation error.
- **Login:**  
  `curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"test123"}'`  
  Expect `{ "success": true, "user": {...}, "sessionId": "..." }`.

If these work, the backend and proxy are fine.

**Checkout (Stripe):** The frontend needs `VITE_STRIPE_PUBLISHABLE_KEY` in the repo root `.env` (e.g. `pk_test_...`). Backend needs `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in `backend/.env`. Without the publishable key, checkout will show "Stripe is not configured."
