// app/teacher/evaluate-student.tsx
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as QuizAPI from '../api/quiz';

export default function EvaluateStudent() {
  const params = useLocalSearchParams() as any;
  const quizId = Number(params?.id);
  const [quiz, setQuiz] = useState<any>(null);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({});

  useEffect(() => {
    const q = QuizAPI.getQuizById(quizId);
    setQuiz(q);
  }, [quizId]);

  useEffect(() => {
    if (selectedStudent && quiz) {
      const initial:any = {};
      quiz.questions.forEach((qq:any) => (initial[qq.id] = String(quiz.marks?.[selectedStudent]?.perQuestion?.[qq.id] ?? '')));
      setMarks(initial);
    }
  }, [selectedStudent, quiz]);

  if (!quiz) return <View style={styles.container}><Text>Loading...</Text></View>;

  const saveMarks = () => {
    if (!selectedStudent) return Alert.alert('Select student', 'Tap a student first');
    const numericMarks: Record<string, number> = {};
    Object.entries(marks).forEach(([k, v]) => numericMarks[k] = Number(v) || 0);
    QuizAPI.evaluateQuiz(quizId, selectedStudent, numericMarks);
    Alert.alert('Saved', `Marks saved for ${selectedStudent}`);
    setSelectedStudent(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding:20 }}>
      <Text style={styles.title}>{quiz.title} — Evaluate</Text>

      <Text style={{ color:'white', marginBottom:8 }}>Submissions:</Text>

      {quiz.submittedBy.length === 0 && <Text style={{ color:'white' }}>No submissions yet</Text>}

      {quiz.submittedBy.map((s:any) => (
        <TouchableOpacity key={s} style={[styles.studentItem, selectedStudent === s && { borderColor:'#b30000', borderWidth:2 }]} onPress={() => setSelectedStudent(s)}>
          <Text>{s}</Text>
        </TouchableOpacity>
      ))}

      {selectedStudent && (
        <>
          <Text style={{ fontWeight:'700', marginTop:12 }}>Evaluating: {selectedStudent}</Text>

          {quiz.questions.map((q:any, idx:number) => (
            <View key={q.id} style={styles.qBlock}>
              <Text>{idx+1}. {q.text}</Text>
              <Text style={{ fontSize:12, color:'#666' }}>Student answer: {quiz.answers?.[selectedStudent]?.answers?.[q.id] ?? '-'}</Text>
              <TextInput style={styles.input} placeholder="Marks" keyboardType="numeric" value={marks[q.id]} onChangeText={(t) => setMarks(prev => ({ ...prev, [q.id]: t }))} />
            </View>
          ))}

          <TouchableOpacity style={styles.btn} onPress={saveMarks}>
            <Text style={styles.btnText}>Save Marks</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ backgroundColor:'#ff66a3', flex:1 },
  title:{ fontSize:22, color:'white', fontWeight:'700', marginBottom:12, padding:20 },
  studentItem:{ backgroundColor:'#fff', padding:10, borderRadius:8, marginBottom:8 },
  qBlock:{ backgroundColor:'#fff', padding:10, borderRadius:8, marginBottom:10, marginTop:8 },
  input:{ backgroundColor:'#f5f5f5', padding:8, borderRadius:8, marginTop:6 },
  btn:{ backgroundColor:'#b30000', padding:12, borderRadius:10, marginTop:8, marginBottom:40, marginHorizontal:20 },
  btnText:{ color:'white', textAlign:'center', fontWeight:'700' }
});
