// Wap to remove all occurences of a value from an array.

let arr = [1, 2, 3, 4, 5, 2, 3];
let valueToRemove = 2;
let filteredArr = arr.filter(value => value !== valueToRemove);
console.log(filteredArr);