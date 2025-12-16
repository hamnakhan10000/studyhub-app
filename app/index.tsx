import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getAllQuizzes } from "./api/quiz";

export default function Index() {
  const router = useRouter();
  const [quizzes, setQuizzes] = useState<any[]>([]);

  useEffect(() => {
    async function fetchQuizzes() {
      const all = await getAllQuizzes(); // ensure it's async-safe
      const available = all.filter(q => q.sentToStudents);
      setQuizzes(available);
    }
    fetchQuizzes();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>QuizMaster</Text>

      {/* 🔹 AVAILABLE QUIZZES */}
      <View style={styles.box}>
        <Text style={styles.boxTitle}>Available Quizzes</Text>
        {quizzes.length === 0 ? (
          <Text style={{ textAlign: "center" }}>No quizzes available</Text>
        ) : (
          quizzes.map((quiz) => (
            <TouchableOpacity
              key={quiz.id}
              style={styles.quizBtn}
              onPress={() =>
                router.push({
                  pathname: "/student/quizzes/quiz-details",
                  params: { id: quiz.id },
                })
              }
            >
              <Text style={styles.quizText}>{quiz.title}</Text>
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* 🔹 STUDENT SECTION */}
      <View style={styles.box}>
        <Text style={styles.boxTitle}>Student</Text>

        <TouchableOpacity
          style={styles.studentBtn}
          onPress={() => router.push("/student/login")}
        >
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.studentBtn}
          onPress={() => router.push("/student/signup")}
        >
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      {/* 🔹 TEACHER SECTION */}
      <View style={styles.box}>
        <Text style={styles.boxTitle}>Teacher</Text>

        <TouchableOpacity
          style={styles.teacherBtn}
          onPress={() => router.push("/teacher/login")}
        >
          <Text style={styles.btnText}>Teacher Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.teacherBtn, { marginTop: 10 }]}
          onPress={() => router.push("/teacher/create-quiz")}
        >
          <Text style={styles.btnText}>Create Quiz</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7b003b",
    padding: 20,
  },
  header: {
    fontSize: 32,
    color: "white",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  box: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  quizBtn: {
    backgroundColor: "#003f7f",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  quizText: {
    color: "white",
    fontWeight: "700",
    textAlign: "center",
  },
  studentBtn: {
    backgroundColor: "#003f7f",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  teacherBtn: {
    backgroundColor: "#7f0000",
    padding: 14,
    borderRadius: 12,
  },
  btnText: {
    color: "white",
    fontWeight: "700",
    textAlign: "center",
  },
});
