// Stopwatch

const stopWatchTab = document.getElementsByClassName("stopWatch")[0];
const smallTimmerTab = document.getElementsByClassName("smallTimmer")[0];
const startButtonTab = document.getElementsByClassName("startButton")[0];
const pauseButtonTab = document.getElementsByClassName("pauseButton")[0];
const continueButtonTab = document.getElementsByClassName("continueButton")[0];
const restartButtonTab = document.getElementsByClassName("restartButton")[0];
const resetButtonTab = document.getElementsByClassName("resetButton")[0];

let miliSeconds = 0, seconds = 0, minutes = 0, hours = 0;

const startTime = () => {
    miliSeconds += 1;
    if ( miliSeconds === 1000 ) {
        miliSeconds = 0;
        seconds += 1;

        if ( seconds === 60 ) {
            seconds = 0;
            minutes += 1;
    
            if ( minutes === 60 ) {
                minutes = 0;
                hours += 1;
            }
        }

    }

    // const miliSecondsText = () => {
    //     if ( miliSeconds > 1 && miliSeconds < 10 ) {
    //         return "00" + miliSeconds.toString();
    //         if ( miliSeconds >= 10 && miliSeconds < 100 ) {
    //             return "0" + miliSeconds.toString();
    //         }
    //     }
    // }


    //incorrect code
    // const miliSecondsText = null;

    // if ( miliSeconds < 10 ) {
    //     miliSecondsText = "00" + miliSeconds.toString();
    // } else if ( miliSeconds < 100) {
    //     miliSecondsText = "0" + miliSeconds.toString();
    // } else {
    //     miliSecondsText = miliSeconds;
    // }


    const miliSecondsText = miliSeconds < 100 ? "0" + miliSeconds.toString() : miliSeconds;
    const secondText = seconds < 10 ? "0" + seconds.toString() : seconds;
    const minuteText = minutes < 10 ? "0" + minutes.toString() : minutes;
    const hourText = hours < 10 ? "0" + hours.toString() : hours;
    stopWatchTab.textContent = hourText + ":" + minuteText + ":" + secondText;
    smallTimmerTab.textContent = miliSecondsText;
    console.log(hours, minutes, seconds);
}

let intervalId;
let doneId = 1;
startButtonTab.addEventListener("click", () => {
    if ( doneId === 1 ) {
        intervalId = setInterval(startTime, 1);
        doneId = 0;
    }
});

pauseButtonTab.addEventListener("click", () => {
    clearInterval(intervalId);
});

continueButtonTab.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = setInterval(startTime, 1);
});

restartButtonTab.addEventListener("click", () => {
    clearInterval(intervalId);
    miliSeconds = 0, seconds = 0, minutes = 0, hours = 0;
    intervalId = setInterval(startTime, 1);
});

resetButtonTab.addEventListener("click", () => {
    clearInterval(intervalId);
    miliSeconds = 0, seconds = 0, minutes = 0, hours = 0;
    intervalId = setInterval(startTime, 1000);
    clearInterval(intervalId);
});