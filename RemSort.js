// Wap to remove duplicates from a sorted array.

let arr = [1, 1, 2, 3, 3, 4, 5, 5];

arr = [...new Set(arr)];

console.log(arr);