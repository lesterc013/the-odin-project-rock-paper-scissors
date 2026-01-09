let humanScore = 0;
let computerScore = 0;

// Write a function that randomly returns rock paper or scissors
const getComputerChoice = () => {
  // GET random number between 0 1 or 2
  const randNumBetweenZeroToThree = Math.floor(Math.random() * 3);
  let randomChoice = "";

  // IF number is 0
  if (randNumBetweenZeroToThree === 0) {
    // RETURN "rock"
    randomChoice = "r";
  }
  // ELSE IF number is 1
  else if (randNumBetweenZeroToThree === 1) {
    // RETURN "paper"
    randomChoice = "p";
  }
  // ELSE
  else {
    // RETURN "scissors"
    randomChoice = "s";
  }

  console.log(`Chose ${randomChoice}`);
  return randomChoice;
};

// prompt to get the human's choice
// Validation for the choice
// If the choice is wrong, ie not "r" "p" or "s"
// Prompt again
// Else, return the choice
const getHumanChoice = () => {
  const validChoices = new Set(["r", "p", "s"]);
  let userChoice = "";

  // What will cause this while loop to keepGoing?
  let keepGoing = true;
  while (keepGoing) {
    // Prompt the user for their choice here.
    userChoice = prompt(`Enter "r", "p" or "s".`);
    userChoice = userChoice.toLowerCase();

    // If the user choice is in the validChoices, keepGoing = false and we break.
    if (validChoices.has(userChoice)) {
      keepGoing = false;
    } else {
      alert(`Choose only "r", "p" or "s"!`);
    }
  }

  // Return userChoice
  return userChoice;
};

// Takes in human and computerChoice to play one round
const playRound = (humanChoice, computerChoice) => {
    // If ===, tied.
    if (humanChoice === computerChoice) {
        console.log("Tie! Both selected " + computerChoice);
        return;
    }

    // Only choices left are
    // Human r, Computer p or s
    // Human p, Computer r or s
    // Human s, Computer r or p

    // Set humanWon to be false by default so we only need to care about checking the human win condition
    let humanWon = false;

    switch (humanChoice) {
        case 'r':
            if (computerChoice === "s") {
                humanWon = true;
            }
            break;

        case 'p':
            if (computerChoice === "r") {
                humanWon = true;
            }
            break;

        case 's':
            if (computerChoice === "p") {
                humanWon = true;
            }
            break;
    }

    // Increment the winner's score
    if (humanWon) {
        humanScore += 1;
        console.log(`Human won! Human chose ${humanChoice}, computer chose ${computerChoice}`);
    }
    else {
        computerScore += 1;
        console.log(`Computer won! Human chose ${humanChoice}, computer chose ${computerChoice}`);
    }
}

const humanChoice = getHumanChoice();
const computerChoice = getComputerChoice();
playRound(humanChoice, computerChoice);

// const playRoundButton = document.getElementById("button");
// playRoundButton.addEventListener("click", getComputerChoice);
