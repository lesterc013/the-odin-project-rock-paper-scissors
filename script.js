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

// Takes in human and computerChoice to play one round
const playRound = (e) => {
  const humanChoice = e.target.id;
  const computerChoice = getComputerChoice();

  // If ===, tied.
  if (humanChoice === computerChoice) {
    console.log("Tie! Both selected " + computerChoice);
    displayScore(humanScore, computerScore);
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
    console.log(
      `Human won! Human chose ${humanChoice}, computer chose ${computerChoice}`,
    );
  } else {
    computerScore += 1;
    console.log(
      `Computer won! Human chose ${humanChoice}, computer chose ${computerChoice}`,
    );
  }
  displayScore(humanScore, computerScore);
};

const displayScore = (humanScore, computerScore) => {
  console.log(`Human: ${humanScore} --- ${computerScore} :Computer`);
};

let humanScore = 0;
let computerScore = 0;

const playerChoiceCatcher = document.querySelector("#player-choice-catcher");
playerChoiceCatcher.addEventListener("click", playRound);
