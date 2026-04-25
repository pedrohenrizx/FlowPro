async function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');
    const errorText = document.getElementById('error-text');

    try {
        const user = await Parse.User.logIn(username, password);
        window.location.href = '/dashboard';
    } catch (error) {
        errorText.textContent = error.message;
        errorMsg.classList.remove('hidden');
    }
}

async function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');
    const errorText = document.getElementById('error-text');

    const user = new Parse.User();
    user.set("username", username);
    user.set("password", password);
    user.set("email", email);

    try {
        await user.signUp();
        window.location.href = '/dashboard';
    } catch (error) {
        errorText.textContent = error.message;
        errorMsg.classList.remove('hidden');
    }
}

function handleLogout() {
    Parse.User.logOut().then(() => {
        window.location.href = '/login';
    });
}

async function handlePasswordReset(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const errorMsg = document.getElementById('error-msg');
    const errorText = document.getElementById('error-text');

    try {
        await Parse.User.requestPasswordReset(email);
        Swal.fire('Success', 'Password reset email sent!', 'success').then(() => {
            window.location.href = '/login';
        });
    } catch (error) {
        if (typeof Swal !== 'undefined') {
            Swal.fire('Error', error.message, 'error');
        } else {
            errorText.textContent = error.message;
            errorMsg.classList.remove('hidden');
        }
    }
}
