// Wap to find the differnce between two arrays.

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [4, 5, 6, 7, 8];

let differenceArr1 = arr1.filter(value => !arr2.includes(value));
let differenceArr2 = arr2.filter(value => !arr1.includes(value));
console.log("Difference in arr1:", differenceArr1);
console.log("Difference in arr2:", differenceArr2);