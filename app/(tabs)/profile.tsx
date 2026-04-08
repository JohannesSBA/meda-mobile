import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Card, Screen } from '@/src/features/ui';
import { useSession } from '@/src/state/session-store';

export default function ProfileScreen() {
  const { user, logout } = useSession();

  return (
    <Screen title="Profile">
      <Card title={user ? `${user.email} (${user.role})` : 'Guest user'} subtitle="Auth via /api/auth/* cookie session." />
      <Card title="Balance + Events" subtitle="/api/profile/balance, /events, /registered-events, /saved-events." />
      <Card title="Facilitators + payout" subtitle="/api/profile/facilitators and /api/profile/payout." />
      {!user ? (
        <Link href="/auth/sign-in" asChild>
          <Pressable style={styles.button}><Text style={styles.buttonText}>Sign in</Text></Pressable>
        </Link>
      ) : (
        <Pressable style={styles.button} onPress={logout}><Text style={styles.buttonText}>Logout</Text></Pressable>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: '#111827', padding: 12, borderRadius: 10 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },
});
