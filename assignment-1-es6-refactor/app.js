// app.js

import { getSubmittedStudents, formatStudentResults, getTotalScore, getAverageScore } from "./modern.js";

console.log("Submitted Students:");
console.log(getSubmittedStudents());

console.log("\nFormatted Results:");
console.log(formatStudentResults());

console.log("\nTotal Score:");
console.log(getTotalScore());

console.log("\nAverage Score:");
console.log(getAverageScore());