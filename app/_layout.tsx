import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Linking } from 'react-native';
import { SessionProvider, useSession } from '@/src/state/session-store';

function AppStack() {
  const router = useRouter();
  const { restoreSession } = useSession();

  useEffect(() => {
    restoreSession();

    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (url.includes('/tickets/share/')) {
        const token = url.split('/tickets/share/')[1]?.split('?')[0];
        if (token) router.push(`/tickets-share/${token}` as never);
      }

      if (url.includes('payment_ref=')) {
        router.push('/payment-return');
      }
    });

    return () => subscription.remove();
  }, [restoreSession, router]);

  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth/sign-in" options={{ title: 'Sign in' }} />
        <Stack.Screen name="auth/sign-up" options={{ title: 'Sign up' }} />
        <Stack.Screen name="auth/reset-password" options={{ title: 'Reset password' }} />
        <Stack.Screen name="payment-return" options={{ title: 'Payment status' }} />
        <Stack.Screen name="tickets-share/[token]" options={{ title: 'Ticket claim' }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <AppStack />
    </SessionProvider>
  );
}
