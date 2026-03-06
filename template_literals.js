// let a = 50;

// console.log(a);

// a = 45;

// console.log(a);

// const PI = 3.147;

// console.log(PI);

const firstName = "Ada";
const lastName = "Lovelace";

// console.log("hello " + firstName + " " + lastName);
console.log(`Hello ${firstName} ${lastName}`);

function greet(name = "Student"){
    return `Hello, ${name}!`;
}
console.log(greet("Ifeanyi"));