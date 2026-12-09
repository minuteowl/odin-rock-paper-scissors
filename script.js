console.log("Hello World");

function getComputerChoice(){
    let randomNumber = Math.floor(Math.random() * 3) + 1 ; // generate a number between 1 and 3
    let selection;
    if (randomNumber === 1) {
        selection = "rock";
    } else if (randomNumber === 2) {
        selection = "paper";
    } else {
        selection = "scissors";
    }
}
console.log(getComputerChoice);