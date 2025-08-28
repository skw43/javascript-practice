let arr = [5, 3, 8, 1];

let filteredArr = filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

console.log( arr ); // [3, 1]
console.log(filteredArr);



function filterRangeInPlace(arr, a, b) {
    return arr.filter(keep => (keep >= a && keep <= b))

}