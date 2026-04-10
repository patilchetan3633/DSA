//Wap to shuffle the elements of an array.

let arr = [1, 2, 3, 4, 5];
let shuffledArr = arr.sort(() => Math.random() - 0.5);
console.log(shuffledArr);