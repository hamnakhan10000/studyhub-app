import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const questions = [
  { q: "Synonym of Happy?", options: ["Sad", "Angry", "Joyful", "Tired"], answer: "Joyful" },
  { q: "Opposite of Big?", options: ["Large", "Huge", "Small", "Tall"], answer: "Small" },
  { q: "Correct spelling?", options: ["Recieve", "Receive", "Receeve", "Receve"], answer: "Receive" },
  { q: "Plural of Child?", options: ["Childs", "Childes", "Children", "Childrens"], answer: "Children" },
  { q: "Verb in sentence: She runs fast", options: ["She", "Runs", "Fast", "None"], answer: "Runs" },
  { q: "Antonym of Hot?", options: ["Warm", "Cold", "Heat", "Boil"], answer: "Cold" },
  { q: "A sentence must end with?", options: ["Comma", "Question mark", "Full stop", "Colon"], answer: "Full stop" },
  { q: "Which is a noun?", options: ["Run", "Blue", "Apple", "Quickly"], answer: "Apple" },
  { q: "Correct article: ___ apple", options: ["a", "an", "the", "no article"], answer: "an" },
  { q: "Past tense of Go?", options: ["Goed", "Went", "Going", "Goes"], answer: "Went" },
];

export default function EnglishQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (timeLeft <= 0 || current >= questions.length) return;
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, current]);

  const selectAnswer = (option: string) => {
    setSelected(option);
    if (option === questions[current].answer) setScore(score + 1);
    setTimeout(() => {
      setSelected(null);
      setCurrent(current + 1);
    }, 500);
  };

  if (current >= questions.length || timeLeft <= 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.result}>English Quiz Completed 🎉</Text>
        <Text style={styles.result}>Score: {score} / 10</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>⏱ Time Left: {timeLeft}s</Text>
      <Text style={styles.question}>
        Q{current + 1}. {questions[current].q}
      </Text>

      {questions[current].options.map((opt) => {
        const bgColor =
          selected === null
            ? "#9333ea"
            : opt === questions[current].answer
            ? "#8b5cf6"
            : opt === selected
            ? "#ef4444"
            : "#9333ea";

        return (
          <TouchableOpacity
            key={opt}
            style={[styles.option, { backgroundColor: bgColor }]}
            onPress={() => selected === null && selectAnswer(opt)}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#0f172a" },
  timer: { color: "white", fontSize: 18, marginBottom: 15, textAlign: "center" },
  question: { fontSize: 24, color: "white", marginBottom: 20 },
  option: { padding: 15, borderRadius: 10, marginVertical: 8 },
  optionText: { color: "white", fontSize: 18, textAlign: "center" },
  result: { fontSize: 28, color: "white", textAlign: "center" },
});
