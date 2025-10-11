// define function for getting computer answer
function getComputerChoice() {
    // store variable for computer answer, as text
    let computerChoice = "";
    // get random number between 0 and 1
    let n = Math.random();
    // if less than or equal to 0.33, give rock
    if (n <= 0.33) {
        computerChoice = "Fire";
        return computerChoice;
    // else if less than or equal to 0.66, give paper
    } else if (n > 0.33 && n <= 0.66) {
        computerChoice = "Water";
        return computerChoice;
    // or else less than or equal to 1, give scissors 
    } else {
        computerChoice = "Earth";
        return computerChoice;
    }
}

// define inital variables
let humanScore = 0;
let computerScore = 0;
let clickCount = 0;

// main game function
function playRound(humanChoice, computerChoice) {
    let results = `${humanChoice}${computerChoice}`;
    switch (results) {
        // if Player wins, add to playerScore
        case "FireEarth":
        case "WaterFire":
        case "EarthWater":
            para.textContent = `You win this round! ${humanChoice} beats ${computerChoice}!`;
            humanScore++;
            break;
        // if Computer wins, add to compScore
        case "FireWater":
        case "WaterEarth":
        case "EarthFire":
            para.textContent = `You lose this round! ${humanChoice} loses to ${computerChoice}`;
            computerScore++;
            break;
        // if tie, nothing happens
        case "FireFire":
        case "WaterWater":
        case "EarthEarth":
            para.textContent = `It's a tie! ${humanChoice} is equal to ${computerChoice}`;
            break;
    };
}

function updateScores() {
    // show score on screen
    playerScore.textContent = `Player Score: ${humanScore}`;
    compScore.textContent = `Computer Score: ${computerScore}`;
    // if any score reaches 5, stop game
    if (humanScore == 5) {
        para.textContent  = "You Win!";
        disableGame();
    } else if (computerScore == 5) {
        para.textContent = "You Lose!";
        disableGame();
    };
};

// disable buttons when game over
function disableGame() {
    chooseFire.disabled = true;
    chooseWater.disabled = true;
    chooseEarth.disabled = true;
};

// enable buttons when game start
function enableGame() {
    chooseFire.disabled = false;
    chooseWater.disabled = false;
    chooseEarth.disabled = false;
};

// reset score, reset text, reset theme, enable game
function resetGame() {
    humanScore = 0;
    computerScore = 0;
    playerScore.textContent = `Player Score: ${humanScore}`;
    compScore.textContent = `Computer Score: ${computerScore}`;
    para.textContent = "Game Reset";
    clearTheme();
    enableGame();
};

function clearTheme() {
    body.classList.remove("fireOn", "waterOn", "earthOn");
}

// toggle help section
function helpAppear() {
    // always starts at 1, shows how to play section
    clickCount++;
    if (clickCount === 1) {
        help.classList.toggle("help");
        helpText.textContent = "The ancient forces of Fire, Water, and Earth rise once more!\nLegends say their endless struggle decides the balance of the world.\n\nFire scorches Earth.\nWater extinguishes Fire.\nEarth absorbs Water.\n\nChoose your element and enter the arena!\nClick Fire, Water, or Earth to attack.\nThe first to reach 5 victories is the winner!";
        helpTitle.textContent = "How To Play";
    } else {
        // when you click again, it becomes 2
        // delete text, toggle button, and reset clickCount
        help.classList.toggle("help");
        helpText.textContent = "";
        helpTitle.textContent = "";
        clickCount = 0; 
    }
}

// define divs as variables
const body = document.querySelector("body");
const game = document.querySelector(".game");
const scoreboard = document.querySelector(".scoreboard");
const reset = document.querySelector(".reset");
const detail = document.querySelector(".detail");
const help = document.querySelector(".help");

// create buttons and text
const chooseFire = document.createElement("button");
const chooseWater = document.createElement("button");
const chooseEarth = document.createElement("button");
const chooseReset = document.createElement("button");
const chooseHelp = document.createElement("button");
const para = document.createElement("p");
const playerScore = document.createElement("p");
const compScore = document.createElement("p");
const helpText = document.createElement("p");
const helpTitle = document.createElement("h2");

// assign css id's to buttons
chooseFire.id = "fireButton";
chooseWater.id = "waterButton";
chooseEarth.id = "earthButton";
chooseReset.id = "resetButton";
chooseHelp.id = "helpButton";

// set button text
chooseFire.textContent = "Fire";
chooseWater.textContent = "Water";
chooseEarth.textContent = "Earth";
chooseReset.textContent = "Reset Game";
chooseHelp.textContent = "?";

// initialize text of player score, computer score, game detail
playerScore.textContent = `Player Score: ${humanScore}`;
compScore.textContent = `Computer Score: ${computerScore}`;
para.textContent = "Game Start";

// set css on/off for help button toggle
help.classList.toggle("help");

// all elements to DOM
game.appendChild(chooseFire);
game.appendChild(chooseWater);
game.appendChild(chooseEarth);
reset.appendChild(chooseReset);
reset.appendChild(chooseHelp);
scoreboard.appendChild(playerScore);
scoreboard.appendChild(compScore);
detail.appendChild(para);
help.appendChild(helpTitle);
help.appendChild(helpText);

// click button plays the game, updates scores, adds theme
chooseFire.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Fire", getComputerChoice())
    updateScores();
    clearTheme();
    body.classList.add("fireOn");
    });
chooseWater.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Water", getComputerChoice())
    updateScores();
    clearTheme();
    body.classList.add("waterOn");
});
chooseEarth.addEventListener("click", (e) => {
    e.preventDefault();
    playRound("Earth", getComputerChoice())
    updateScores();
    clearTheme();
    body.classList.add("earthOn");
});
chooseReset.addEventListener("click", (e) => {
    e.preventDefault();
    resetGame();
});
chooseHelp.addEventListener("click", (e) => {
    e.preventDefault();
    helpAppear();
});

