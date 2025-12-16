import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const questions = [
  { q: "Water freezes at?", options: ["0°C", "50°C", "100°C", "10°C"], answer: "0°C" },
  { q: "The Sun is a?", options: ["Planet", "Star", "Moon", "Comet"], answer: "Star" },
  { q: "Plants make food by?", options: ["Respiration", "Photosynthesis", "Digestion", "Transpiration"], answer: "Photosynthesis" },
  { q: "Which gas do humans breathe in?", options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"], answer: "Oxygen" },
  { q: "Earth revolves around the?", options: ["Moon", "Sun", "Mars", "Venus"], answer: "Sun" },
  { q: "Which organ pumps blood?", options: ["Brain", "Lungs", "Heart", "Kidney"], answer: "Heart" },
  { q: "Which part of plant absorbs water?", options: ["Leaf", "Stem", "Root", "Flower"], answer: "Root" },
  { q: "Electricity flows through?", options: ["Plastic", "Wood", "Metal", "Glass"], answer: "Metal" },
  { q: "Which sense organ is used to see?", options: ["Ear", "Nose", "Eye", "Tongue"], answer: "Eye" },
  { q: "Which gas is needed for burning?", options: ["Oxygen", "Nitrogen", "Carbon", "Helium"], answer: "Oxygen" },
];

export default function ScienceQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60); // 60-second timer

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
    }, 500); // short delay to show feedback
  };

  if (current >= questions.length || timeLeft <= 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.result}>Science Quiz Completed 🎉</Text>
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
            ? "#16a34a"
            : opt === questions[current].answer
            ? "#22c55e"
            : opt === selected
            ? "#ef4444"
            : "#16a34a";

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
