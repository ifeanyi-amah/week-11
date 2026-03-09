
// modern.js

const students = [
  { name: "IFEANYI", score: 68, submitted: true },
  { name: "SAMUEL", score: 45, submitted: false },
  { name: "TOPE", score: 95, submitted: true },
  { name: "PETER", score: 58, submitted: false },
  { name: "DAVID", score: 74, submitted: true },
  { name: "PRAISE", score: 88, submitted: true }
];

// FILTER: get students that submitted
export const getSubmittedStudents = () => {
  return students.filter(({ submitted }) => submitted);
};

// MAP: format student results
export const formatStudentResults = () => {
  return students.map(({ name, score }) => {
    return `${name} scored ${score} in the test`;
  });
};

// REDUCE: calculate total score
export const getTotalScore = () => {
  return students.reduce((total, { score }) => total + score, 0);
};

// REDUCE: calculate average score
export const getAverageScore = () => {
  const total = students.reduce((sum, { score }) => sum + score, 0);
  return total / students.length;
};