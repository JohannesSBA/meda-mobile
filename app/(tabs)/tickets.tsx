import { Card, Screen } from '@/src/features/ui';

export default function TicketsScreen() {
  return (
    <Screen title="Tickets">
      <Card title="Tickets hub" subtitle="/api/tickets/hub with owned tickets and attendance states." />
      <Card title="Ticket QR" subtitle="/api/tickets/[id]/qr + share links." />
      <Card title="Claims + assignments" subtitle="/api/tickets/[id]/claim, /assign, /unassign." />
      <Card title="Scanner verify/check-in" subtitle="/api/tickets/verify/[token] and /api/tickets/[id]/check-in." />
    </Screen>
  );
}
