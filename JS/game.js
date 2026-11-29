
/* MOBILE NAVIGATION */

let menuToggle = document.getElementById("menu-toggle");
let navigation = document.getElementById("navigation");

menuToggle.onclick = function () {

    navigation.classList.toggle("show");

};



/* GAME VARIABLES */

let firstCard = null;
let secondCard = null;

let moves = 0;
let matchedPairs = 0;

let gameStarted = false;
let gameFinished = false;

let seconds = 0;
let timerInterval = null;
var mismatchTimer = null;



/* START THE TIMER */

function startTimer() {

    if (gameStarted === false) {

        gameStarted = true;

        timerInterval = setInterval(function () {

            seconds++;

            let minutes = Math.floor(seconds / 60);
            let remainingSeconds = seconds % 60;

            let displayMinutes = String(minutes).padStart(2, "0");
            let displaySeconds = String(remainingSeconds).padStart(2, "0");

            document.getElementById("timer").textContent =
                displayMinutes + ":" + displaySeconds;

        }, 1000);

    }

}



/* FLIP A CARD */

function flipCard(card) {

    if (gameFinished === true) {
        return;
    }

    if (card.classList.contains("flipped")) {
        return;
    }

    if (card.classList.contains("matched")) {
        return;
    }

    if (firstCard !== null && secondCard !== null) {
        return;
    }


    startTimer();

    card.classList.add("flipped");


    if (firstCard === null) {

        firstCard = card;

    }

    else {

        secondCard = card;

        moves++;

        document.getElementById("moves").textContent = moves;

        checkMatch();

    }

}



/* CHECK IF THE TWO CARDS MATCH */

function checkMatch() {

    if (firstCard.dataset.pair === secondCard.dataset.pair) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        document.getElementById("matched").textContent =
            matchedPairs + " / 6";

        document.getElementById("game-message").textContent =
            "Wonderful! You found a matching pair! ✨";

        firstCard = null;
        secondCard = null;


        if (matchedPairs === 6) {

            finishGame();

        }

    }

    else {

        document.getElementById("game-message").textContent =
            "Not quite! Try remembering their positions.";

        mismatchTimer = setTimeout(function () {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard = null;
            secondCard = null;

        }, 1000);

    }

}



/* FINISH THE GAME */

function finishGame() {

    gameFinished = true;

    clearInterval(timerInterval);

    document.getElementById("game-message").textContent =
        "You found every pair! Excellent memory!";

    document.getElementById("final-score").textContent =
        "You completed the game in " + moves + " moves and " +
        document.getElementById("timer").textContent + "!";

    document.getElementById("win-message").classList.add("show");

}



/* RESTART THE GAME */

function restartGame() {

    let cards = document.querySelectorAll(".memory-card");

    cards.forEach(function (card) {

        card.classList.remove("flipped");
        card.classList.remove("matched");

    });


    firstCard = null;
    secondCard = null;

    moves = 0;
    matchedPairs = 0;

    seconds = 0;

    gameStarted = false;
    gameFinished = false;

    clearInterval(timerInterval);

    clearTimeout(mismatchTimer);

    document.getElementById("moves").textContent = "0";

    document.getElementById("matched").textContent = "0 / 6";

    document.getElementById("timer").textContent = "00:00";

    document.getElementById("game-message").textContent =
        "Ready when you are. Good luck!";

    document.getElementById("win-message").classList.remove("show");


    /* SHUFFLE THE CARDS */

    let shuffledCards = Array.from(cards);

    shuffledCards.sort(function () {

        return Math.random() - 0.5;

    });


    let gameGrid = document.getElementById("memory-grid");

    shuffledCards.forEach(function (card) {

        gameGrid.appendChild(card);

    });

}


/* SHUFFLE THE CARDS WHEN THE PAGE FIRST LOADS */

restartGame();
