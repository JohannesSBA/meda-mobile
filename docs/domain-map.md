# Domain Map

## Public event marketplace
- Categories, event feed/search, event detail, host summary, ICS handoff.

## Auth/session
- `/api/auth/*` login/signup/reset/logout/session restore with cookie-based auth.

## Profile/account
- Balance, saved/registered/created events, payout profile, facilitator management.

## Tickets + sharing
- Tickets hub, QR retrieval, assign/unassign/claim, share token lifecycle, verify/check-in.

## Slot bookings + groups/parties
- Slots browse/detail, daily/monthly bookings, booking detail/cancel/tickets/share-link, parties, payment pools.

## Owner tools
- Pitch CRUD, schedules/calendar, owner analytics, CSV exports, payouts, event creation.

## Payouts/subscriptions
- Owner payout routes + pitch subscription lifecycle and confirmations.

## Facilitator
- Facilitator event list + ticket verify/check-in, constrained by owner relationships.

## Admin
- Stats, users, role/ban, events moderation, pitch-owner summaries, payouts, promo codes, event creation fee.
