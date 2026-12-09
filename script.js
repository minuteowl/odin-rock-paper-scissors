console.log("Hello World");

function getComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3) + 1 ; // generate a number between 1 and 3
 // console.log (randomNumber)
    let selection= "";
    if (randomNumber === 1) {
        selection = "rock";
    } else if (randomNumber === 2) {
        selection = "paper";
    } else {
        selection = "scissors";
    }
    return selection;
}

console.log(getComputerChoice());

function getHumanChoice(){
    const humanChoice = prompt("Enter your choice of 'rock', 'paper', or 'scissors' here.");
    return humanChoice;
}
console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

//console.log(humanScore);
//console.log(computerScore);