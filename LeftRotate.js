// Wap to rotate an array to the left.
let arr = [1, 2, 3, 4, 5];
let rotatedArr = arr.slice(1).concat(arr[0]);
console.log(rotatedArr);