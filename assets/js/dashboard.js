document.addEventListener('DOMContentLoaded', async () => {
    const currentUser = Parse.User.current();
    if (!currentUser) return; // Wait for init.js redirect if not logged in

    // Set Greeting
    const greetingEl = document.getElementById('greeting');
    const hour = new Date().getHours();
    let timeGreeting = 'Good evening';
    if (hour < 12) timeGreeting = 'Good morning';
    else if (hour < 18) timeGreeting = 'Good afternoon';
    greetingEl.textContent = `${timeGreeting}, ${currentUser.get('username')}!`;

    // Set Date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', dateOptions);

    await loadStats(currentUser);
    await loadChart(currentUser);
    await loadRecentTasks(currentUser);
    await loadRecentNotes(currentUser);
});

async function loadChart(user) {
    const Session = Parse.Object.extend("PomodoroSession");
    const query = new Parse.Query(Session);

    // Get past 7 days
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    query.equalTo("user", user);
    query.greaterThanOrEqualTo("createdAt", sevenDaysAgo);
    query.lessThanOrEqualTo("createdAt", today);

    try {
        const results = await query.find();

        // Aggregate by day
        const dataMap = {};
        for(let i=0; i<7; i++) {
            const d = new Date(sevenDaysAgo);
            d.setDate(d.getDate() + i);
            const dateStr = d.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
            dataMap[dateStr] = 0;
        }

        results.forEach(session => {
            const dateStr = session.createdAt.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
            if (dataMap[dateStr] !== undefined) {
                dataMap[dateStr] += session.get("duration") || 0;
            }
        });

        const labels = Object.keys(dataMap);
        const data = Object.values(dataMap);

        const isDark = document.documentElement.classList.contains('dark');
        const textColor = isDark ? '#9ca3af' : '#4b5563';
        const gridColor = isDark ? '#374151' : '#f3f4f6';

        const ctx = document.getElementById('productivity-chart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Focus Time (minutes)',
                    data: data,
                    backgroundColor: '#4f46e5',
                    borderRadius: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: textColor },
                        grid: { color: gridColor }
                    },
                    x: {
                        ticks: { color: textColor },
                        grid: { display: false }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Error loading chart data", error);
    }
}

async function loadStats(user) {
    try {
        // Tasks Stats
        const Task = Parse.Object.extend("Task");
        const pendingQuery = new Parse.Query(Task);
        pendingQuery.equalTo("user", user);
        pendingQuery.notEqualTo("status", "completed");
        const pendingCount = await pendingQuery.count();
        document.getElementById('stat-pending-tasks').textContent = pendingCount;

        const completedQuery = new Parse.Query(Task);
        completedQuery.equalTo("user", user);
        completedQuery.equalTo("status", "completed");
        const completedCount = await completedQuery.count();
        document.getElementById('stat-completed-tasks').textContent = completedCount;

        // Pomodoro Sessions
        const Session = Parse.Object.extend("PomodoroSession");
        const sessionQuery = new Parse.Query(Session);
        sessionQuery.equalTo("user", user);
        const sessionCount = await sessionQuery.count();
        document.getElementById('stat-focus-sessions').textContent = sessionCount;

        // Notes Stats
        const Note = Parse.Object.extend("Note");
        const noteQuery = new Parse.Query(Note);
        noteQuery.equalTo("user", user);
        const noteCount = await noteQuery.count();
        document.getElementById('stat-total-notes').textContent = noteCount;

    } catch (error) {
        console.error("Error loading stats:", error);
    }
}

async function loadRecentTasks(user) {
    const listEl = document.getElementById('recent-tasks-list');
    try {
        const Task = Parse.Object.extend("Task");
        const query = new Parse.Query(Task);
        query.equalTo("user", user);
        query.descending("createdAt");
        query.limit(5);
        const results = await query.find();

        listEl.innerHTML = '';
        if (results.length === 0) {
            listEl.innerHTML = '<li class="px-6 py-4 text-center text-gray-500">No tasks found.</li>';
            return;
        }

        results.forEach(task => {
            const isCompleted = task.get('status') === 'completed';
            const li = document.createElement('li');
            li.className = 'px-6 py-4 flex items-center justify-between';
            li.innerHTML = `
                <div class="flex items-center">
                    <input type="checkbox" disabled ${isCompleted ? 'checked' : ''} class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded cursor-not-allowed">
                    <span class="ml-3 text-sm font-medium ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900 dark:text-gray-100'}">${task.get('title')}</span>
                </div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityClasses(task.get('priority'))}">
                    ${task.get('priority')}
                </span>
            `;
            listEl.appendChild(li);
        });
    } catch (error) {
        listEl.innerHTML = '<li class="px-6 py-4 text-center text-red-500">Error loading tasks.</li>';
    }
}

async function loadRecentNotes(user) {
    const listEl = document.getElementById('recent-notes-list');
    try {
        const Note = Parse.Object.extend("Note");
        const query = new Parse.Query(Note);
        query.equalTo("user", user);
        query.descending("createdAt");
        query.limit(3);
        const results = await query.find();

        listEl.innerHTML = '';
        if (results.length === 0) {
            listEl.innerHTML = '<div class="text-center text-gray-500">No notes found.</div>';
            return;
        }

        results.forEach(note => {
            const div = document.createElement('div');
            div.className = 'p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors';
            // Simple truncation for content
            let content = note.get('content') || '';
            const textContent = content.replace(/<[^>]+>/g, ''); // Strip simple html if any
            const snippet = textContent.length > 60 ? textContent.substring(0, 60) + '...' : textContent;

            div.innerHTML = `
                <h3 class="text-sm font-medium text-gray-900 dark:text-white mb-1 truncate">${escapeHTML(note.get('title'))}</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHTML(snippet)}</p>
            `;
            listEl.appendChild(div);
        });
    } catch (error) {
        listEl.innerHTML = '<div class="text-center text-red-500">Error loading notes.</div>';
    }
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

function getPriorityClasses(priority) {
    switch (priority) {
        case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
        case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
}
