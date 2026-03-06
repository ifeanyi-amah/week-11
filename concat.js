const arr1 = [ 1,2,3,4,5];

arr2 = arr1.concat([7,8,9,1,2]);

console.log(arr1);
console.log(arr2);

const people = [
  { name: "Ava", role: "dev" },
  { name: "Ben", role: "designer" },
  { name: "Cara", role: "dev" },
  { name: "Dan", role: "manager" }
];

// const grouped = people.reduce((acc, person) => {
//     const key = person.role;
//     if (!acc[key]){
//         acc[key] = [];
//     }
//     acc[key].push(person.name);
//     return acc;
    
// }, {});

// console.log(grouped);

// expected:
// {
//   dev: ["Ava", "Cara"],
//   designer: ["Ben"],
//   manager: ["Dan"]
// }


const grouped = people.reduce((accumulator, person) => {
    if (!accumulator[person.role]){
        accumulator[person.role] = [];
    }
    accumulator[person.role].push(person.name);
    return accumulator;
    
}, {});

console.log(grouped);

const products = [
  { id: "p1", name: "Mouse", price: 25 },
  { id: "p2", name: "Keyboard", price: 70 },
  { id: "p3", name: "Monitor", price: 220 }
];

const data = products.reduce((acc, product) => {
    acc[product.id] = product;  
    return acc;
}, {});

console.log(data);

// expected:
// {
//   p1: { id: "p1", name: "Mouse", price: 25 },
//   p2: { id: "p2", name: "Keyboard", price: 70 },
//   p3: { id: "p3", name: "Monitor", price: 220 }
// } 

const scores = [88, 92, 79, 95, 86];

const average = scores.reduce((acc, score) => acc + score, 0);

const sum = average / scores.length;

console.log(sum);



const words = ["Reduce", "can", "build", "strings", "too"];

const sentence = words.reduce((acc, word, index) => {
    if (index === words.length - 1){
        return acc + word + ".";
    }
        return acc + word + " ";
}, "");

console.log(sentence);

// expected: "Reduce can build strings too."



