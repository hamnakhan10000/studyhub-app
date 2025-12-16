import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as QuizAPI from '../../api/quiz'; // <-- fixed import path

export default function QuizDetails() {
  const params = useLocalSearchParams() as any;
  const router = useRouter();
  const quizId = Number(params?.id);
  const [quiz, setQuiz] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const studentId = 'student123'; // <-- replace with real student id later

  useEffect(() => {
    const q = QuizAPI.getQuizById(quizId);
    setQuiz(q);
    if (q && q.questions) {
      const initial: any = {};
      q.questions.forEach((qq:any) => (initial[qq.id] = q.answers?.[studentId]?.answers?.[qq.id] ?? ''));
      setAnswers(initial);
    }
  }, [quizId]);

  if (!quiz) return <View style={styles.container}><Text>Loading...</Text></View>;

  const setAnswer = (qid:string, val:string) => setAnswers(prev => ({ ...prev, [qid]: val }));

  const submit = () => {
    QuizAPI.submitQuiz(quizId, studentId, answers);
    Alert.alert('Submitted', 'Your answers were sent to teacher');
    router.push('/student/quizzes');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding:20 }}>
      <Text style={styles.title}>{quiz.title}</Text>

      {quiz.questions.map((q:any, idx:number) => (
        <View key={q.id} style={styles.qBlock}>
          <Text style={{ fontWeight:'700' }}>{idx+1}. {q.text}</Text>
          <TextInput
            style={styles.input}
            placeholder="Your answer"
            value={answers[q.id]}
            onChangeText={(t) => setAnswer(q.id, t)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>Submit Quiz</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ backgroundColor:'#ff66a3', flex:1 },
  title:{ fontSize:24, fontWeight:'700', color:'white', marginBottom:12 },
  qBlock:{ backgroundColor:'#fff', padding:12, borderRadius:8, marginBottom:12 },
  input:{ backgroundColor:'#f5f5f5', padding:10, borderRadius:8, marginTop:8 },
  btn:{ backgroundColor:'#b30000', padding:12, borderRadius:10, marginTop:8 },
  btnText:{ color:'white', textAlign:'center', fontWeight:'700' }
});
