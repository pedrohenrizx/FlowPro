const MODES = {
    work: { minutes: 25, label: 'Work', color: 'primary' },
    shortBreak: { minutes: 5, label: 'Short Break', color: 'green-500' },
    longBreak: { minutes: 15, label: 'Long Break', color: 'blue-500' }
};

let currentMode = 'work';
let timeLeft = MODES[currentMode].minutes * 60;
let totalTime = timeLeft;
let timerId = null;
let isRunning = false;

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    if(Parse.User.current()) {
        loadTodaySessions();
    }
});

function setMode(mode) {
    if (isRunning) {
        if (!confirm('Timer is running. Are you sure you want to switch modes?')) return;
        stopTimer();
    }

    currentMode = mode;
    timeLeft = MODES[mode].minutes * 60;
    totalTime = timeLeft;

    // Update UI Buttons
    document.getElementById('btn-work').className = getModeBtnClass('work');
    document.getElementById('btn-short').className = getModeBtnClass('shortBreak');
    document.getElementById('btn-long').className = getModeBtnClass('longBreak');

    document.getElementById('session-status').textContent = `Ready for ${MODES[mode].label}?`;

    updateDisplay();
}

function getModeBtnClass(mode) {
    const base = "px-4 py-2 rounded-full text-sm font-medium transition-colors ";
    if (mode === currentMode) {
        return base + "bg-primary text-white";
    }
    return base + "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600";
}

function toggleTimer() {
    if (isRunning) {
        stopTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    if (timeLeft <= 0) return;

    isRunning = true;
    document.getElementById('icon-toggle').className = 'fa-solid fa-pause text-3xl';
    document.getElementById('icon-toggle').classList.remove('ml-1'); // adjust pause icon centering
    document.getElementById('session-status').textContent = `${MODES[currentMode].label} in progress...`;

    timerId = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            handleTimerComplete();
        }
    }, 1000);
}

function stopTimer() {
    isRunning = false;
    clearInterval(timerId);
    document.getElementById('icon-toggle').className = 'fa-solid fa-play text-3xl ml-1';
    document.getElementById('session-status').textContent = 'Paused';
}

function resetTimer() {
    stopTimer();
    timeLeft = MODES[currentMode].minutes * 60;
    document.getElementById('session-status').textContent = `Ready for ${MODES[currentMode].label}?`;
    updateDisplay();
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const displayStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('time-display').textContent = displayStr;
    document.title = `${displayStr} - FlowPro`;

    // Update Progress Circle
    const progress = document.getElementById('timer-progress');
    const circumference = 2 * Math.PI * 46; // r=46
    const offset = circumference - (timeLeft / totalTime) * circumference;
    progress.style.strokeDashoffset = offset;
}

async function handleTimerComplete() {
    stopTimer();
    playAlarm();

    if (currentMode === 'work') {
        document.getElementById('session-status').textContent = 'Focus session completed!';
        await logSession(MODES['work'].minutes);
        loadTodaySessions(); // Refresh list
    } else {
        document.getElementById('session-status').textContent = 'Break completed!';
    }
}

function playAlarm() {
    // Simple beep using Web Audio API
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
}

async function logSession(durationMinutes) {
    const user = Parse.User.current();
    if (!user) return;

    const Session = Parse.Object.extend("PomodoroSession");
    const session = new Session();

    session.set("user", user);
    session.set("duration", durationMinutes);
    session.set("type", "work");

    try {
        await session.save();
    } catch (error) {
        console.error("Error saving session", error);
    }
}

async function loadTodaySessions() {
    const user = Parse.User.current();
    if (!user) return;

    const listEl = document.getElementById('session-list');

    // Get start of today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const Session = Parse.Object.extend("PomodoroSession");
    const query = new Parse.Query(Session);
    query.equalTo("user", user);
    query.greaterThanOrEqualTo("createdAt", startOfToday);
    query.descending("createdAt");

    try {
        const results = await query.find();

        let totalMinutes = 0;
        listEl.innerHTML = '';

        if (results.length === 0) {
            listEl.innerHTML = '<li class="text-sm text-gray-500 dark:text-gray-400">No focus sessions today yet.</li>';
        } else {
            results.forEach(session => {
                const duration = session.get('duration');
                totalMinutes += duration;

                const time = session.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

                const li = document.createElement('li');
                li.className = 'flex items-center justify-between text-sm p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg';
                li.innerHTML = `
                    <div class="flex items-center text-gray-700 dark:text-gray-300">
                        <i class="fa-solid fa-fire text-red-500 mr-3"></i>
                        <span>Focus Session</span>
                    </div>
                    <div class="flex items-center space-x-4">
                        <span class="font-medium text-gray-900 dark:text-white">${duration}m</span>
                        <span class="text-gray-400 text-xs">${time}</span>
                    </div>
                `;
                listEl.appendChild(li);
            });
        }

        // Update total
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        let totalStr = '';
        if (hours > 0) totalStr += `${hours}h `;
        totalStr += `${mins}m`;
        document.getElementById('total-focus-time').textContent = totalStr;

    } catch (error) {
        console.error("Error loading sessions", error);
    }
}
