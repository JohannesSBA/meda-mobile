import { Card, Screen } from '@/src/features/ui';

export default function AdminScreen() {
  return (
    <Screen title="Admin">
      <Card title="Stats + users" subtitle="/api/admin/stats, /api/admin/users, role updates, ban actions." />
      <Card title="Events + owners + payouts" subtitle="/api/admin/events, /api/admin/pitch-owners, /api/admin/payouts." />
      <Card title="Promo + fees" subtitle="/api/admin/promo-codes and /api/admin/event-creation-fee." />
    </Screen>
  );
}
