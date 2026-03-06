/**
 * Exercise 1 — ES6+ Refactor (step-by-step)
 *
 * Goal:
 * - Replace var with let/const
 * - Replace for-loops with array methods
 * - Use template literals + destructuring
 *
 * Run:
 *   node exercises/ex1-refactor.js
 */

// Legacy code (works, but we want to modernize it)
function printPassedStudentsLegacy(students) {
  var passed = [];
  for (var i = 0; i < students.length; i++) {
    if (students[i].score >= 60) {
      passed.push(students[i]);
    }
  }

  for (var j = 0; j < passed.length; j++) {
    console.log("Student " + passed[j].name + " passed with " + passed[j].score);
  }
}

const students = [
  { name: "Amina", score: 78 },
  { name: "Bola", score: 55 },
  { name: "Chidi", score: 92 },
  { name: "Dami", score: 64 }
];

console.log("\n=== Part A: confirm legacy output ===");
printPassedStudentsLegacy(students);

console.log("\n=== Part B: TODO — implement modern version ===");
/**
 * TODO:
 * 1) Create a new function `printPassedStudentsModern(students)`
 * 2) Use:
 *    - filter to keep passed students (score >= 60)
 *    - forEach to print
 *    - destructuring inside callback: ({ name, score }) => ...
 *    - template literals: `Student ${name} passed with ${score}`
 * 3) Call your modern function and compare output with legacy output
 */

function printPassedStudentsModern(_students) {
  students.filter(({score}) => score >= 90)
  .forEach(({name, score}) => 
        console.log(`Student ${name} pass with ${score}`)
    );
}

printPassedStudentsModern(students);


