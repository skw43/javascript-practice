// let arr = [5, 2, 1, -10, 8];

// // ... your code to sort it in decreasing order


// arr = arr.sort();
// arr = arr.reverse();

// console.log( arr ); // 8, 5, 2, 1, -10



let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

console.log( sorted ); // CSS, HTML, JavaScript
console.log( arr ); // HTML, JavaScript, CSS (no changes)

function copySorted(arr) {
    return arr.slice().sort()
}