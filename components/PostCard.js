import { View, Text, StyleSheet } from 'react-native';

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>
      <View style={styles.meta}>
        <Text style={styles.id}>#{post.id}</Text>
        <Text style={styles.user}>user {post.userId}</Text>
      </View>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 14,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  id: { fontSize: 12, color: '#5c6bc0', fontWeight: '700' },
  user: { fontSize: 12, color: '#888' },
  title: { fontSize: 15, fontWeight: '700', color: '#1a1a2e', marginBottom: 6 },
  body: { fontSize: 13, color: '#555', lineHeight: 18 },
});
