// Wap to group elements by value.

let arr = [1, 2, 3, 4, 5, 1, 2, 3];

let grouped = arr.reduce((acc, value) => {
    if (!acc[value]) {
        acc[value] = [];
    }
    acc[value].push(value);
    return acc;
}, {});

console.log(grouped);