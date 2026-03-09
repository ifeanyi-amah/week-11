const add = (a,b) => a + b;

console.log(add(2, 3));

const multiply = (a,b) => a * b;

console.log(add(2, 3));


// Using map + destructuring + template literals

const students = [
  { name: "Amina", score: 78 },
  { name: "Bola", score: 55 },
  { name: "Chidi", score: 92 }
];

const messages = students.map(({ name, score }) => {
  return `${name} scored ${score} in the exam.`;
});

console.log(messages);


// Using filter + destructuring + template literals


const passedStudents = students
  .filter(({ score }) => score >= 60).map(({ name, score }) => `${name} passed with ${score}`);

console.log(passedStudents);


// Using reduce + destructuring + template literals

const total = students.reduce((sum, { score }) => sum + score, 0);

console.log(`Total score is ${total}`);

