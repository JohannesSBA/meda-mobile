# Endpoint Coverage Matrix

Legend: **Direct** = called by mobile UI. **Internal-only** = not directly called; mobile reads resulting state.

| Endpoint | Mobile consumption | Screen/Flow |
|---|---|---|
| `/api/auth/*` | Direct | `app/auth/*`, session restore in `app/_layout.tsx` |
| `/api/categories/get` | Direct | Explore |
| `/api/events/list` | Direct | Explore feed/search |
| `/api/events/[id]` | Direct | Event detail |
| `/api/events/[id]/ics` | Direct | Add-to-calendar |
| `/api/events/[id]/my-attendees` | Direct | Event attendance management |
| `/api/events/[id]/refund` | Direct | Refund initiation |
| `/api/events/[id]/waitlist` | Direct | Waitlist join/leave |
| `/api/events/create` | Direct | Owner event creation |
| `/api/host-reviews/route` | Direct | Host reviews list/create |
| `/api/host-reviews/event/[eventId]/eligibility` | Direct | Review eligibility |
| `/api/host-reviews/host/[hostId]/summary` | Direct | Host summary |
| `/api/profile/balance` | Direct | Profile |
| `/api/profile/events` | Direct | Profile created events |
| `/api/profile/registered-events` | Direct | Profile registered events |
| `/api/profile/saved-events` | Direct | Profile saved events |
| `/api/profile/payout` | Direct | Owner payout settings |
| `/api/profile/facilitators` | Direct | Owner facilitator list/manage |
| `/api/profile/facilitators/[id]` | Direct | Facilitator detail manage |
| `/api/payments/balance` | Direct | Event/booking/pool balance payment |
| `/api/payments/chapa/checkout` | Direct | Checkout launch |
| `/api/payments/chapa/confirm` | Direct | Payment return refresh |
| `/api/payments/chapa/confirm-event-creation` | Direct | Event creation fee confirm |
| `/api/my-bookings` | Direct | Play tab |
| `/api/bookings/daily` | Direct | Daily booking |
| `/api/bookings/monthly` | Direct | Monthly booking |
| `/api/bookings/confirm` | Direct | Booking payment confirm |
| `/api/bookings/[id]` | Direct | Booking detail |
| `/api/bookings/[id]/cancel` | Direct | Booking cancel |
| `/api/bookings/[id]/tickets` | Direct | Booking tickets |
| `/api/bookings/[id]/share-link` | Direct | Booking share |
| `/api/parties` | Direct | Parties list/create |
| `/api/parties/[id]` | Direct | Party detail/edit |
| `/api/parties/[id]/invite` | Direct | Party invite |
| `/api/parties/[id]/join` | Direct | Party join |
| `/api/parties/[id]/member/[memberId]` | Direct | Party member removal |
| `/api/payment-pools/[id]` | Direct | Pool detail |
| `/api/payment-pools/[id]/contribute` | Direct | Pool contribution |
| `/api/payment-pools/confirm` | Direct | Pool payment confirm |
| `/api/slots` | Direct | Slot discovery |
| `/api/slots/[id]` | Direct | Slot detail |
| `/api/tickets/hub` | Direct | Tickets tab |
| `/api/tickets/[id]/assign` | Direct | Ticket assignment |
| `/api/tickets/[id]/unassign` | Direct | Ticket unassign |
| `/api/tickets/[id]/claim` | Direct | Ticket claim |
| `/api/tickets/[id]/check-in` | Direct | Facilitator check-in |
| `/api/tickets/[id]/qr` | Direct | Ticket QR view |
| `/api/tickets/[id]/share-link` | Direct | Ticket share |
| `/api/tickets/share/create` | Direct | Bulk share |
| `/api/tickets/share/[token]` | Direct | Shared ticket preview |
| `/api/tickets/share/[token]/claim` | Direct | Claim shared ticket |
| `/api/tickets/share/[token]/revoke` | Direct | Revoke shared ticket |
| `/api/tickets/verify/[token]` | Direct | Scanner verification |
| `/api/pitches` | Direct | Public pitches + owner CRUD |
| `/api/pitches/[id]` | Direct | Pitch detail/manage |
| `/api/pitches/[id]/calendar` | Direct | Owner calendar |
| `/api/pitches/[id]/schedules` | Direct | Schedule CRUD |
| `/api/owner/dashboard/overview` | Direct | Owner dashboard overview |
| `/api/owner/dashboard/bookings` | Direct | Owner bookings analytics |
| `/api/owner/dashboard/calendar` | Direct | Owner calendar analytics |
| `/api/owner/dashboard/customers` | Direct | Owner customers analytics |
| `/api/owner/dashboard/payments` | Direct | Owner payments analytics |
| `/api/owner/dashboard/subscription` | Direct | Owner subscription panel |
| `/api/owner/dashboard/utilization` | Direct | Owner utilization |
| `/api/owner/dashboard/exports/attendees.csv` | Direct | CSV export |
| `/api/owner/dashboard/exports/bookings.csv` | Direct | CSV export |
| `/api/owner/dashboard/exports/payments.csv` | Direct | CSV export |
| `/api/owner/payouts` | Direct | Owner payouts |
| `/api/pitch-subscriptions/me` | Direct | Subscription status |
| `/api/pitch-subscriptions/start` | Direct | Subscription start |
| `/api/pitch-subscriptions/renew` | Direct | Subscription renew |
| `/api/pitch-subscriptions/cancel` | Direct | Subscription cancel |
| `/api/pitch-subscriptions/confirm` | Direct | Subscription confirm |
| `/api/chapa/banks` | Direct | Payout bank setup |
| `/api/facilitator/events` | Direct | Facilitator events |
| `/api/admin/stats` | Direct | Admin dashboard |
| `/api/admin/users` | Direct | Admin users |
| `/api/admin/users/[userId]/role` | Direct | Admin role update |
| `/api/admin/users/[userId]/ban` | Direct | Admin moderation |
| `/api/admin/events` | Direct | Admin event list |
| `/api/admin/events/[id]` | Direct | Admin event edit |
| `/api/admin/pitch-owners` | Direct | Admin owner summaries |
| `/api/admin/payouts` | Direct | Admin payouts |
| `/api/admin/promo-codes` | Direct | Admin promo CRUD |
| `/api/admin/promo-codes/[id]` | Direct | Admin promo update/delete |
| `/api/admin/event-creation-fee` | Direct | Admin fee management |
| `/api/cron/*` | Internal-only | Server maintenance; mobile reads resulting state only |
| `/api/payments/chapa/callback` | Internal-only | Chapa redirect/callback handled server-side |
| `/api/payments/chapa/webhook` | Internal-only | Chapa webhook reconciliation |
| `/api/payment-pools/webhook` | Internal-only | Pool webhook reconciliation |
| `/api/payouts/chapa/callback` | Internal-only | Provider callback for payouts |
| `/api/pitch-subscriptions/webhook` | Internal-only | Subscription webhook reconciliation |
