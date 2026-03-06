const nested = [[1, 2], [3, 4], [5]];

const join = nested.reduce((acc, current) => {
    return acc.concat(current);
}, []);

console.log(join);