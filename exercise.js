const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const nums = fruits.reduce((acc, fruit) => {
     acc[fruit] = (acc[fruit] || 0) + 1; 
    return acc;
}, {});

console.log(nums);
// expected: { apple: 3, banana: 2, orange: 1 } 

const students = [
  { name: "Amina", score: 78 },
  { name: "Bola", score: 55 },
  { name: "Chidi", score: 92 },
  { name: "Dami", score: 78 }
];

const grouped = students.reduce((acc, student) => {
  const key = student.score;

  if (!acc[key]) {
    acc[key] = [];
  }

  acc[key].push(student.name);
  return acc;
}, {});

console.log(grouped);

// REMOVE DUPLICATE

const numbers = [1, 2, 3, 2, 4, 1, 5];

const unique = numbers.reduce((acc, current) => {
  if (!acc.includes(current)) {
    acc.push(current);
  }
  return acc;
}, []);

console.log(unique); // [1, 2, 3, 4, 5]