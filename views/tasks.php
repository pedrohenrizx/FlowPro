<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8">
    <div class="max-w-5xl mx-auto">
        <header class="mb-8 flex justify-between items-center">
            <div>
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
                <p class="text-gray-600 dark:text-gray-400 mt-1">Manage your to-dos and projects.</p>
            </div>
            <button onclick="openTaskModal()" class="bg-primary hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center">
                <i class="fa-solid fa-plus mr-2"></i> New Task
            </button>
        </header>

        <!-- Filters & Search -->
        <div class="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6 flex flex-wrap gap-4 items-center justify-between">
            <div class="flex flex-wrap gap-4 items-center">
                <div class="relative">
                    <input type="text" id="search-tasks" oninput="applyClientFilters()" placeholder="Search tasks..." class="block w-48 pl-10 pr-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white">
                    <i class="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-gray-400"></i>
                </div>
                <span class="hidden md:inline text-sm font-medium text-gray-500 dark:text-gray-400">Filter:</span>
                <select id="filter-status" onchange="loadTasks()" class="block w-32 pl-3 pr-8 py-2 text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-primary focus:border-primary rounded-md">
                    <option value="all">All Statuses</option>
                    <option value="pending" selected>Pending</option>
                    <option value="completed">Completed</option>
                </select>
                <select id="filter-priority" onchange="loadTasks()" class="block w-32 pl-3 pr-8 py-2 text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-primary focus:border-primary rounded-md">
                    <option value="all">All Priorities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
                <select id="sort-tasks" onchange="applyClientFilters()" class="block w-40 pl-3 pr-8 py-2 text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-primary focus:border-primary rounded-md">
                    <option value="default">Sort by Default</option>
                    <option value="deadline">Sort by Deadline</option>
                    <option value="priority">Sort by Priority</option>
                    <option value="newest">Sort by Newest</option>
                </select>
            </div>
            <div class="flex gap-2">
                <button onclick="clearCompletedTasks()" class="text-sm bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:text-red-400 px-3 py-2 rounded-md transition-colors"><i class="fa-solid fa-trash-can mr-1"></i> Clear Completed</button>
                <button onclick="exportTasks()" class="text-sm bg-gray-50 hover:bg-gray-100 text-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 px-3 py-2 rounded-md transition-colors"><i class="fa-solid fa-download mr-1"></i> Export JSON</button>
            </div>
        </div>

        <!-- Task List -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <ul class="divide-y divide-gray-200 dark:divide-gray-700" id="tasks-list">
                <!-- Loaded via JS -->
                <li class="px-6 py-8 text-center text-gray-500 dark:text-gray-400">Loading tasks...</li>
            </ul>
        </div>
    </div>
</div>

<!-- Task Modal -->
<div id="task-modal" class="fixed z-50 inset-0 overflow-y-auto hidden" aria-labelledby="modal-title" role="dialog" aria-modal="true">
  <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
    <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onclick="closeTaskModal()"></div>
    <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
    <div class="inline-block align-bottom bg-white dark:bg-gray-800 rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
      <form id="task-form" onsubmit="saveTask(event)">
          <input type="hidden" id="task-id">
          <div class="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900 dark:text-white" id="modal-title">
                  Add New Task
                </h3>
                <div class="mt-4 space-y-4">
                  <div>
                      <label for="task-title" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                      <input type="text" name="task-title" id="task-title" required class="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border">
                  </div>
                  <div>
                      <label for="task-desc" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                      <textarea id="task-desc" name="task-desc" rows="3" class="mt-1 shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2"></textarea>
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                      <div>
                          <label for="task-priority" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Priority</label>
                          <select id="task-priority" name="task-priority" class="mt-1 block w-full py-2 px-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                            <option value="low">Low</option>
                            <option value="medium" selected>Medium</option>
                            <option value="high">High</option>
                          </select>
                      </div>
                      <div>
                          <label for="task-deadline" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Deadline</label>
                          <input type="date" name="task-deadline" id="task-deadline" class="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border">
                      </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button type="submit" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-primary text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:ml-3 sm:w-auto sm:text-sm">
              Save
            </button>
            <button type="button" onclick="closeTaskModal()" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-800 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
              Cancel
            </button>
          </div>
      </form>
    </div>
  </div>
</div>

<script src="assets/js/auth.js"></script>
<script src="assets/js/tasks.js"></script>

<?php include 'includes/footer.php'; ?>
