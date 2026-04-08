import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSession } from '@/src/state/session-store';

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    try {
      await signIn(email, password);
      router.replace('/(tabs)/profile');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to sign in');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.button} onPress={onSubmit}><Text style={styles.buttonText}>Sign in</Text></Pressable>
      <Link href="/auth/sign-up">Create account</Link>
      <Link href="/auth/reset-password">Forgot password?</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  input: { borderWidth: 1, borderColor: '#d1d5db', padding: 10, borderRadius: 8 },
  button: { backgroundColor: '#111827', padding: 12, borderRadius: 10 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },
  error: { color: '#dc2626' },
});
