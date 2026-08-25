// Signup form handling
document.addEventListener('DOMContentLoaded', () => {
    const showSignupPopup = (message, timeoutMs = 2000) => {
        const toastEl = document.getElementById('signupToast');
        if (!toastEl) return;

        toastEl.textContent = message || '';
        toastEl.classList.add('show');

        if (toastEl._timer) clearTimeout(toastEl._timer);
        toastEl._timer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, timeoutMs);
    };

    const signupForm = document.getElementById('signupForm');

    if (!signupForm) return;


    const getInput = (id) => document.getElementById(id);

    const showError = (inputEl, message) => {
        if (!inputEl) return;

        let errEl = inputEl.parentElement?.querySelector('.field-error');
        if (!errEl) {
            errEl = document.createElement('div');
            errEl.className = 'field-error';
            errEl.style.color = 'red';
            errEl.style.marginTop = '0.5rem';
            errEl.style.fontSize = '0.9rem';
            inputEl.parentElement.appendChild(errEl);
        }

        errEl.textContent = message;
        inputEl.style.borderColor = 'red';
    };

    const clearError = (inputEl) => {
        if (!inputEl) return;
        const errEl = inputEl.parentElement?.querySelector('.field-error');
        if (errEl) errEl.remove();
        inputEl.style.borderColor = '';
    };

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const firstNameInput = getInput('firstName');
        const lastNameInput = getInput('lastName');
        const emailInput = getInput('email');
        const passwordInput = getInput('password');
        const confirmPasswordInput = getInput('confirmPassword');

        // clear previous errors
        [firstNameInput, lastNameInput, emailInput, passwordInput, confirmPasswordInput].forEach(clearError);

        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Validation 
        if (!firstName || !lastName) {
            showError(firstNameInput, 'First name is required.');
            showError(lastNameInput, 'Last name is required.');
            return;
        }

        if (firstName.length < 2) {
            showError(firstNameInput, 'First name must be at least 2 characters long.');
            return;
        }

        if (lastName.length < 2) {
            showError(lastNameInput, 'Last name must be at least 2 characters long.');
            return;
        }

        if (!email) {
            showError(emailInput, 'Email is required.');
            return;
        }

        if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
            showError(emailInput, 'Please enter a valid email address.');
            return;
        }

        if (!password) {
            showError(passwordInput, 'Password is required.');
            return;
        }

        if (password.length < 6) {
            showError(passwordInput, 'Password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            showError(confirmPasswordInput, 'Passwords do not match.');
            return;
        }

        const payload = { firstName, lastName, email, password };

        try {
            const res = await fetch('http://localhost:3000/api/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const message = data?.message || data?.error || 'this email is already registered';
                const lower = String(message).toLowerCase();

                if (lower.includes('email') || lower.includes('exists')) {
                    showError(emailInput, message);
                } else if (lower.includes('password')) {
                    showError(passwordInput, message);
                } else {
                    // fallback to email area to keep a visible place
                    showError(emailInput, message);
                }
                return;
            }

            const signupCard = document.querySelector('.signup-card');
            if (signupCard) signupCard.style.display = 'none';

            showSignupPopup('Signup successful! Redirecting to login...', 2500);
            setTimeout(() => {
                window.location.href = '../loginPage/index.html';
            }, 2500);
        } catch (err) {
            console.error('Signup error:', err);
            showError(emailInput, 'Network/Server error during signup.');
        }
    });
});

