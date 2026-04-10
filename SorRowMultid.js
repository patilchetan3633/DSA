// Wap to sort rows of a multidimensional array.
let multidimArray = [
    [3, 1, 2],
    [6, 4, 5],
    [9, 7, 8]
];
for (let i = 0; i < multidimArray.length; i++) {
    multidimArray[i].sort((a, b) => a - b);
}
console.log(multidimArray);