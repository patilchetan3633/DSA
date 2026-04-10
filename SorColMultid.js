// Wap to sort columns of a multidimensional array.
let multidimArray = [
    [3, 1, 2],
    [6, 4, 5],
    [9, 7, 8]
];

for (let i = 0; i < multidimArray[0].length; i++) {
    let column = [];
    for (let j = 0; j < multidimArray.length; j++) {
        column.push(multidimArray[j][i]);
    }
    column.sort((a, b) => a - b);
    for (let j = 0; j < multidimArray.length; j++) {
        multidimArray[j][i] = column[j];
    }
}
console.log(multidimArray);