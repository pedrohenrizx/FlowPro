<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8">
    <div class="max-w-3xl mx-auto">
        <header class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p class="text-gray-600 dark:text-gray-400 mt-1">Manage your profile and application preferences.</p>
        </header>

        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Profile Information</h2>
            <form id="settings-form" onsubmit="handleProfileUpdate(event)">
                <div class="space-y-6">
                    <div>
                        <label for="username" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Username</label>
                        <input type="text" id="username" class="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm dark:bg-gray-700 dark:text-white" required>
                    </div>
                    <div>
                        <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                        <input type="email" id="email" class="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm dark:bg-gray-700 dark:text-white" required>
                    </div>
                    <div class="pt-4 flex items-center justify-end">
                        <button type="submit" class="bg-primary border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                            Save Changes
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>

<script src="assets/js/auth.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    const user = Parse.User.current();
    if (user) {
        document.getElementById('username').value = user.get('username') || '';
        document.getElementById('email').value = user.get('email') || '';
    }
});

async function handleProfileUpdate(event) {
    event.preventDefault();
    const user = Parse.User.current();
    if (!user) return;

    user.set('username', document.getElementById('username').value);
    user.set('email', document.getElementById('email').value);

    try {
        await user.save();
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Profile updated successfully',
            showConfirmButton: false,
            timer: 3000
        });
    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}
</script>

<?php include 'includes/footer.php'; ?>