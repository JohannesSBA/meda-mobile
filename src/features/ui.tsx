import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export function Screen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </ScrollView>
  );
}

export function Card({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  const content = (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
    </View>
  );

  if (href) {
    return (
      <Link href={href as never} asChild>
        <Pressable>{content}</Pressable>
      </Link>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  card: { backgroundColor: '#f3f4f6', borderRadius: 12, padding: 12, gap: 6 },
  cardTitle: { fontWeight: '600', fontSize: 16 },
  cardSubtitle: { color: '#4b5563' },
});
