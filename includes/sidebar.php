<!-- Sidebar -->
<div class="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 shadow-lg transform -translate-x-full md:translate-x-0 transition-transform duration-200 ease-in-out z-20" id="sidebar">
    <div class="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
        <h1 class="text-2xl font-bold text-primary"><i class="fa-solid fa-layer-group mr-2"></i>FlowPro</h1>
    </div>
    <nav class="p-4 space-y-2">
        <a href="/dashboard" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-chart-line w-6 text-center"></i>
            <span class="ml-3">Dashboard</span>
        </a>
        <a href="/tasks" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-check-double w-6 text-center"></i>
            <span class="ml-3">Tasks</span>
        </a>
        <a href="/calendar" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-calendar-days w-6 text-center"></i>
            <span class="ml-3">Calendar</span>
        </a>
        <a href="/pomodoro" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-stopwatch w-6 text-center"></i>
            <span class="ml-3">Pomodoro</span>
        </a>
        <a href="/notes" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-note-sticky w-6 text-center"></i>
            <span class="ml-3">Notes</span>
        </a>
        <a href="/settings" class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <i class="fa-solid fa-gear w-6 text-center"></i>
            <span class="ml-3">Settings</span>
        </a>
    </nav>
    <div class="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700">
        <button onclick="toggleTheme()" class="w-full flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors mb-2">
            <i class="fa-solid fa-circle-half-stroke w-6 text-center"></i>
            <span class="ml-3">Toggle Theme</span>
        </button>
        <button onclick="handleLogout()" class="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
            <i class="fa-solid fa-sign-out-alt w-6 text-center"></i>
            <span class="ml-3">Logout</span>
        </button>
    </div>
</div>

<!-- Mobile overlay -->
<div class="fixed inset-0 bg-gray-900 bg-opacity-50 z-10 hidden md:hidden" id="sidebar-overlay" onclick="toggleSidebar()"></div>

<!-- Topbar for mobile -->
<div class="md:hidden flex items-center justify-between bg-white dark:bg-gray-800 h-16 px-4 shadow-sm z-20 relative">
    <h1 class="text-xl font-bold text-primary">FlowPro</h1>
    <button onclick="toggleSidebar()" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white focus:outline-none">
        <i class="fa-solid fa-bars text-2xl"></i>
    </button>
</div>

<script>
    function toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }
</script>
