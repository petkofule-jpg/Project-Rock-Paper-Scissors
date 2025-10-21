function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum === 0) return "rock";
    if (randomNum === 1) return "paper";
    return "scissors";
}

function getHumanChoice() {
    const choice = prompt("Choose rock, paper, or scissors:");
    return choice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");

    } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors"&& computerChoice === "paper")) {
        console.log("You win!");
        humanScore++;
    } else {
        console.log("You lose!");
        computerScore++;
    }
}

function playGame() {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice); {
        if (humanScore >= 5) {
            alert("You won this game!");
        } else if (computerScore >= 5 ) {
            alert("Computer this game!");
        } else {
            playGame();
        }
    }
}

playGame();