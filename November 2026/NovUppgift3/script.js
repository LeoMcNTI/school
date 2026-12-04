let button = document.getElementById('myButton');
let startButton = document.getElementById('startButton');
let label = document.getElementById('myLabel');
let label2 = document.getElementById('myLabel2');
let highscoreLabel = document.getElementById('highscore');
let debugButton = document.getElementById('debug');
let x = 0;
let y = 10;
let z = 0;
let timerStarted = false;
let counterId = null;

console.log(x);

function startGame() {
    myButton.disabled = false;
}

function myCounter() {
    y--;
    console.log("Counter: " + y);
    document.getElementById('myLabel2').textContent = "Time Left: " + y;
    
    if (y === 0) {
        clearInterval(counterId);
        myButton.disabled = true;
        timerStarted = false;
        y = 10;
        if (x > z) {
            z = x;
            console.log(z);
            document.getElementById('highscore').textContent = "Highest Count: " + z;
        }
        else{

        }
        x = 0;
    }
}

function changeLabel() {
    x++;
    label.textContent = x;
    console.log(x);

    if (!timerStarted) {
        counterId = setInterval(myCounter, 1000);
        timerStarted = true;
    }
    else {
        console.log(myCounter);
    }
    console.log(timerStarted);
}

function debug() {
    console.log("Debugging...");
    console.log("Current Count: " + x);
    console.log("Time Left: " + y);
    console.log("Highest Count: " + z);
    console.log("Timer Started: " + timerStarted);
}