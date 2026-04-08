import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSession } from '@/src/state/session-store';

export default function ResetPasswordScreen() {
  const { requestPasswordReset } = useSession();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
      <Pressable
        style={styles.button}
        onPress={async () => {
          await requestPasswordReset(email);
          setMessage('If this account exists, reset instructions were sent.');
        }}>
        <Text style={styles.buttonText}>Send reset link</Text>
      </Pressable>
      {message ? <Text>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  input: { borderWidth: 1, borderColor: '#d1d5db', padding: 10, borderRadius: 8 },
  button: { backgroundColor: '#111827', padding: 12, borderRadius: 10 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },
});
