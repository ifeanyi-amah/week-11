import{ add, multiply, PI } from "./maths.js"
import formatCurrency from "./format.js";

const total = add(3,700);

const times = multiply(3,800);

console.log(total);
console.log(times * PI);
console.log(formatCurrency(times));

