console.log("Hello World")

// define function for getting computer answer
function getComputerChoice() {
    // store variable for computer answer, as text
    let computerChoice = "";
    // get random number between 0 and 1
    let n = Math.random();
    // if less than or equal to 0.33, give rock
    if (n <= 0.33) {
        computerChoice = "Rock";
        return computerChoice;
    // else if less than or equal to 0.66, give paper
    } else if (n > 0.33 && n <= 0.66) {
        computerChoice = "Paper";
        return computerChoice;
    // or else less than or equal to 1, give scissors 
    } else {
        computerChoice = "Scissors";
        return computerChoice;
    }
}

 // define function for getting user choice / input
function getHumanChoice() {
    // store variable for human choice
    let humanChoice = "";
    // ask the user for input Rock, Paper, or Scissors
    humanChoice = prompt("Please select Rock, Paper, or Scissors: ");
    return humanChoice;
}

// define function to play a game of 5 rounds
function playGame() {
    // create two variables to store and keep track of user and computer score
    let humanScore = 0;
    let computerScore = 0;
    
    // define function to play the game (1 round)
    // include 2 parameters with results from humanchoice and computerchoice functions
    function playRound(humanChoice, computerChoice) {
        // convert humanchoice to case-insensitive, make all lower or upper
        humanChoice = humanChoice.toUpperCase();
        // if humanchoice is rock and computerchoice is scissors, human wins
        if (humanChoice == "ROCK" && computerChoice == "Scissors") {
            console.log("You win! Rock beats Scissors");
            // increment the humanscore or computerscore based on results
            humanScore = humanScore + 1;
        }
        // if humanchoice is rock and computerchoice is paper, human loses
        if (humanChoice == "ROCK" && computerChoice == "Paper") {
            console.log("You lose! Paper beats Rock");
            computerScore = computerScore + 1;
        }
        // if humanchoice is rock and computerchoice is rock, it's a tie
        if (humanChoice == "ROCK" && computerChoice == "Rock") {
            console.log("It's a tie!");
        }
        // if humanchoice is paper and computerchoice is rock, human wins
        if (humanChoice == "PAPER" && computerChoice == "Rock") {
            console.log("You win! Paper beats Rock");
            humanScore = humanScore + 1;
        }
        // if humanchoice is paper and computerchoice is scissors, human loses
        if (humanChoice == "PAPER" && computerChoice == "Scissors") {
            console.log("You lose! Scissors beats Paper");
            computerScore = computerScore + 1;
        }
        // if humanchoice is paper and computerchoice is paper, it's a tie
        if (humanChoice == "PAPER" && computerChoice == "Paper") {
            console.log("It's a tie!");
        }
        // if humanchoice is scissors and computerchoice is paper, human wins
        if (humanChoice == "SCISSORS" && computerChoice == "Paper") {
            console.log("You win! Scissors beats Paper");
            humanScore = humanScore + 1;
        }
        // if humanchoice is scissors and computerchoice is rock, human loses
        if (humanChoice == "SCISSORS" && computerChoice == "Rock") {
            console.log("You lose! Rock beats Scissors");
            computerScore = computerScore + 1;
        }
        // if humanchoice is scissors and computerchoice is scissors, it's a tie
        if (humanChoice == "SCISSORS" && computerChoice == "Scissors") {
            console.log("It's a tie!");
        }
    }

    // run playround function until score equals 5
    while (humanScore < 5 && computerScore < 5) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    // print winner when score equals 5
    if (humanScore == 5) {
        console.log("You Win!");
    } else if (computerScore == 5) {
        console.log("You Lose!");
    } else {
        console.log("It's a tie overall!");
    }
}

playGame();

