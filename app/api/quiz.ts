// app/api/quiz.ts

export const quizzes: any[] = [
  {
    id: 1,
    title: "Science Quiz",
    createdAt: Date.now(),
    sentToStudents: true,
    questions: [
      {
        id: "q1",
        text: "What is H2O?",
        options: ["Oxygen", "Water", "Hydrogen"],
        correct: "Water",
      },
      {
        id: "q2",
        text: "The Sun is a ___?",
        options: ["Planet", "Star", "Moon"],
        correct: "Star",
      },
    ],
    submittedBy: [],
    answers: {},
    marks: {},
  },
  {
    id: 2,
    title: "English Quiz",
    createdAt: Date.now(),
    sentToStudents: true,
    questions: [
      {
        id: "q1",
        text: "Synonym of fast?",
        options: ["Quick", "Slow", "Late"],
        correct: "Quick",
      },
      {
        id: "q2",
        text: "Opposite of hot?",
        options: ["Warm", "Cold", "Heat"],
        correct: "Cold",
      },
    ],
    submittedBy: [],
    answers: {},
    marks: {},
  },
];

export function getAllQuizzes() {
  return quizzes;
}

export function getQuizById(id: number) {
  return quizzes.find(q => q.id === id);
}
