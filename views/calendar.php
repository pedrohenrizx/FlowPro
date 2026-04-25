<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8">
    <div class="max-w-6xl mx-auto">
        <header class="mb-8 flex justify-between items-center">
            <div>
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Calendar</h1>
                <p class="text-gray-600 dark:text-gray-400 mt-1">View your upcoming task deadlines.</p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-4">
                <button onclick="changeYear(-1)" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500 transition-colors hidden sm:block" title="Previous Year">
                    <i class="fa-solid fa-angles-left"></i>
                </button>
                <button onclick="changeMonth(-1)" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Previous Month">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <h2 id="current-month-year" class="text-xl font-bold text-gray-900 dark:text-white w-40 md:w-48 text-center">Month Year</h2>
                <button onclick="changeMonth(1)" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Next Month">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
                <button onclick="changeYear(1)" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500 transition-colors hidden sm:block" title="Next Year">
                    <i class="fa-solid fa-angles-right"></i>
                </button>
            </div>
        </header>

        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <!-- Days of week header -->
            <div class="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700">
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Sun</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Mon</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Tue</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Wed</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Thu</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Fri</div>
                <div class="py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Sat</div>
            </div>

            <!-- Calendar Grid -->
            <div id="calendar-grid" class="grid grid-cols-7 auto-rows-fr bg-gray-200 dark:bg-gray-700 gap-px">
                <!-- Days loaded via JS -->
            </div>
        </div>
    </div>
</div>

<script src="assets/js/auth.js"></script>
<script src="assets/js/calendar.js"></script>

<?php include 'includes/footer.php'; ?>
