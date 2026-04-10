// Wap to reverse a multidimensional array.
let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let reversedArray = [];
for (let i = multidimArray.length - 1; i >= 0; i--) {
    reversedArray.push(multidimArray[i]);
}
console.log(reversedArray);