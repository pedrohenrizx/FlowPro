let currentDate = new Date();
let tasks = [];

document.addEventListener('DOMContentLoaded', () => {
    if (Parse.User.current()) {
        loadTasksAndRender();
    }
});

async function loadTasksAndRender() {
    const user = Parse.User.current();
    if (!user) return;

    const Task = Parse.Object.extend("Task");
    const query = new Parse.Query(Task);
    query.equalTo("user", user);
    query.exists("deadline"); // Only fetch tasks with deadlines

    try {
        tasks = await query.find();
        renderCalendar();
    } catch (error) {
        console.error("Error loading tasks for calendar", error);
    }
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Update Header
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    document.getElementById('current-month-year').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    // Previous month empty slots
    for (let i = 0; i < startingDay; i++) {
        const div = document.createElement('div');
        div.className = 'bg-gray-50 dark:bg-gray-800/50 min-h-[120px] p-2';
        grid.appendChild(div);
    }

    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

    // Current month days
    for (let i = 1; i <= totalDays; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const isToday = isCurrentMonth && i === today.getDate();

        // Find tasks for this day
        const dayTasks = tasks.filter(t => {
            const d = t.get('deadline');
            if(!d) return false;
            // Compare local YYYY-MM-DD
            const taskDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            return taskDateStr === dateStr;
        });

        const div = document.createElement('div');
        div.className = `bg-white dark:bg-gray-800 min-h-[120px] p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50 ${isToday ? 'ring-2 ring-inset ring-primary' : ''}`;

        let html = `<div class="font-medium text-sm ${isToday ? 'text-primary' : 'text-gray-900 dark:text-gray-300'} mb-1">${i}</div>`;
        html += `<div class="space-y-1 mt-1">`;

        dayTasks.forEach(t => {
            const isCompleted = t.get('status') === 'completed';
            const colorClass = getPriorityColorClass(t.get('priority'));
            // Escape values for safe html embedding
            const safeTitle = escapeHTML(t.get('title'));
            const safeDesc = escapeHTML(t.get('description') || 'No description provided.');
            const safeStatus = t.get('status');
            const safePriority = t.get('priority');

            html += `
                <button onclick="showTaskDetails('${safeTitle}', '${safeDesc}', '${safeStatus}', '${safePriority}')" class="w-full text-left block px-2 py-1 text-xs rounded truncate transition-opacity hover:opacity-80 ${colorClass} ${isCompleted ? 'opacity-50 line-through' : ''}">
                    ${safeTitle}
                </button>
            `;
        });

        html += `</div>`;
        div.innerHTML = html;
        grid.appendChild(div);
    }

    // Fill remaining slots
    const totalCells = startingDay + totalDays;
    const remainingEmpty = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);

    for (let i = 0; i < remainingEmpty; i++) {
        const div = document.createElement('div');
        div.className = 'bg-gray-50 dark:bg-gray-800/50 min-h-[120px] p-2';
        grid.appendChild(div);
    }
}

function getPriorityColorClass(priority) {
    switch (priority) {
        case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
        case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
        case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
        default: return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300';
    }
}

function changeMonth(delta) {
    currentDate.setMonth(currentDate.getMonth() + delta);
    renderCalendar();
}

function changeYear(delta) {
    currentDate.setFullYear(currentDate.getFullYear() + delta);
    renderCalendar();
}

function showTaskDetails(title, desc, status, priority) {
    let pColor = '';
    if (priority === 'high') pColor = 'text-red-500';
    else if (priority === 'medium') pColor = 'text-yellow-500';
    else pColor = 'text-green-500';

    Swal.fire({
        title: title,
        html: `
            <div class="text-left mt-4 space-y-3">
                <p class="text-gray-600 dark:text-gray-300">${desc}</p>
                <div class="flex items-center justify-between text-sm pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span><span class="font-medium">Status:</span> ${status}</span>
                    <span><span class="font-medium">Priority:</span> <span class="${pColor} capitalize">${priority}</span></span>
                </div>
            </div>
        `,
        showCloseButton: true,
        showConfirmButton: false,
        customClass: {
            container: 'dark:bg-gray-900',
            popup: 'dark:bg-gray-800 dark:text-white',
            title: 'dark:text-white',
            closeButton: 'dark:text-gray-400 dark:hover:text-white'
        }
    });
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
