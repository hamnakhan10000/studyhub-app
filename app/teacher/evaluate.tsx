// app/teacher/evaluate.tsx
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as QuizAPI from '../api/quiz';

export default function Evaluate() {
  const router = useRouter();
  const [quizzes, setQuizzes] = useState<any[]>([]);

  useEffect(() => {
    const all = QuizAPI.getAllQuizzes();
    setQuizzes(all.filter(q => q.sentToStudents));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quizzes (Evaluate)</Text>

      <FlatList
        data={quizzes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.quizCard}>
            <Text style={{ fontWeight:'700' }}>{item.title}</Text>
            <Text>Submissions: {item.submittedBy.length}</Text>
            <TouchableOpacity style={styles.smallBtn} onPress={() => router.push(`/teacher/evaluate-student?id=${item.id}`)}>
              <Text style={{ color:'white' }}>Open</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={{ color:'white' }}>No sent quizzes</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20, backgroundColor:'#ff66a3' },
  title:{ fontSize:28, color:'white', textAlign:'center', marginBottom:12 },
  quizCard:{ backgroundColor:'#fff', padding:12, borderRadius:8, marginBottom:10 },
  smallBtn:{ backgroundColor:'#b30000', padding:8, borderRadius:8, marginTop:8, alignSelf:'flex-start' }
});
