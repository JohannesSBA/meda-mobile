import { Card, Screen } from '@/src/features/ui';

export default function OwnerScreen() {
  return (
    <Screen title="Owner">
      <Card title="Pitches + schedules" subtitle="/api/pitches, /api/pitches/[id], /calendar, /schedules CRUD." />
      <Card title="Owner dashboard analytics" subtitle="Overview, bookings, calendar, customers, payments, utilization endpoints." />
      <Card title="Exports + payouts" subtitle="CSV export endpoints + /api/owner/payouts + payout profile." />
      <Card title="Subscriptions" subtitle="/api/pitch-subscriptions/* + /api/chapa/banks + confirm flow." />
      <Card title="Event creation fee" subtitle="Create event with /api/events/create and /api/payments/chapa/confirm-event-creation." />
    </Screen>
  );
}
