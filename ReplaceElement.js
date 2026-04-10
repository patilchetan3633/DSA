// Wap to replace an element in an array.

let arr = [1, 2, 3, 4, 5];
let indexToReplace = 2;
let newValue = 10;

if (indexToReplace >= 0 && indexToReplace < arr.length) {
    arr[indexToReplace] = newValue;
}
console.log(arr);