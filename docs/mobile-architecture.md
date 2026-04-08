# Meda Mobile Architecture

## Discovery status and blocker

- This repository does **not** contain the backend `app/api/**` route files, so direct file-level inspection was not possible.
- Endpoint discovery is built from the required inventory supplied in the implementation brief and encoded in `src/api/endpoint-registry.ts`.
- Mobile app uses backend as-is and does not introduce a parallel backend.

## API + session

- Central client: `src/api/client.ts`.
- Endpoint inventory: `src/api/endpoint-registry.ts`.
- Cookie-session bridge: lightweight in-memory `CookieJar` that stores `Set-Cookie` response headers and injects `Cookie` on subsequent requests.
- 401 behavior: errors normalize into `ApiError`, and session provider can clear/flag unauthorized states.

## Navigation + roles

- Expo Router tabs in `app/(tabs)/_layout.tsx`.
- Role-based conditional tabs:
  - Explore, Tickets, Play, Profile for everyone.
  - Owner tab for `pitch_owner` and `admin`.
  - Admin tab for `admin` only.

## Auth flow

- Session bootstrap via `/api/auth/session` on launch.
- Sign in/up/reset/logout screens in `app/auth/*`.
- Uses existing `/api/auth/*` routes and cookie sessions.

## Payments + deep links

- Payment return screen `app/payment-return.tsx` handles post-checkout confirmation refresh calls.
- Deep link handling in `app/_layout.tsx` routes ticket-share tokens and payment returns.
- Confirmation endpoints covered:
  - `/api/payments/chapa/confirm`
  - `/api/bookings/confirm`
  - `/api/payment-pools/confirm`
  - `/api/pitch-subscriptions/confirm`
  - `/api/payments/chapa/confirm-event-creation`

## Native capability notes

- QR scanner, file export/share, and in-app browser checkout should be implemented with Expo modules.
- Package installation is currently blocked in this environment (registry 403), so those modules are documented but not fully wired yet.
