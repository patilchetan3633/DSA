// Wap to find the product of all elements in an array.

let arr = [1, 2, 3, 4, 5];

let product = arr.reduce((accumulator, currentValue) => accumulator * currentValue, 1);

console.log(product);