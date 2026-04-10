// Wap to split an array into chunks of a specified size.

function chunkArray(arr, size) {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let chunkSize = 3;
let chunkedArr = chunkArray(arr, chunkSize);
console.log(chunkedArr);
