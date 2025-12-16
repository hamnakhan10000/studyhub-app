// app/teacher/send-quiz.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as QuizAPI from '../api/quiz';

export default function SendQuiz() {
  const router = useRouter();
  const params = useLocalSearchParams() as any;
  const quizId = Number(params?.id);
  const [quiz, setQuiz] = useState<any>(null);

  useEffect(() => {
    const q = QuizAPI.getQuizById(quizId);
    setQuiz(q);
  }, [quizId]);

  if (!quiz) return <View style={styles.container}><Text>Loading...</Text></View>;

  const sendNow = () => {
    QuizAPI.sendQuizToStudents(quizId);
    Alert.alert('Sent', 'Quiz sent to students');
    router.push('/teacher/evaluate'); // go to evaluate screen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send Quiz</Text>
      <Text style={styles.info}>Title: {quiz.title}</Text>
      <Text style={styles.info}>Questions: {quiz.questions.length}</Text>

      <TouchableOpacity style={styles.btn} onPress={sendNow}>
        <Text style={styles.btnText}>Send to Students</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#ff66a3', justifyContent:'center' },
  title: { fontSize:28, fontWeight:'700', color:'white', marginBottom:12, textAlign:'center' },
  info: { color:'white', fontSize:16, marginBottom:8 },
  btn: { backgroundColor:'#b30000', padding:12, borderRadius:10, marginTop:12 },
  btnText: { color:'white', textAlign:'center', fontWeight:'700' }
});
