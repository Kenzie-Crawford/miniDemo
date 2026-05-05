const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const scoreEl = document.getElementById('score');
const scoreResultEl = document.getElementById('score-result');
const playerPickEl = document.getElementById('player-pick');
const housePickEl = document.getElementById('house-pick');
const outcomeText = document.getElementById('outcome-text');
const playAgainBtn = document.getElementById('play-again');
const rulesBtn = document.getElementById('rules-btn');
const closeModalBtn = document.getElementById('close-modal');
const modalOverlay = document.getElementById('modal-overlay');

const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

let score = 0;
const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getOutcome(player, computer) {
  if (player === computer) {
    return 'draw';
  } else if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    return 'win';
  } else {
    return 'lose';
  }
}

function playGame(playerChoice) {
  const computerChoice = getComputerChoice();
  const outcome = getOutcome(playerChoice, computerChoice);

  if (outcome === 'win') {
    score++;
    outcomeText.textContent = 'YOU WIN';
  } else if (outcome === 'lose') {
    score--;
    outcomeText.textContent = 'YOU LOSE';
  } else {
    outcomeText.textContent = 'DRAW';
  }

  scoreEl.textContent = score;
  scoreResultEl.textContent = score;

  playerPickEl.innerHTML = `<button class="choice ${playerChoice}">
    <img src="./images/icon-${playerChoice}.svg" alt="${playerChoice}" />
  </button>`;

  housePickEl.innerHTML = `<button class="choice ${computerChoice}">
    <img src="./images/icon-${computerChoice}.svg" alt="${computerChoice}" />
  </button>`;

  gameScreen.style.display = 'none';
  resultScreen.classList.add('visible');
}

rockBtn.addEventListener('click', function() {
  playGame('rock');
});

paperBtn.addEventListener('click', function() {
  playGame('paper');
});

scissorsBtn.addEventListener('click', function() {
  playGame('scissors');
});

playAgainBtn.addEventListener('click', function() {
  gameScreen.style.display = '';
  resultScreen.classList.remove('visible');
  playerPickEl.innerHTML = '';
  housePickEl.innerHTML = '';  
  outcomeText.textContent = '';

});

rulesBtn.addEventListener('click', function() {
  modalOverlay.style.display = 'flex';
});

closeModalBtn.addEventListener('click', function() {
  modalOverlay.style.display = 'none';
});