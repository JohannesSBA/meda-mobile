import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text } from 'react-native';
import { apiRequest } from '@/src/api/client';
import { Screen } from '@/src/features/ui';

export default function TicketShareClaimScreen() {
  const { token } = useLocalSearchParams<{ token: string }>();
  const [state, setState] = useState('Loading shared ticket...');

  useEffect(() => {
    if (!token) return;
    apiRequest({ path: `/api/tickets/share/${token}` })
      .then(() => setState('Shared ticket loaded.'))
      .catch((error) => setState(`Failed: ${error instanceof Error ? error.message : 'unknown'}`));
  }, [token]);

  const claim = async () => {
    if (!token) return;
    await apiRequest({ path: `/api/tickets/share/${token}/claim`, method: 'POST', body: {} });
    setState('Ticket claimed.');
  };

  return (
    <Screen title="Ticket share claim">
      <Text>{state}</Text>
      <Pressable onPress={claim}><Text>Claim ticket</Text></Pressable>
    </Screen>
  );
}
