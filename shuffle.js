let arr = [1, 2, 3];

shuffle(arr);
// arr = [3, 2, 1]

shuffle(arr);
// arr = [2, 1, 3]

shuffle(arr);
// arr = [3, 1, 2]
// ...

function shuffle(arr) {

    let probability = [];
    let numberElements = arr.length;

    //Make an array of probabilities, and assign it to the array
    for (let i = 0; i < numberElements; i++) {
        probability[i] = Math.random()
    }
}