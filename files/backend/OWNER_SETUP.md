# Testimonalfy Sole-Owner Super Admin Setup

Only the platform owner can configure and unlock `/owner-access`. There is no public admin registration endpoint.

## 1. Set Your Passkey in `files/backend/.env`

Open `files/backend/.env` (ignored by Git) and set `OWNER_PASSKEY=` to your own secret passkey:

```env
OWNER_PASSKEY=your_private_owner_passkey
```

- Always verified directly against `OWNER_PASSKEY` in `files/backend/.env` using constant-time SHA-256 verification.
- Owner sessions automatically use a `2h` expiration (`OWNER_JWT_EXPIRES_IN` defaults to `2h`), separate signing key derived via HMAC from `JWT_SECRET`, failed-attempt lockout (`5` attempts -> `15m`), IP rate limiting, and server-side revocation on logout.

## 2. Unlock the Admin Panel

1. Start backend (`npm run dev` in `files/backend`) and frontend (`npm run dev` in `files/frontend`).
2. Visit `http://localhost:5174/owner-access`.
3. Enter your `OWNER_PASSKEY` from `.env` and click **Unlock Admin Panel**.
