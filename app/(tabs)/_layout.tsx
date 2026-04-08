import { Tabs } from 'expo-router';
import React from 'react';
import { useSession } from '@/src/state/session-store';

export default function TabLayout() {
  const { user } = useSession();
  const isOwner = user?.role === 'pitch_owner' || user?.role === 'admin';
  const isAdmin = user?.role === 'admin';

  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'Explore' }} />
      <Tabs.Screen name="tickets" options={{ title: 'Tickets' }} />
      <Tabs.Screen name="play" options={{ title: 'Play' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="owner" options={{ title: 'Owner', href: isOwner ? undefined : null }} />
      <Tabs.Screen name="admin" options={{ title: 'Admin', href: isAdmin ? undefined : null }} />
    </Tabs>
  );
}
