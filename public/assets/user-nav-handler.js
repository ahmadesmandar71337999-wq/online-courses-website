// Global user icon navigation handler
// Include this script in pages to enable user dashboard access

document.addEventListener('DOMContentLoaded', () => {
    const userIcon = document.querySelector('.user-icon');
    if (userIcon) {
        userIcon.style.cursor = 'pointer';
        userIcon.title = 'User Dashboard';
        userIcon.addEventListener('click', () => {
            window.location.href = '../userPage/index.html';
        });
    }
});

