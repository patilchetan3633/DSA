// Wap to find common elements between two arrays.

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [4, 5, 6, 7, 8];
let commonArr = arr1.filter(value => arr2.includes(value));
console.log(commonArr);