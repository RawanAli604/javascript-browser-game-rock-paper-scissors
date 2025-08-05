// 1) Define any variables used to track the state of the game:
//    The players choice DONE
//    The computers choice DONE
//    The match result - win/lose/tie DONE
//    A result message - display who won that round, this is the changeable message depending on the game situation DONE

// 2) Define the required constants:
//    There are only 3 choices a user can make ("rock", "paper", "scissors")  DONE
//    We'll need a reference to a DOM element to display messages - this displays the changeable message (cached elements) DONE

// 3) Handle a player clicking a button

// 4) Handle generating random selections for the computer player

// 5) Compare the player choice to the computer choice, and check for a winner

// 6) Render a win/lose/tie message to the player 
//    Include both player and computer selections in the message
//    Clearly indicate who won

/*-------------------------------- Constants --------------------------------*/

const choices = ['rock', 'paper', 'scissors'];

/*-------------------------------- Variables --------------------------------*/

let playerChoice;
let computerChoice;
let msg;

/*------------------------ Cached Element References ------------------------*/

//we're targeting the container with the id result-display
const resultDisplayEl = document.querySelector('#result-display');

/*-------------------------------- Functions --------------------------------*/

const getPlayerChoice = (event) => {
  playerChoice = event.target.id;
};

const getComputerChoice = () => {
  const randomIndex = Math.floor(Math.random() * choices.length);
  computerChoice = choices[randomIndex];
};

const compare = () => {
  if (playerChoice === computerChoice) {
    msg = 'You tied!';
  } else if (playerChoice === choices[0] && computerChoice === choices[2]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[1] && computerChoice === choices[0]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[2] && computerChoice === choices[1]) {
    msg = 'Congrats! You win!';
  } else {
    msg = 'You lose! Try again?';
  }
};

const render = () => {
  resultDisplayEl.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}. ${msg}`;
}

const play = (event) => {
  getPlayerChoice(event);
  getComputerChoice();
  compare();
  render();
};

const resetGame = () => {
  playerChoice = null;
  computerChoice = null;
  msg = '';  // also clear any displayed messages or game outcomes on the page.
  resultDisplayEl.textContent = msg;
}

/*----------------------------- Event Listeners -----------------------------*/

document.querySelector('#rock').addEventListener('click', play);
document.querySelector('#paper').addEventListener('click', play);
document.querySelector('#scissors').addEventListener('click', play);
document.querySelector('#resetButton').addEventListener('click', resetGame);


