function getComputerChoice() {
  const randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 0) return "rock";
  if (randomNum === 1) return "paper";
  return "scissors";
}

let humanScore = 0;
let computerScore = 0;

const resultsDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");
const winnerDiv = document.querySelector("#winner");

function playRound(humanChoice, computerChoice) {
  let roundResult = "";

  if (humanChoice === computerChoice) {
    roundResult = `It's a tie! You both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    roundResult = `✅ You win this round! ${humanChoice} beats ${computerChoice}.`;
    humanScore++;
  } else {
    roundResult = `❌ You lose this round! ${computerChoice} beats ${humanChoice}.`;
    computerScore++;
  }

  resultsDiv.textContent = roundResult;
  updateScore();

  if (humanScore === 5 || computerScore === 5) {
    announceWinner();
    resetGame();
  }
}

function updateScore() {
  scoreDiv.textContent = `Score: You ${humanScore} - ${computerScore} Computer`;
}

function announceWinner() {
  if (humanScore === 5) {
    winnerDiv.textContent = "🎉 You won the game!";
  } else if (computerScore === 5) {
    winnerDiv.textContent = "💻 Computer won the game!";
  }
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  setTimeout(() => {
    winnerDiv.textContent = "";
    updateScore();
    resultsDiv.textContent = "";
  }, 2000);
}

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const humanChoice = button.id;
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  });
});

updateScore();
