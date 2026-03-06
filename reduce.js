// Find the Largest Number

const values = [ 12, 25, 40, 38, 55, 15, 80, 95, 10];

const max = values.reduce((acc, current) => {
    return current > acc ? current : acc;
});

console.log(max);

// Sum of Numbers

const numbers = [ 20, 15, 5, 35, 42 ];

const total = numbers.reduce((acc, current) => acc + current, 0);

console.log(total);

// Multiply All Numbers

const nums = [ 5, 2, 4, 8];

const product = nums.reduce((acc, current) => acc * current, 1);

console.log(product);

// Count Occurrences in an Array

const fruits = ["banana", "apple", "banana", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});

console.log(count);

// Flatten a Nested Array

const nested = [[1,2], [3, 4], [5, 6]];

const flat = nested.reduce((acc, current) => {
    return acc.concat(current);
}, []);

console.log(flat);