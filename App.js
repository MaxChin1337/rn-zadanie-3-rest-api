import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import PostCard from './components/PostCard';

const API_URL = 'https://jsonplaceholder.typicode.com';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState(null);

  const [filterUserId, setFilterUserId] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/posts`);
      if (!response.ok) throw new Error(`Błąd serwera: ${response.status}`);
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    if (!title.trim() || !body.trim() || !userId.trim()) {
      setSendResult({ success: false, message: 'Wypełnij wszystkie pola.' });
      return;
    }
    setSending(true);
    setSendResult(null);
    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          userId: parseInt(userId, 10),
        }),
      });
      if (!response.ok) throw new Error(`Błąd serwera: ${response.status}`);
      const data = await response.json();
      setSendResult({ success: true, data, message: 'Post wysłany pomyślnie!' });
      setTitle('');
      setBody('');
      setUserId('');
    } catch (err) {
      setSendResult({ success: false, message: err.message });
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = filterUserId.trim()
    ? posts.filter(p => p.userId === parseInt(filterUserId, 10))
    : posts;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>REST API — Posty</Text>
          <Text style={styles.headerSub}>{posts.length} postów z serwera</Text>
        </View>

        <FlatList
          data={filteredPosts}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <View style={styles.form}>
                <Text style={styles.sectionTitle}>Nowy post</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Tytuł"
                  value={title}
                  onChangeText={setTitle}
                />
                <TextInput
                  style={[styles.input, styles.bodyInput]}
                  placeholder="Treść"
                  value={body}
                  onChangeText={setBody}
                  multiline
                />
                <TextInput
                  style={styles.input}
                  placeholder="userId (liczba)"
                  value={userId}
                  onChangeText={setUserId}
                  keyboardType="numeric"
                />
                {sendResult && (
                  <View style={[styles.resultBox, sendResult.success ? styles.resultSuccess : styles.resultError]}>
                    <Text style={[styles.resultText, { color: sendResult.success ? '#2e7d32' : '#c62828' }]}>
                      {sendResult.message}
                    </Text>
                    {sendResult.success && sendResult.data && (
                      <Text style={styles.resultData}>
                        Odpowiedź serwera: id={sendResult.data.id}, userId={sendResult.data.userId}
                      </Text>
                    )}
                  </View>
                )}
                <Pressable
                  style={[styles.btn, sending && styles.btnDisabled]}
                  onPress={createPost}
                  disabled={sending}
                >
                  <Text style={styles.btnText}>{sending ? 'Wysyłanie...' : 'Wyślij POST'}</Text>
                </Pressable>
              </View>

              <View style={styles.filterRow}>
                <Text style={styles.sectionTitle}>Lista postów</Text>
                <TextInput
                  style={styles.filterInput}
                  placeholder="Filtruj userId"
                  value={filterUserId}
                  onChangeText={setFilterUserId}
                  keyboardType="numeric"
                />
              </View>

              {loading && (
                <View style={styles.centered}>
                  <ActivityIndicator size="large" color="#5c6bc0" />
                  <Text style={styles.loadingText}>Pobieranie danych...</Text>
                </View>
              )}
              {error && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{error}</Text>
                  <Pressable onPress={fetchPosts} style={styles.retryBtn}>
                    <Text style={styles.retryText}>Spróbuj ponownie</Text>
                  </Pressable>
                </View>
              )}
              {!loading && !error && (
                <Text style={styles.countText}>
                  Wyświetlono: {filteredPosts.length} z {posts.length}
                </Text>
              )}
            </>
          }
          renderItem={({ item }) => <PostCard post={item} />}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f4f8' },
  flex: { flex: 1 },
  header: {
    backgroundColor: '#5c6bc0',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  headerSub: { fontSize: 13, color: '#c5cae9', marginTop: 2 },
  list: { padding: 16, gap: 10 },
  form: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a2e', marginBottom: 10 },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#f8f8fc',
    marginBottom: 8,
  },
  bodyInput: { height: 80, textAlignVertical: 'top' },
  btn: {
    backgroundColor: '#5c6bc0',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  btnDisabled: { backgroundColor: '#9fa8da' },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  resultBox: { borderRadius: 8, padding: 10, marginBottom: 10 },
  resultSuccess: { backgroundColor: '#e8f5e9' },
  resultError: { backgroundColor: '#ffebee' },
  resultText: { fontSize: 14, fontWeight: '600' },
  resultData: { fontSize: 12, color: '#555', marginTop: 4 },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  filterInput: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 14,
    backgroundColor: '#fff',
    width: 110,
  },
  centered: { alignItems: 'center', paddingVertical: 30 },
  loadingText: { color: '#888', marginTop: 10, fontSize: 14 },
  errorBox: {
    backgroundColor: '#ffebee',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  errorText: { color: '#c62828', fontSize: 14, marginBottom: 8 },
  retryBtn: {
    backgroundColor: '#ef5350',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  retryText: { color: '#fff', fontWeight: '600' },
  countText: { fontSize: 12, color: '#888', marginBottom: 4 },
});
