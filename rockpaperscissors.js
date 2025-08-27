    // A script to run rock paper scissors via google chrome

"use strict"


let gameCounter = 0;
let humanScore = 0;
let computerScore = 0;
let drawScore = 0;

while (gameCounter < 5) {
    playGame();
}

if (gameCounter >=5) {
    console.log("Thank you for Playing!!")
    console.log("Final Score: You won " + humanScore + "cgames, the computer won " + computerScore + " games, and the number of drawn games was "+ drawScore)
}
    




function playGame() {


console.log("Rock Paper Scissors in play....");

function getComputerChoice() {

    let probability =  Math.random();

    if (probability < 1/3 && probability >= 0) {
        return "Rock"
    } else if (probability < 2/3 && probability >= 1/3) {
        return "Paper"
    } else if (probability < 1 && probability >= 2/3) {
        return "Scissors"
    } else console.log("Error in getComputerChoice");

}

let computerChoice = getComputerChoice();

console.log("Computer chose "+ computerChoice + "!!");


// This is the part of the code that gets the user's choice

function getHumanChoice() {
    return window.prompt("Type in one of: Rock, Paper, Scissors")
}

let humanChoice = getHumanChoice();

if (["rock", "paper", "scissors"].includes(humanChoice.toLowerCase()))
{console.log("You chose "+ humanChoice + "!!")}

else {console.log("Type a valid option!!")};



//So who wins? Let's compare

function playRound(humanChoice, computerChoice) {

    if (humanChoice.toLowerCase() === "rock" && computerChoice === "Rock") return "Draw"
    else if (humanChoice.toLowerCase() === "rock" && computerChoice === "Scissors") return "You win"
    else if (humanChoice.toLowerCase() === "rock" && computerChoice === "Paper") return "Computer win"

    else if (humanChoice.toLowerCase() === "paper" && computerChoice === "Rock") return "You win"
    else if (humanChoice.toLowerCase() === "paper" && computerChoice === "Scissors") return "Computer win"
    else if (humanChoice.toLowerCase() === "paper" && computerChoice === "Paper") return "Draw"

    else if (humanChoice.toLowerCase() === "scissors" && computerChoice === "Rock") return "Computer win"
    else if (humanChoice.toLowerCase() === "scissors" && computerChoice === "Scissors") return "Draw"
    else if (humanChoice.toLowerCase() === "scissors" && computerChoice === "Paper") return "You win"
}


switch (playRound(humanChoice, computerChoice)) {
    case "Computer win":
        computerScore = computerScore + 1;
        break;

    case "You win":
         humanScore = humanScore + 1;
         break;
         
    case "Draw":
        drawScore = drawScore + 1;

}

gameCounter = gameCounter + 1;

console.log("Your score: "+ humanScore + ", Computer score: "+ computerScore);
console.log("Number of games played: "+ gameCounter)


}