// Wap to find missing numbers in an array.
function findMissingNumbers(arr) {
    const missingNumbers = [];
    const n = arr.length + 1; // Assuming numbers are from 1 to n
    const numSet = new Set(arr); // Create a set for O(1) lookups

    for (let i = 1; i <= n; i++) {
        if (!numSet.has(i)) {
            missingNumbers.push(i); // If the number is not in the set, it's missing
        }
    }
}
// Example usage:
const arr = [1, 2, 4, 6];
const missing = findMissingNumbers(arr);
console.log("Missing numbers:", missing); // Output: Missing numbers: [3, 5]