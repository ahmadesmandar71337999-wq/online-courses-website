// Login form handling
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (!loginForm) return;

    const showLoginPopup = (message, type = 'success', timeoutMs = 3000) => {
        const toastEl = document.getElementById('loginToast');
        if (!toastEl) return;

        toastEl.textContent = message || '';
        toastEl.dataset.type = type;
        toastEl.classList.add('show');

        if (toastEl._timer) clearTimeout(toastEl._timer);
        toastEl._timer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, timeoutMs);
    };

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();


        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Clear previous errors
        if (emailError) emailError.textContent = '';
        if (passwordError) passwordError.textContent = '';

        // Basic validation
        if (!email) {
            if (emailError) emailError.textContent = 'Email is required.';
            if (passwordError) passwordError.textContent = '';
            return;
        }
        if (!password) {
            if (passwordError) passwordError.textContent = 'Password is required.';
            return;
        }

        try {
            const res = await fetch('http://localhost:3000/api/users/login', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const message = data?.message || data?.error || 'Login failed';

                // Show error under inputs (prefer password error for invalid credentials)
                if (passwordError) {
                    passwordError.textContent = 'Incorrect email or password.';
                }
                if (emailError && !emailError.textContent) {
                    emailError.textContent = '';
                }
                return;
            }

            const token = data?.data?.token;
            if (!token) {
                if (passwordError) passwordError.textContent = 'Login failed. Please try again.';
                return;
            }


            // Store token for later authenticated requests
            localStorage.setItem('authToken', token);

            const user_data = data?.data?.user;
            const user_theme_mode = user_data?.theme || "dark"; // إذا لم يكن محدداً، نعتمد الوضع الداكن كافتراضي
            
            // حفظ المظهر في الـ localStorage لتقرأه بقية الصفحات فوراً عند الانتقال
            localStorage.setItem("mode", user_theme_mode);

            // تطبيق فوري للمظهر على صفحة الـ login الحالية لمنع حدوث وميض بزيارة الصفحة التالية
            const page_body = document.body;
            const toggle_btn = document.getElementById('modeToggle');

            if (user_theme_mode === 'light') {
                page_body.classList.add('light-mode');
                page_body.classList.remove('dark-mode');
                if (toggle_btn) toggle_btn.textContent = '☀️';
            } else {
                page_body.classList.add('dark-mode');
                page_body.classList.remove('light-mode');
                if (toggle_btn) toggle_btn.textContent = '🌙';
            }

            showLoginPopup('Login successful', 'success');


            // Redirect to welcome page (or dashboard)
            // delay so toast has time to appear
            setTimeout(() => {
                window.location.href = '../welcomPage/index.html';
            }, 1000);

        } catch (err) {
            console.error('Login error:', err);
            showLoginPopup('Network/Server error during login.', 'error');
        }
    });
});




