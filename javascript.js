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

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    // convert humanchoice to case-insensitive, make all lower or upper
    humanChoice = humanChoice.toUpperCase();
    // if humanchoice is rock and computerchoice is scissors, human wins
    if (humanChoice == "ROCK" && computerChoice == "Scissors") {
        para.textContent = "You win! Rock beats Scissors";
        // increment the humanscore or computerscore based on results
        humanScore = humanScore + 1;
    }
    // if humanchoice is rock and computerchoice is paper, human loses
    if (humanChoice == "ROCK" && computerChoice == "Paper") {
        para.textContent = "You lose! Paper beats Rock";
        computerScore = computerScore + 1;
    }
    // if humanchoice is rock and computerchoice is rock, it's a tie
    if (humanChoice == "ROCK" && computerChoice == "Rock") {
        para.textContent = "It's a tie!";
    }
    // if humanchoice is paper and computerchoice is rock, human wins
    if (humanChoice == "PAPER" && computerChoice == "Rock") {
        para.textContent = "You win! Paper beats Rock";
        humanScore = humanScore + 1;
    }
    // if humanchoice is paper and computerchoice is scissors, human loses
    if (humanChoice == "PAPER" && computerChoice == "Scissors") {
        para.textContent = "You lose! Scissors beats Paper";
        computerScore = computerScore + 1;
    }
    // if humanchoice is paper and computerchoice is paper, it's a tie
    if (humanChoice == "PAPER" && computerChoice == "Paper") {
        para.textContent = ("It's a tie!");
    }
    // if humanchoice is scissors and computerchoice is paper, human wins
    if (humanChoice == "SCISSORS" && computerChoice == "Paper") {
        para.textContent = "You win! Scissors beats Paper";
        humanScore = humanScore + 1;
    }
    // if humanchoice is scissors and computerchoice is rock, human loses
    if (humanChoice == "SCISSORS" && computerChoice == "Rock") {
        para.textContent = "You lose! Rock beats Scissors";
        computerScore = computerScore + 1;
    }
    // if humanchoice is scissors and computerchoice is scissors, it's a tie
    if (humanChoice == "SCISSORS" && computerChoice == "Scissors") {
        para.textContent = ("It's a tie!");
    }

}

function updateScores() {
    yourScore.textContent = `Your Score: ${humanScore}`;
    compScore.textContent = `Computer Score: ${computerScore}`;
    if (humanScore == 5) {
        winLose.append("You Win!");
        disableGame();
    } else if (computerScore == 5) {
        winLose.append("You Lose!");
        disableGame();
    };
};

function disableGame() {
    chooseRock.disabled = true;
    choosePaper.disabled = true;
    chooseScissors.disabled = true;
};

function enableGame() {
    chooseRock.disabled = false;
    choosePaper.disabled = false;
    chooseScissors.disabled = false;
};

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    yourScore.textContent = `Your Score: ${humanScore}`;
    compScore.textContent = `Computer Score: ${computerScore}`;
    winLose.textContent = "";
    para.textContent = "";
    enableGame();
};

const body = document.querySelector("body");
const div = document.createElement("div");
const para = document.createElement("p");

const chooseRock = document.createElement("button");
const choosePaper = document.createElement("button");
const chooseScissors = document.createElement("button");
const chooseReset = document.createElement("button");
const winLose = document.createElement("p");
const yourScore = document.createElement("p");
const compScore = document.createElement("p");

chooseRock.textContent = "Rock!";
choosePaper.textContent = "Paper!";
chooseScissors.textContent = "Scissors!";
chooseReset.textContent = "Reset Game!";

body.appendChild(chooseRock);
body.appendChild(choosePaper);
body.appendChild(chooseScissors);
body.appendChild(chooseReset);
body.appendChild(div);
div.appendChild(winLose);
div.appendChild(yourScore);
div.appendChild(compScore);
div.appendChild(para);

chooseRock.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Rock", getComputerChoice())
    updateScores();
    });
choosePaper.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Paper", getComputerChoice())
    updateScores();
});
chooseScissors.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Scissors", getComputerChoice())
    updateScores();
});
chooseReset.addEventListener("click", (e) => {
    e.preventDefault();
    resetGame();
});