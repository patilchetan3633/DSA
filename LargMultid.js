//Wap to find the largest element in a multidimensional array.

let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let largest = multidimArray[0][0];

for (let i = 0; i < multidimArray.length; i++) {
    for (let j = 0; j < multidimArray[i].length; j++) {
        if (multidimArray[i][j] > largest) {
            largest = multidimArray[i][j];
        }
    }
}
console.log("Largest element in the multidimensional array is:", largest);