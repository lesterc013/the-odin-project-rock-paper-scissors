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

    // If the user choice is in the validChoices, keepGoing = false and we break.
    if (validChoices.has(userChoice)) {
      keepGoing = false;
    } else {
      alert(`Choose only "r", "p" or "s"!q`);
    }
  }

  // Return userChoice
  return userChoice;
};

const randomChoiceButton = document.getElementById("randomChoiceButton");
randomChoiceButton.addEventListener("click", getComputerChoice);
const userChoice = getHumanChoice();
console.log(`User selected ${userChoice}`);
