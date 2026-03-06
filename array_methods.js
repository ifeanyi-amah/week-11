const students = [
    { name: "Amina", score: 78, submitted: true},
    { name: "Bola", score: 55, submitted: false},
    { name: "Chidi", score: 92, submitted: true},
    { name: "Dami", score: 64, submitted: true},
];

// students.forEach(s => console.log(s.name));

// students.map((s, index) => console.log(index + 1, s.name));

// for (let i = 0; i < students.length; i++){
//     if (students[i].submitted)
//     console.log(i + 1, students[i].name);
// }

// const filtered = students.filter((s) => s.submitted);

// filtered.map((s, index) => console.log(index + 1, s.name));

// const firstFail = students.find((s) => s.score < 70);

// console.log(firstFail.score);

let score = 0;
let average = 0;
for (let i = 0; i < students.length; i++) {
  score += students[i].score;
}
average = score / students.length;
console.log("Total Score: ", score);
console.log("Average: ", average); 

const maxScore = students.reduce((max, s) => Math.max(max, s.score), 0);

console.log(maxScore);

const maxScoreStudent = students.filter((std) => {
    return std.score > 70;
});

console.log(maxScoreStudent);

const assending = students.sort((std) => {
    return std.name;
})

console.log(assending);

students.sort((a, b) => b.score - a.score);

console.log(students);

const leaderBoard = [...students]
.filter((s) => s.submitted)
.sort((a,b) => b.score - a.score)
.map((s, index) => ({
    rank: index + 1,
    name: s.name,
    score: s.score,
}));
console.log(leaderBoard);

