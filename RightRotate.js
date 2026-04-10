// Wap to rotate an array to the right.

let arr = [1, 2, 3, 4, 5];
let rotatedArr = [arr[arr.length - 1]].concat(arr.slice(0, arr.length - 1));
console.log(rotatedArr);