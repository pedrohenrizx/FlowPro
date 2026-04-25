<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
        <header class="mb-8 flex justify-between items-end">
            <div>
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white" id="greeting">Welcome back!</h1>
                <p class="text-gray-600 dark:text-gray-400 mt-1">Here's your productivity overview.</p>
            </div>
            <div class="text-right hidden sm:block">
                <p class="text-lg font-medium text-gray-900 dark:text-white" id="current-date"></p>
            </div>
        </header>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Pending Tasks</p>
                        <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2" id="stat-pending-tasks">0</p>
                    </div>
                    <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-primary">
                        <i class="fa-solid fa-list-check text-xl"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Completed Tasks</p>
                        <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2" id="stat-completed-tasks">0</p>
                    </div>
                    <div class="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
                        <i class="fa-solid fa-check text-xl"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Focus Sessions</p>
                        <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2" id="stat-focus-sessions">0</p>
                    </div>
                    <div class="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center text-red-500">
                        <i class="fa-solid fa-fire text-xl"></i>
                    </div>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Total Notes</p>
                        <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2" id="stat-total-notes">0</p>
                    </div>
                    <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-600">
                        <i class="fa-solid fa-note-sticky text-xl"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Productivity Chart -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 mb-8">
            <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Focus Time (Last 7 Days)</h2>
            <div class="relative h-64 w-full">
                <canvas id="productivity-chart"></canvas>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Recent Tasks -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Tasks</h2>
                    <a href="/tasks" class="text-sm text-primary hover:underline">View all</a>
                </div>
                <ul class="divide-y divide-gray-200 dark:divide-gray-700" id="recent-tasks-list">
                    <!-- Loaded via JS -->
                    <li class="px-6 py-4 text-center text-gray-500 dark:text-gray-400">Loading tasks...</li>
                </ul>
            </div>

            <!-- Recent Notes -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Notes</h2>
                    <a href="/notes" class="text-sm text-primary hover:underline">View all</a>
                </div>
                <div class="p-6 grid gap-4" id="recent-notes-list">
                    <!-- Loaded via JS -->
                    <div class="text-center text-gray-500 dark:text-gray-400">Loading notes...</div>
                </div>
            </div>
        </div>
    </div>
</div>

<script src="assets/js/auth.js"></script> <!-- Ensure auth functions are available -->
<!-- Chart.js -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="assets/js/dashboard.js"></script>

<?php include 'includes/footer.php'; ?>
