const clock = document.getElementById("clock");
const chronometer = document.getElementById("chronometer");

const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const lap = document.getElementById("lap");

const lapList = document.getElementById("lapList");

let isWorking = false;
let elapsedBeforeStart = 0;
let startedAt = 0;
let chronometerInterval;
let lapAmount = 0;

function updateClock() {
    const now = new Date();

    let hour = String(now.getHours()).padStart(2, "0");
    let minute = String(now.getMinutes()).padStart(2, "0");
    let second = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hour}:${minute}:${second}`;
}

updateClock();
setInterval(updateClock, 1000);

function formatElapsed(milliseconds) {
    const totalCentiseconds = Math.floor(milliseconds / 10);
    const centiseconds = String(totalCentiseconds % 100).padStart(2, "0");
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const hour = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minute = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const second = String(totalSeconds % 60).padStart(2, "0");

    return `${hour}:${minute}:${second}.${centiseconds}`;
}

function getElapsedTime() {
    if (!isWorking) {
        return elapsedBeforeStart;
    }

    return elapsedBeforeStart + Date.now() - startedAt;
}

function updateChronometer() {
    chronometer.textContent = formatElapsed(getElapsedTime());
}

start.addEventListener("click", function () {
    if (!isWorking) {
        startedAt = Date.now();
        chronometerInterval = setInterval(updateChronometer, 10);
        isWorking = true;
        updateChronometer();
    }
});

stop.addEventListener("click", function () {
    if (isWorking) {
        elapsedBeforeStart = getElapsedTime();
    }

    clearInterval(chronometerInterval);
    isWorking = false;
    updateChronometer();
});

reset.addEventListener("click", function () {
    clearInterval(chronometerInterval);

    elapsedBeforeStart = 0;
    startedAt = 0;
    isWorking = false;

    chronometer.textContent = "00:00:00.00";

    lapList.innerHTML = "";
    lapAmount = 0;
});

lap.addEventListener("click", function () {
    if (isWorking) {
        lapAmount++;

        const newLap = document.createElement("li");
        newLap.textContent = `${lapAmount}. lap - ${chronometer.textContent}`;

        lapList.appendChild(newLap);
    }
});
