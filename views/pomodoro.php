<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8">
    <div class="max-w-3xl mx-auto text-center">
        <header class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Pomodoro Timer</h1>
            <p class="text-gray-600 dark:text-gray-400 mt-1">Focus on your tasks and track your time.</p>
        </header>

        <div class="flex justify-end mb-4">
            <button onclick="toggleMute()" id="btn-mute" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition-colors mr-4">
                <i class="fa-solid fa-volume-high text-xl"></i>
            </button>
            <button onclick="openPomodoroSettings()" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition-colors">
                <i class="fa-solid fa-gear text-xl"></i>
            </button>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 md:p-12 mb-8 relative">
            <!-- Mode Selector -->
            <div class="flex justify-center space-x-2 md:space-x-4 mb-10">
                <button onclick="setMode('work')" id="btn-work" class="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-primary text-white">Work</button>
                <button onclick="setMode('shortBreak')" id="btn-short" class="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600">Short Break</button>
                <button onclick="setMode('longBreak')" id="btn-long" class="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600">Long Break</button>
            </div>

            <!-- Timer Display -->
            <div class="relative flex justify-center items-center mb-10">
                <div class="w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-indigo-100 dark:border-indigo-900/30 flex items-center justify-center relative">
                    <!-- Progress circle (Simplified for CSS) -->
                    <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle id="timer-progress" cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="289" stroke-dashoffset="0" class="text-primary transition-all duration-1000 linear"></circle>
                    </svg>
                    <span id="time-display" class="text-6xl md:text-7xl font-bold text-gray-900 dark:text-white z-10 font-mono tracking-tighter">25:00</span>
                </div>
            </div>

            <!-- Controls -->
            <div class="flex justify-center space-x-6">
                <button onclick="toggleTimer()" id="btn-toggle" class="w-20 h-20 rounded-full bg-primary hover:bg-indigo-700 text-white shadow-lg flex items-center justify-center transition-colors focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800">
                    <i id="icon-toggle" class="fa-solid fa-play text-3xl ml-1"></i>
                </button>
                <button onclick="resetTimer()" class="w-20 h-20 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 shadow flex items-center justify-center transition-colors focus:outline-none">
                    <i class="fa-solid fa-rotate-right text-2xl"></i>
                </button>
            </div>

            <p id="session-status" class="mt-8 text-gray-500 dark:text-gray-400 font-medium">Ready to focus?</p>
        </div>

        <!-- Pomodoro Settings Modal -->
        <div id="pomodoro-modal" class="fixed z-50 inset-0 overflow-y-auto hidden" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onclick="closePomodoroSettings()"></div>
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div class="inline-block align-bottom bg-white dark:bg-gray-800 rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full">
              <form onsubmit="savePomodoroSettings(event)">
                  <div class="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">Timer Settings (minutes)</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Work</label>
                            <input type="number" id="setting-work" min="1" max="60" required class="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm dark:bg-gray-700 dark:text-white">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Short Break</label>
                            <input type="number" id="setting-short" min="1" max="30" required class="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm dark:bg-gray-700 dark:text-white">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Long Break</label>
                            <input type="number" id="setting-long" min="1" max="60" required class="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm dark:bg-gray-700 dark:text-white">
                        </div>
                    </div>
                  </div>
                  <div class="bg-gray-50 dark:bg-gray-700/50 px-4 py-3 sm:px-6 flex justify-end space-x-3">
                    <button type="button" onclick="closePomodoroSettings()" class="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
                    <button type="submit" class="bg-primary border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-indigo-700">Save</button>
                  </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Session History -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 text-left">
            <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Sessions</h2>
            <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <span class="text-sm text-gray-500 dark:text-gray-400">Total Focus Time</span>
                <span id="total-focus-time" class="text-xl font-bold text-primary">0m</span>
            </div>
            <ul id="session-list" class="space-y-3">
                <!-- Loaded via JS -->
                <li class="text-center text-sm text-gray-500">Loading sessions...</li>
            </ul>
        </div>
    </div>
</div>

<script src="assets/js/auth.js"></script>
<script src="assets/js/pomodoro.js"></script>

<?php include 'includes/footer.php'; ?>
