// Initialize Parse
Parse.serverURL = 'https://parseapi.back4app.com'; // This is your Server URL
// Remember to inform BOTH the Back4App Application ID AND the JavaScript KEY
Parse.initialize(
  'Nw2tUqWdMpa5TyUhmE55g8Skt7bgh0PRCcifBj18', // This is your Application ID
  'SKiKxnTdtmBW10hfV4dbx7KUOOp27FcRzoN3XaDU' // This is your Javascript key
);

// Check current user
document.addEventListener("DOMContentLoaded", () => {
    const currentUser = Parse.User.current();

    // Protect routes
    const path = window.location.pathname;
    // Handle root '/', '/login', '/register'
    const isAuthPage = path === '/login' || path === '/register' || path.includes('login.php') || path.includes('register.php');

    if (!currentUser && !isAuthPage) {
        window.location.href = '/login';
    } else if (currentUser && isAuthPage) {
        window.location.href = '/dashboard';
    }

    // Handle theme initialization
    initTheme();

    // Dynamic Page Titles
    updatePageTitle(path);

    // Register Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log('SW registered!', reg))
            .catch(err => console.log('SW registration failed!', err));
    }
});

function updatePageTitle(path) {
    const routeTitles = {
        '/dashboard': 'Dashboard',
        '/tasks': 'Tasks',
        '/pomodoro': 'Pomodoro Timer',
        '/notes': 'Notes',
        '/calendar': 'Calendar',
        '/settings': 'Settings',
        '/login': 'Login',
        '/register': 'Register',
        '/forgot-password': 'Forgot Password'
    };

    // Exact match or contains
    let titleStr = 'FlowPro';
    for (const [route, title] of Object.entries(routeTitles)) {
        if (path.includes(route)) {
            titleStr = `${title} - FlowPro`;
            break;
        }
    }
    document.title = titleStr;
}

// Theme management
function initTheme() {
    const isDarkMode = localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDarkMode) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}
