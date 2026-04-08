import { Card, Screen } from '@/src/features/ui';

export default function ExploreScreen() {
  return (
    <Screen title="Explore">
      <Card title="Event feed + search" subtitle="Uses /api/events/list with query params." />
      <Card title="Categories" subtitle="Uses /api/categories/get." />
      <Card title="Event detail" subtitle="Uses /api/events/[id], /ics, host reviews, and waitlist/refund actions." />
      <Card title="Public slots and pitches" subtitle="Uses /api/slots, /slots/[id], /pitches, and /pitches/[id]." />
    </Screen>
  );
}
