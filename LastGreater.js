// Wap to find the last element greater than a given value in an array.

let arr = [1, 2, 3, 4, 5];
let valueToCompare = 3;
let lastGreater = null;
for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] > valueToCompare) {
        lastGreater = arr[i];
        break;
    }
}
console.log(lastGreater);