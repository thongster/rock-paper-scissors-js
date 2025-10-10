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

let humanScore = 0;
let computerScore = 0;
let roundCount = 0;

function playRound(humanChoice, computerChoice) {
    // convert humanchoice to case-insensitive, make all lower or upper
    humanChoice = humanChoice.toUpperCase();
    // if humanchoice is rock and computerchoice is scissors, human wins
    if (humanChoice == "ROCK" && computerChoice == "Scissors") {
        para.append("You win! Rock beats Scissors");
        // increment the humanscore or computerscore based on results
        humanScore = humanScore + 1;
    }
    // if humanchoice is rock and computerchoice is paper, human loses
    if (humanChoice == "ROCK" && computerChoice == "Paper") {
        para.append("You lose! Paper beats Rock");
        computerScore = computerScore + 1;
    }
    // if humanchoice is rock and computerchoice is rock, it's a tie
    if (humanChoice == "ROCK" && computerChoice == "Rock") {
        para.append("It's a tie!");
    }
    // if humanchoice is paper and computerchoice is rock, human wins
    if (humanChoice == "PAPER" && computerChoice == "Rock") {
        para.append("You win! Paper beats Rock");
        humanScore = humanScore + 1;
    }
    // if humanchoice is paper and computerchoice is scissors, human loses
    if (humanChoice == "PAPER" && computerChoice == "Scissors") {
        para.append("You lose! Scissors beats Paper");
        computerScore = computerScore + 1;
    }
    // if humanchoice is paper and computerchoice is paper, it's a tie
    if (humanChoice == "PAPER" && computerChoice == "Paper") {
        para.append("It's a tie!");
    }
    // if humanchoice is scissors and computerchoice is paper, human wins
    if (humanChoice == "SCISSORS" && computerChoice == "Paper") {
        para.append("You win! Scissors beats Paper");
        humanScore = humanScore + 1;
    }
    // if humanchoice is scissors and computerchoice is rock, human loses
    if (humanChoice == "SCISSORS" && computerChoice == "Rock") {
        para.append("You lose! Rock beats Scissors");
        computerScore = computerScore + 1;
    }
    // if humanchoice is scissors and computerchoice is scissors, it's a tie
    if (humanChoice == "SCISSORS" && computerChoice == "Scissors") {
        para.append("It's a tie!");
    }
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
            div.append("You win! Rock beats Scissors");
            // increment the humanscore or computerscore based on results
            humanScore = humanScore + 1;
        }
        // if humanchoice is rock and computerchoice is paper, human loses
        if (humanChoice == "ROCK" && computerChoice == "Paper") {
            div.append("You lose! Paper beats Rock");
            computerScore = computerScore + 1;
        }
        // if humanchoice is rock and computerchoice is rock, it's a tie
        if (humanChoice == "ROCK" && computerChoice == "Rock") {
            div.append("It's a tie!");
        }
        // if humanchoice is paper and computerchoice is rock, human wins
        if (humanChoice == "PAPER" && computerChoice == "Rock") {
            div.append("You win! Paper beats Rock");
            humanScore = humanScore + 1;
        }
        // if humanchoice is paper and computerchoice is scissors, human loses
        if (humanChoice == "PAPER" && computerChoice == "Scissors") {
            div.append("You lose! Scissors beats Paper");
            computerScore = computerScore + 1;
        }
        // if humanchoice is paper and computerchoice is paper, it's a tie
        if (humanChoice == "PAPER" && computerChoice == "Paper") {
            div.append("It's a tie!");
        }
        // if humanchoice is scissors and computerchoice is paper, human wins
        if (humanChoice == "SCISSORS" && computerChoice == "Paper") {
            div.append("You win! Scissors beats Paper");
            humanScore = humanScore + 1;
        }
        // if humanchoice is scissors and computerchoice is rock, human loses
        if (humanChoice == "SCISSORS" && computerChoice == "Rock") {
            div.append("You lose! Rock beats Scissors");
            computerScore = computerScore + 1;
        }
        // if humanchoice is scissors and computerchoice is scissors, it's a tie
        if (humanChoice == "SCISSORS" && computerChoice == "Scissors") {
            div.append("It's a tie!");
        }
    }

    // run playround function until score equals 5
    while (humanScore < 5 && computerScore < 5) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    // print winner when score equals 5
    if (humanScore == 5) {
        div.append("You Win!");
    } else if (computerScore == 5) {
        div.append("You Lose!");
    } else {
        div.append("It's a tie overall!");
    }

}

const body = document.querySelector("body");
const div = document.createElement("div");
const para = document.createElement("p");

const chooseRock = document.createElement("button");
const choosePaper = document.createElement("button");
const chooseScissors = document.createElement("button");
const scoreboard = document.createElement("p");

chooseRock.textContent = "Rock!";
choosePaper.textContent = "Paper!";
chooseScissors.textContent = "Scissors!";

body.appendChild(chooseRock);
body.appendChild(choosePaper);
body.appendChild(chooseScissors);
body.appendChild(div);
div.appendChild(scoreboard);
div.appendChild(para);

chooseRock.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Rock", getComputerChoice())
});
choosePaper.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Paper", getComputerChoice())
});
chooseScissors.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Scissors", getComputerChoice())
});

scoreboard.append(humanScore);
scoreboard.append(computerScore);


playGame();

