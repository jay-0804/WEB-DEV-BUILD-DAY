const startBtn = document.getElementById("startBtn");
const display = document.getElementById("display");
const alarm = document.getElementById("alarm");
const tick = document.getElementById("tick");

let timer;

startBtn.addEventListener("click", () => {
    // Clear previous timer
    if (timer) {
        clearInterval(timer);
        display.classList.remove("flash");
    }

    // Get input values
    let h = parseInt(document.getElementById("h").value) || 0;
    let m = parseInt(document.getElementById("m").value) || 0;
    let s = parseInt(document.getElementById("s").value) || 0;

    let totalSeconds = h * 3600 + m * 60 + s;
    if (totalSeconds <= 0) {
        alert("Please enter a valid time!");
        return;
    }

    Notification.requestPermission();
    updateDisplay(totalSeconds);

    timer = setInterval(() => {
        totalSeconds--;
        updateDisplay(totalSeconds);

        if (totalSeconds >= 0) {
            playTick();
        }

        if (totalSeconds < 0) {
            clearInterval(timer);
            alarm.play(); // Play alarm beep
            display.classList.add("flash"); // Neon flash effect
            if (Notification.permission === "granted") {
                new Notification("⏰ Timer Finished!");
            }
        }
    }, 1000);
});

// Update display
function updateDisplay(totalSeconds) {
    let hh = Math.floor(totalSeconds / 3600);
    let mm = Math.floor((totalSeconds % 3600) / 60);
    let ss = totalSeconds % 60;

    display.textContent =
        `${String(hh).padStart(2, '0')}:` +
        `${String(mm).padStart(2, '0')}:` +
        `${String(ss).padStart(2, '0')}`;
}

// Play ticking sound
function playTick() {
    tick.currentTime = 0;
    tick.play();
}
