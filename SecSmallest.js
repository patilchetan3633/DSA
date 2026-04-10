// Wap to check second smallest element in an array.

let arr = [1, 2, 3, 4, 5];
let smallest = arr[0];
let secondSmallest = arr[0];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
        secondSmallest = smallest;
        smallest = arr[i];
    } else if (arr[i] < secondSmallest && arr[i] !== smallest) {
        secondSmallest = arr[i];
    }
}

console.log("Second smallest element is:", secondSmallest);