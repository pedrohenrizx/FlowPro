<?php
// Simple PHP Router

// For PHP's built-in server to serve static files directly
if (php_sapi_name() === 'cli-server') {
    $path = realpath(__DIR__ . parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH));
    if ($path !== false && is_file($path) && strpos($path, __DIR__) === 0) {
        return false;
    }
}

// Get the requested URI without the query string
$request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Remove base path if your app is not at the root (optional, adjust if needed)
// $base_path = '/flowpro';
// if (strpos($request_uri, $base_path) === 0) {
//     $request_uri = substr($request_uri, strlen($base_path));
// }

// Define available routes mapping to view files
$routes = [
    '/' => 'views/dashboard.php',
    '/dashboard' => 'views/dashboard.php',
    '/login' => 'views/login.php',
    '/register' => 'views/register.php',
    '/tasks' => 'views/tasks.php',
    '/pomodoro' => 'views/pomodoro.php',
    '/notes' => 'views/notes.php',
    '/calendar' => 'views/calendar.php',
    '/settings' => 'views/settings.php',
    '/forgot-password' => 'views/forgot-password.php',
];

// Fallback logic
if (array_key_exists($request_uri, $routes)) {
    require $routes[$request_uri];
} else {
    // Basic 404 handler
    http_response_code(404);
    echo "<h1>404 Not Found</h1>";
    echo "<p>The requested page <strong>" . htmlspecialchars($request_uri) . "</strong> does not exist.</p>";
    echo "<a href='/'>Go to Dashboard</a>";
}
?>