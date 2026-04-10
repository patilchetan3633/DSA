//Wap to find the smallest element in a multidimensional array.

let multidimArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let smallest = multidimArray[0][0];
for (let i = 0; i < multidimArray.length; i++) {
    for (let j = 0; j < multidimArray[i].length; j++) {
        if (multidimArray[i][j] < smallest) {
            smallest = multidimArray[i][j];
        }
    }
}
console.log("Smallest element in the multidimensional array is:", smallest);