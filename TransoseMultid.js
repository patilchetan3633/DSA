// Wap to transpose a multidimensional array.
let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let transposedArray = [];
for (let i = 0; i < multidimArray[0].length; i++) {
    transposedArray[i] = [];
    for (let j = 0; j < multidimArray.length; j++) {
        transposedArray[i][j] = multidimArray[j][i];
    }
}
console.log(transposedArray);