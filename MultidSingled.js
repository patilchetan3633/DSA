// Wap to convert a multidimensional array to a single-dimensional array.
let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let singleDimArray = [];
for (let i = 0; i < multidimArray.length; i++) {
    for (let j = 0; j < multidimArray[i].length; j++) {
        singleDimArray.push(multidimArray[i][j]);
    }
}
console.log(singleDimArray);