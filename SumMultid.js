// Wap to find the sum of elements in a multidimensional array.
let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let sum = 0;
for (let i = 0; i < multidimArray.length; i++) {
    for (let j = 0; j < multidimArray[i].length; j++) {
        sum += multidimArray[i][j];
    }
}
console.log("Sum of elements in the multidimensional array is:", sum);