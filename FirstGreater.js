// Wap to find the first element greater than a given value in an array.

let arr = [1, 2, 3, 4, 5];
let valueToCompare = 3;
let firstGreater = arr.find(value => value > valueToCompare);
console.log(firstGreater);