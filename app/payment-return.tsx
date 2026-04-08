import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { Screen } from '@/src/features/ui';
import { apiRequest } from '@/src/api/client';

export default function PaymentReturnScreen() {
  const [status, setStatus] = useState('Pending confirmation');

  const refresh = async () => {
    await Promise.all([
      apiRequest({ path: '/api/payments/chapa/confirm', method: 'POST', body: {} }),
      apiRequest({ path: '/api/bookings/confirm', method: 'POST', body: {} }),
      apiRequest({ path: '/api/payment-pools/confirm', method: 'POST', body: {} }),
      apiRequest({ path: '/api/pitch-subscriptions/confirm', method: 'POST', body: {} }),
      apiRequest({ path: '/api/payments/chapa/confirm-event-creation', method: 'POST', body: {} }),
    ]);
    setStatus('Confirmation refresh complete');
  };

  return (
    <Screen title="Payment return">
      <Text>{status}</Text>
      <Pressable onPress={refresh}><Text>Refresh confirmation status</Text></Pressable>
    </Screen>
  );
}
