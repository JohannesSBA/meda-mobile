import { Card, Screen } from '@/src/features/ui';

export default function PlayScreen() {
  return (
    <Screen title="Play / Bookings">
      <Card title="My bookings" subtitle="/api/my-bookings, /api/bookings/[id], /cancel, /tickets, /share-link." />
      <Card title="Daily + monthly booking" subtitle="/api/bookings/daily, /api/bookings/monthly, /api/bookings/confirm." />
      <Card title="Parties" subtitle="/api/parties and nested invite/join/member endpoints." />
      <Card title="Payment pools" subtitle="/api/payment-pools/[id], /contribute, /confirm." />
    </Screen>
  );
}
