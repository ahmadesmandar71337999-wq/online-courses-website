// Welcome page CTA button handlers
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userIcon = document.querySelector('.user-icon');

    const welcomeAuth = document.getElementById('welcomeAuth');
    const welcomeLoggedIn = document.getElementById('welcomeLoggedIn');
    const welcomeMessage = document.getElementById('welcomeMessage');

    const token = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('currentUser');
    const user = storedUser ? JSON.parse(storedUser) : null;

    const setLoggedInView = () => {
        if (welcomeAuth) welcomeAuth.classList.add('hidden');
        if (welcomeLoggedIn) welcomeLoggedIn.classList.remove('hidden');
        if (welcomeMessage) {
            welcomeMessage.textContent = user?.name ? `Welcome back, ${user.name}!` : 'Welcome back!';
        }
    };

    const setLoggedOutView = () => {
        if (welcomeAuth) welcomeAuth.classList.remove('hidden');
        if (welcomeLoggedIn) welcomeLoggedIn.classList.add('hidden');
    };

    if (token) {
        setLoggedInView();
    } else {
        setLoggedOutView();
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = '../loginPage/index.html';
        });
    }

    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            window.location.href = '../signupPage/index.html';
        });
    }

    if (userIcon) {
        userIcon.addEventListener('click', () => {
            // If not logged in, go to login page
            if (!localStorage.getItem('authToken')) {
                window.location.href = '../loginPage/index.html';
                return;
            }
            window.location.href = '../userPage/index.html';
        });
        userIcon.title = 'User Dashboard';
    }

    // Optional: if token exists but session expired, userPage will redirect.
    // Refresh view when user returns to welcome page.
    window.addEventListener('focus', () => {
        if (localStorage.getItem('authToken')) {
            setLoggedInView();
        } else {
            setLoggedOutView();
        }
    });
});



