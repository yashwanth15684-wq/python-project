let secretNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

guessBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

function checkGuess() {

    const guess = Number(guessInput.value);

    if (guess < 1 || guess > 100 || guessInput.value === "") {
        message.textContent = "⚠️ Please enter a number between 1 and 100.";
        return;
    }

    attempts++;

    attemptsDisplay.textContent = attempts;

    if (guess === secretNumber) {

        message.textContent =
            `🎉 Correct! The number was ${secretNumber}.`;

        guessBtn.disabled = true;
        guessInput.disabled = true;

    } else if (guess < secretNumber) {

        message.textContent =
            "📈 Too low! Try a higher number.";

    } else {

        message.textContent =
            "📉 Too high! Try a lower number.";
    }

    guessInput.value = "";
    guessInput.focus();
}

restartBtn.addEventListener("click", restartGame);

function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    attemptsDisplay.textContent = attempts;

    message.textContent = "Good luck! 🎮";

    guessInput.disabled = false;
    guessBtn.disabled = false;

    guessInput.value = "";

    guessInput.focus();
}