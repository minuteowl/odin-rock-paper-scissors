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

//console.log(getComputerChoice());

function getHumanChoice(){
    const humanChoice = prompt("Enter your choice of 'rock', 'paper', or 'scissors' here.");
    return humanChoice;
}
// console.log(getHumanChoice());



function playGame(){
    let humanScore = 0;
    let computerScore = 0;

//console.log(humanScore);
//console.log(computerScore);

    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase();    //makes human choice all lowercase to match computer's choice
        console.log("human choice: " + humanChoice);
        console.log("computer choice: " + computerChoice);
        if (humanChoice === computerChoice) {
            console.log(`You chose ${humanChoice} and the computer also chose ${computerChoice}, so it's a tie`);
        } else if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){
            console.log(`You won! ${humanChoice} beats ${computerChoice}!`);
            humanScore++;
        } else {
            console.log(`Unfortunately, ${computerChoice} beats ${humanChoice}. Better luck next round.`)
            computerScore++;
        }

    }

    for (i=1; i <= 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        console.log(`Current score for Round ${i}/5 is 
            You: ${humanScore}
            Computer: ${computerScore}`);
    }
    
}

console.log(playGame());