

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique(strings) ); // Hare, Krishna, :-O

// function unique(strings) {
//     let uniqueIDs = [];
//     const totalIterations = strings.length

//     for (let i = 0; i < totalIterations; i++) {

//         if (i == 0) {
//             uniqueIDs[0] = strings[0];
//             strings = strings.slice(1);
//         }
//         if (uniqueIDs.includes(strings[0])) {
//             strings = strings.slice(1);
//         }
//         if (!uniqueIDs.includes(strings[0])) {
//             uniqueIDs.push(strings[0])
//             strings = strings.slice(1);
//         }
//         }

//         console.log(strings)
//         console.log(strings.length)

//         return uniqueIDs

// }

function unique(arr) {
    let result = [];

    for (let str of arr) {
        if (!result.includes(str)) {
            result.push(str);
        }
    }

    return result
}