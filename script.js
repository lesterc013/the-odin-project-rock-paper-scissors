let humanScore = 0;
let computerScore = 0;
let gameFinished = false;

// --- PLAYING THE GAME RELATED ---

// Write a function that randomly returns rock paper or scissors
const getComputerChoice = () => {
  // GET random number between 0 1 or 2
  const randNumBetweenZeroToThree = Math.floor(Math.random() * 3);
  let randomChoice = "";

  // IF number is 0
  if (randNumBetweenZeroToThree === 0) {
    // RETURN "rock"
    randomChoice = "rock";
  }
  // ELSE IF number is 1
  else if (randNumBetweenZeroToThree === 1) {
    // RETURN "paper"
    randomChoice = "paper";
  }
  // ELSE
  else {
    // RETURN "scissors"
    randomChoice = "scissors";
  }

  //   console.log(`Chose ${randomChoice}`);
  return randomChoice;
};

const humanScoreSpan = document.querySelector("#human-score");
const computerScoreSpan = document.querySelector("#computer-score");
const messageDisplay = document.querySelector("#message");

// Takes in human and computerChoice to play one round
const playRound = (e) => {
  // If one party hits 5, disallow anymore scoring. Allow a way to reset.
  if (gameFinished) {
    messageDisplay.textContent = "No more choices allowed! Game is over!";
    return;
  }

  const humanChoice = e.target.id;
  const computerChoice = getComputerChoice();

  // If ===, tied.
  if (humanChoice === computerChoice) {
    messageDisplay.textContent = "Tie! Both selected " + computerChoice;
    return;
  }

  // Only choices left are
  // Human r, Computer p or s
  // Human p, Computer r or s
  // Human s, Computer r or p

  // Set humanWon to be false by default so we only need to care about checking the human win condition
  let humanWon = false;

  switch (humanChoice) {
    case "rock":
      if (computerChoice === "scissors") {
        humanWon = true;
      }
      break;

    case "paper":
      if (computerChoice === "rock") {
        humanWon = true;
      }
      break;

    case "scissors":
      if (computerChoice === "paper") {
        humanWon = true;
      }
      break;
  }

  // Increment the winner's score
  if (humanWon) {
    humanScore += 1;
    messageDisplay.textContent = `Human won! Human chose ${humanChoice}, computer chose ${computerChoice}`;
  } else {
    computerScore += 1;
    messageDisplay.textContent = `Computer won! Human chose ${humanChoice}, computer chose ${computerChoice}`;
  }

  if (humanScore === 5) {
    messageDisplay.textContent = `Human won the game!`;
    gameFinished = true;
  } else if (computerScore === 5) {
    messageDisplay.textContent = "Computer won the game!";
    gameFinished = true;
  }

  // Update scores at the end when there is a change. Note we don't need to update scores when there is a tie.
  updateScores();
};

const playerChoiceCatcher = document.querySelector("#player-choice-catcher");
playerChoiceCatcher.addEventListener("click", playRound);

// --- DISPLAYING SCORES RELATED ---
const updateScores = () => {
  humanScoreSpan.textContent = humanScore;
  computerScoreSpan.textContent = computerScore;
};

// When a round happens, we get the result
// If human wins,
// Update the span text containing the human's score
// Display "Human won" and the choices in the message to display

// If computer wins,
// Update the span text containing the computer's score
// Display "Computer won" and the choices in the message to display
