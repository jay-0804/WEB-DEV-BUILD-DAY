const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const display = document.getElementById("display");

const alarm = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
const tick = new Audio('https://www.soundjay.com/misc/sounds/clock-ticking-1.mp3');
tick.loop = true;

let totalSeconds = 0;
let timer = null;
let isPaused = false;
let alarmTimeout = null;
let alarmInterval = null;

startBtn.addEventListener('click', () => {
    let h = parseInt(document.getElementById("h").value) || 0;
    let m = parseInt(document.getElementById("m").value) || 0;
    let s = parseInt(document.getElementById("s").value) || 0;

    if (!timer && !isPaused) {
        totalSeconds = h*3600 + m*60 + s;
        if (totalSeconds <= 0) { alert("Enter a valid time"); return; }

        updateDisplay(totalSeconds);
        tick.play();
        startCountdown();
        startBtn.textContent = 'Pause';
        return;
    }

    if (!isPaused) {
        clearInterval(timer);
        timer = null;
        isPaused = true;
        tick.pause();
        startBtn.textContent = 'Resume';
    } else {
        startCountdown();
        tick.play();
        isPaused = false;
        startBtn.textContent = 'Pause';
    }
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    isPaused = false;
    totalSeconds = 0;
    display.textContent = "00:00:00";

    tick.pause();
    tick.currentTime = 0;

    stopAlarm(); // stop alarm immediately

    startBtn.textContent = 'Start Timer';
    display.classList.remove('flash');
});

function startCountdown() {
    timer = setInterval(() => {
        updateDisplay(totalSeconds);

        if (totalSeconds <= 0) {
            clearInterval(timer);
            timer = null;
            tick.pause();
            tick.currentTime = 0;
            display.classList.add('flash');
            startBtn.textContent = 'Start Timer';

            playAlarm10Seconds(); // play alarm continuously for 10s
            return;
        }

        totalSeconds--;
    }, 1000);
}

function updateDisplay(sec) {
    let hh = Math.floor(sec / 3600);
    let mm = Math.floor((sec % 3600) / 60);
    let ss = sec % 60;
    display.textContent = `${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
}

// Play alarm continuously for 10 seconds
function playAlarm10Seconds() {
    let startTime = Date.now();
    alarm.play();
    alarmInterval = setInterval(() => {
        if (Date.now() - startTime >= 10000) { // 10 seconds passed
            stopAlarm();
        } else {
            alarm.currentTime = 0;
            alarm.play();
        }
    }, alarm.duration * 1000 || 1000); // repeat every duration
}

function stopAlarm() {
    if (alarmInterval) {
        clearInterval(alarmInterval);
        alarmInterval = null;
    }
    alarm.pause();
    alarm.currentTime = 0;
}
