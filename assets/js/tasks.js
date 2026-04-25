let allFetchedTasks = [];

document.addEventListener('DOMContentLoaded', () => {
    const currentUser = Parse.User.current();
    if (currentUser) {
        loadTasks();
    }
});

async function loadTasks() {
    const user = Parse.User.current();
    if (!user) return;

    const listEl = document.getElementById('tasks-list');
    listEl.innerHTML = '<li class="px-6 py-8 text-center text-gray-500">Loading tasks...</li>';

    const statusFilter = document.getElementById('filter-status').value;
    const priorityFilter = document.getElementById('filter-priority').value;

    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    query.equalTo("user", user);

    if (statusFilter !== 'all') {
        query.equalTo("status", statusFilter);
    }
    if (priorityFilter !== 'all') {
        query.equalTo("priority", priorityFilter);
    }

    // Sort: pending first, then by deadline, then creation
    query.addAscending("status");
    query.addAscending("deadline");
    query.addDescending("createdAt");

    try {
        allFetchedTasks = await query.find();
        applyClientFilters();
    } catch (error) {
        console.error("Error loading tasks:", error);
        listEl.innerHTML = '<li class="px-6 py-8 text-center text-red-500">Error loading tasks.</li>';
    }
}

function applyClientFilters() {
    const searchVal = document.getElementById('search-tasks').value.toLowerCase();
    const sortVal = document.getElementById('sort-tasks').value;

    let filtered = allFetchedTasks.filter(task => {
        const title = (task.get('title') || '').toLowerCase();
        const desc = (task.get('description') || '').toLowerCase();
        return title.includes(searchVal) || desc.includes(searchVal);
    });

    if (sortVal === 'deadline') {
        filtered.sort((a, b) => {
            const d1 = a.get('deadline') ? a.get('deadline').getTime() : Infinity;
            const d2 = b.get('deadline') ? b.get('deadline').getTime() : Infinity;
            return d1 - d2;
        });
    } else if (sortVal === 'newest') {
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } else if (sortVal === 'priority') {
        const pMap = { 'high': 1, 'medium': 2, 'low': 3 };
        filtered.sort((a, b) => {
            const p1 = pMap[a.get('priority') || 'medium'];
            const p2 = pMap[b.get('priority') || 'medium'];
            return p1 - p2;
        });
    }

    renderTasks(filtered);
}

function renderTasks(tasks) {
    const listEl = document.getElementById('tasks-list');
    listEl.innerHTML = '';

    if (tasks.length === 0) {
        listEl.innerHTML = '<li class="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No tasks found matching criteria.</li>';
        return;
    }

    tasks.forEach(task => {
        const isCompleted = task.get('status') === 'completed';
        const deadline = task.get('deadline');
        const deadlineStr = deadline ? new Date(deadline).toLocaleDateString() : '';
        const priorityClass = getPriorityClass(task.get('priority'));

        const li = document.createElement('li');
        li.className = `px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${isCompleted ? 'opacity-75' : ''}`;

        li.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="flex items-start flex-1 min-w-0">
                    <div class="flex-shrink-0 pt-1">
                        <input type="checkbox" onchange="toggleTaskStatus('${task.id}', this.checked)" ${isCompleted ? 'checked' : ''} class="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer">
                    </div>
                    <div class="ml-4 flex-1">
                        <h3 class="text-base font-medium ${isCompleted ? 'text-gray-500 line-through dark:text-gray-400' : 'text-gray-900 dark:text-white'} truncate">
                            ${escapeHTML(task.get('title'))}
                        </h3>
                        ${task.get('description') ? `<p class="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHTML(task.get('description'))}</p>` : ''}
                        <div class="mt-2 flex items-center text-xs text-gray-500 dark:text-gray-400 space-x-4">
                            <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityClass}">
                                ${task.get('priority')}
                            </span>
                            ${deadlineStr ? `<span><i class="fa-regular fa-calendar mr-1"></i> ${deadlineStr}</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="ml-4 flex-shrink-0 flex space-x-2">
                    <button onclick="editTask('${task.id}')" class="text-gray-400 hover:text-indigo-600 transition-colors" title="Edit">
                        <i class="fa-solid fa-pen-to-square text-lg"></i>
                    </button>
                    <button onclick="deleteTask('${task.id}')" class="text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                        <i class="fa-solid fa-trash-can text-lg"></i>
                    </button>
                </div>
            </div>
        `;
        listEl.appendChild(li);
    });
}

function getPriorityClass(priority) {
    switch (priority) {
        case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
        case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
}

// Modal handling
function openTaskModal() {
    document.getElementById('task-form').reset();
    document.getElementById('task-id').value = '';
    document.getElementById('modal-title').textContent = 'Add New Task';
    document.getElementById('task-modal').classList.remove('hidden');
}

function closeTaskModal() {
    document.getElementById('task-modal').classList.add('hidden');
}

async function editTask(taskId) {
    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    try {
        const task = await query.get(taskId);
        document.getElementById('task-id').value = task.id;
        document.getElementById('task-title').value = task.get('title');
        document.getElementById('task-desc').value = task.get('description') || '';
        document.getElementById('task-priority').value = task.get('priority') || 'medium';

        if (task.get('deadline')) {
            const date = new Date(task.get('deadline'));
            document.getElementById('task-deadline').value = date.toISOString().split('T')[0];
        } else {
            document.getElementById('task-deadline').value = '';
        }

        document.getElementById('modal-title').textContent = 'Edit Task';
        document.getElementById('task-modal').classList.remove('hidden');
    } catch (error) {
        console.error('Error fetching task', error);
        Swal.fire('Error', 'Failed to load task details.', 'error');
    }
}

async function saveTask(event) {
    event.preventDefault();

    const user = Parse.User.current();
    if (!user) return;

    const taskId = document.getElementById('task-id').value;
    const title = document.getElementById('task-title').value;
    const desc = document.getElementById('task-desc').value;
    const priority = document.getElementById('task-priority').value;
    const deadlineVal = document.getElementById('task-deadline').value;

    const Task = Parse.Object.extend("Task");
    let task;

    if (taskId) {
        const query = new Parse.Query(Task);
        task = await query.get(taskId);
    } else {
        task = new Task();
        task.set("user", user);
        task.set("status", "pending");
    }

    task.set("title", title);
    task.set("description", desc);
    task.set("priority", priority);

    if (deadlineVal) {
        // Ensure local timezone doesn't mess up the date
        const dateParts = deadlineVal.split('-');
        task.set("deadline", new Date(dateParts[0], dateParts[1] - 1, dateParts[2]));
    } else {
        task.unset("deadline");
    }

    try {
        await task.save();
        closeTaskModal();
        loadTasks();

        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Task saved successfully',
            showConfirmButton: false,
            timer: 3000
        });
    } catch (error) {
        console.error('Error saving task', error);
        Swal.fire('Error', 'Failed to save task.', 'error');
    }
}

async function toggleTaskStatus(taskId, isCompleted) {
    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    try {
        const task = await query.get(taskId);
        task.set("status", isCompleted ? "completed" : "pending");
        await task.save();
        loadTasks(); // Reload to apply filters and styling
    } catch (error) {
        console.error('Error updating status', error);
        Swal.fire('Error', 'Failed to update status.', 'error');
        loadTasks(); // revert UI change
    }
}

async function deleteTask(taskId) {
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#4f46e5',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    });

    if (!result.isConfirmed) return;

    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    try {
        const task = await query.get(taskId);
        await task.destroy();
        loadTasks();
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Task deleted',
            showConfirmButton: false,
            timer: 3000
        });
    } catch (error) {
        console.error('Error deleting task', error);
        Swal.fire('Error', 'Failed to delete task.', 'error');
    }
}

async function clearCompletedTasks() {
    const result = await Swal.fire({
        title: 'Clear completed tasks?',
        text: "This will permanently delete all your completed tasks.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#4f46e5',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, clear them!'
    });

    if (!result.isConfirmed) return;

    const user = Parse.User.current();
    if (!user) return;

    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    query.equalTo("user", user);
    query.equalTo("status", "completed");

    try {
        const completedTasks = await query.find();
        await Parse.Object.destroyAll(completedTasks);
        loadTasks();
        Swal.fire('Cleared!', 'All completed tasks have been deleted.', 'success');
    } catch (error) {
        console.error('Error clearing tasks', error);
        Swal.fire('Error', 'Failed to clear completed tasks.', 'error');
    }
}

function exportTasks() {
    const user = Parse.User.current();
    if (!user || allFetchedTasks.length === 0) {
        Swal.fire('Info', 'No tasks to export.', 'info');
        return;
    }

    const exportData = allFetchedTasks.map(task => ({
        id: task.id,
        title: task.get('title'),
        description: task.get('description'),
        priority: task.get('priority'),
        status: task.get('status'),
        deadline: task.get('deadline') ? task.get('deadline').toISOString() : null,
        createdAt: task.createdAt.toISOString()
    }));

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "flowpro_tasks.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g,
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
