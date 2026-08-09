# Test-y4

Booking platform: React frontend, Express backend, PostgreSQL database. Paid accounts get time-limited access (expiry date set on payment confirmation).

## Structure

- `frontend/` - React app (Vite). Pages: Home, Booking, Activities, Contact, Login.
- `backend/` - Express API. Routes: `/api/auth`, `/api/payment`, `/api/bookings`, `/api/activities`, `/api/contact`.
- `db/schema.sql` - PostgreSQL schema (users, activities, bookings, contact_messages).

## Setup

1. Create a PostgreSQL database and run `db/schema.sql` against it.
2. Copy `backend/.env.example` to `backend/.env` and fill in `DATABASE_URL` and `JWT_SECRET`.
3. Install dependencies from the repo root: `npm install`.
4. Run both apps: `npm run dev` (or `npm run dev:frontend` / `npm run dev:backend` separately).

Frontend runs on http://localhost:5173, backend on http://localhost:4000.

## Payment

The payment routes (`backend/src/routes/payment.js`) are stubbed against a placeholder "okslip" provider - `createOkslipCharge` returns a fake pending charge, and `/api/payment/confirm` extends the user's `account_expires_at`. Swap `createOkslipCharge` for a real API call once okslip credentials/docs are available.

## Google sign-in

"Login with Google" is disabled by default (no button shows) until a Google OAuth Client ID is configured:

1. In [Google Cloud Console](https://console.cloud.google.com/) > APIs & Services > Credentials, create an **OAuth client ID** of type **Web application**.
2. Add `http://localhost:5173` under **Authorized JavaScript origins** (add your production domain too, once you have one).
3. Copy the generated Client ID into **both**:
   - `backend/.env` → `GOOGLE_CLIENT_ID=...`
   - `frontend/.env` → `VITE_GOOGLE_CLIENT_ID=...` (copy `frontend/.env.example` to `frontend/.env` first if you haven't)
4. Restart both dev servers.

Google sign-in only works for emails that already have an account here (created via the regular email/password signup) - it does not auto-create new accounts.
