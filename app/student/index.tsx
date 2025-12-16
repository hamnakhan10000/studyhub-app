import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getAllQuizzes } from "../api/quiz";

export default function StudentIndex() {
  const router = useRouter();
  const [quizzes, setQuizzes] = useState<any[]>([]);

  useEffect(() => {
    const all = getAllQuizzes();
    const available = all.filter(q => q.sentToStudents);
    setQuizzes(available);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/images/student.png")}
        style={styles.avatar}
      />

      <Text style={styles.title}>Student Dashboard</Text>
      <Text style={styles.subtitle}>Choose a Quiz</Text>

      {quizzes.map((quiz) => (
        <TouchableOpacity
          key={quiz.id}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/student/quizzes/quiz-details",
              params: { id: quiz.id },
            })
          }
        >
          <Text style={styles.emoji}>
            {quiz.title.includes("Science") ? "🧪" : "📘"}
          </Text>
          <Text style={styles.cardText}>{quiz.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#081a2d",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#9fd3ff",
  },
  subtitle: {
    fontSize: 18,
    color: "#cce7ff",
    marginBottom: 30,
  },
  card: {
    width: "100%",
    backgroundColor: "#0f3057",
    padding: 20,
    borderRadius: 20,
    marginVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  emoji: {
    fontSize: 30,
    marginRight: 15,
  },
  cardText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#e6f2ff",
  },
});
