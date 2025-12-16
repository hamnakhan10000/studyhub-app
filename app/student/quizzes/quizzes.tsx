import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { getAllQuizzes } from "../../api/quiz";

export default function StudentQuizzes() {
  const [quizzes, setQuizzes] = useState<any[]>([]);

  const loadQuizzes = () => {
    const all = getAllQuizzes();
    const available = all.filter(q => q.sentToStudents);
    setQuizzes(available);
  };

  useFocusEffect(
    React.useCallback(() => {
      loadQuizzes();
    }, [])
  );

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.quizCard}>
      <Text style={styles.quizTitle}>{item.title}</Text>
      <Text style={styles.quizDesc}>
        {item.questions.length} Questions
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Quizzes</Text>

      {quizzes.length === 0 ? (
        <Text style={styles.noQuiz}>No quizzes sent by teacher yet.</Text>
      ) : (
        <FlatList
          data={quizzes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}
