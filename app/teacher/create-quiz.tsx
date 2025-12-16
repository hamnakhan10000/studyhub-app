// app/teacher/create-quiz.tsx
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as QuizAPI from '../api/quiz';

export default function CreateQuiz() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [questions, setQuestions] = useState<any[]>([]);

  const addQuestion = () => {
    if (!questionText.trim()) return Alert.alert('Error', 'Enter question text');
    const q = { id: `q${Date.now()}`, text: questionText.trim(), type: 'short', options: [] };
    setQuestions(prev => [...prev, q]);
    setQuestionText('');
  };

  const saveQuiz = () => {
    if (!title.trim() || questions.length === 0) return Alert.alert('Error', 'Title and at least 1 question required');
    const created = QuizAPI.createQuiz({
      title: title.trim(),
      description: '',
      questions,
      createdBy: 'teacher@studyhub.com',
    });
    Alert.alert('Saved', `Quiz saved (ID ${created.id})`);
    router.push(`/teacher/send-quiz?id=${created.id}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Quiz</Text>

      <TextInput style={styles.input} placeholder="Quiz title" value={title} onChangeText={setTitle} />

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Type question text"
          value={questionText}
          onChangeText={setQuestionText}
        />
        <TouchableOpacity style={styles.smallBtn} onPress={addQuestion}>
          <Text style={styles.smallBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={questions}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.qItem}>
            <Text>{index + 1}. {item.text}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: '#fff', marginTop: 10 }}>No questions yet</Text>}
      />

      <TouchableOpacity style={styles.btn} onPress={saveQuiz}>
        <Text style={styles.btnText}>Save & Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#ff66a3' },
  title: { fontSize: 28, fontWeight: '700', color: 'white', marginBottom: 12, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 12 },
  smallBtn: { backgroundColor: '#b30000', padding: 12, borderRadius: 8, justifyContent: 'center' },
  smallBtnText: { color: 'white', fontWeight: '700' },
  qItem: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 8 },
  btn: { backgroundColor: '#b30000', padding: 14, borderRadius: 10, marginTop: 12 },
  btnText: { color: 'white', textAlign: 'center', fontWeight: '700' }
});
