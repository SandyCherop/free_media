const MAX_ATTEMPTS = 10;

const form = document.querySelector("#guess-form");
const input = document.querySelector("#guess-input");
const guessButton = document.querySelector("#guess-button");
const attemptCount = document.querySelector("#attempt-count");
const attemptsLeft = document.querySelector("#attempts-left");
const message = document.querySelector("#message");
const newGameButton = document.querySelector("#new-game-button");

let secretNumber;
let attempts;

function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptCount.textContent = "0";
  attemptsLeft.textContent = String(MAX_ATTEMPTS);
  message.textContent = "Make your first guess!";
  message.className = "message";
  input.value = "";
  input.disabled = false;
  guessButton.disabled = false;
  newGameButton.hidden = true;
  input.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const guess = Number(input.value);

  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    message.textContent = "Enter a whole number from 1 to 100.";
    message.className = "message error";
    input.focus();
    return;
  }

  if (guess === secretNumber) {
    attempts += 1;
    updateAttempts();
    message.textContent = `You got it! The number was ${secretNumber}.`;
    message.className = "message success";
    endGame();
    return;
  }

  attempts += 1;
  updateAttempts();

  if (attempts >= MAX_ATTEMPTS) {
    message.textContent = `Game over! The number was ${secretNumber}.`;
    message.className = "message error";
    endGame();
  } else {
    message.textContent = guess < secretNumber ? "Too low — go higher!" : "Too high — go lower!";
    message.className = "message";
  }

  input.select();
});

function updateAttempts() {
  attemptCount.textContent = String(attempts);
  attemptsLeft.textContent = String(MAX_ATTEMPTS - attempts);
}

function endGame() {
  input.disabled = true;
  guessButton.disabled = true;
  newGameButton.hidden = false;
  newGameButton.focus();
}

newGameButton.addEventListener("click", startGame);

startGame();
