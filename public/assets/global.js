// ===== Dark / Light Mode =====
const toggle_btn = document.getElementById('modeToggle');
const page_body = document.body;

// دالة لتطبيق المظهر فوراً بناءً على القيمة الحالية
const apply_theme_mode = (mode) => {
    if (mode === "light") {
        page_body.classList.add('light-mode');
        page_body.classList.remove('dark-mode');
        if (toggle_btn) toggle_btn.textContent = '☀️';
    } else {
        page_body.classList.add('dark-mode');
        page_body.classList.remove('light-mode');
        if (toggle_btn) toggle_btn.textContent = '🌙';
    }
};

// تشغيل التطبيق فور تحميل الـ DOM للتخلص من مشكلة الارتداد عند الـ Reload
window.addEventListener("DOMContentLoaded", () => {
    const saved_mode = localStorage.getItem("mode") || "dark"; // وضع dark كافتراضي فقط لو كان فارغاً
    apply_theme_mode(saved_mode);
});

// تغيير المظهر عند الضغط على الزر ومزامنته مع السيرفر
if (toggle_btn) {
    toggle_btn.addEventListener('click', async () => {
        page_body.classList.toggle('light-mode');
        page_body.classList.toggle('dark-mode');

        const current_mode = page_body.classList.contains('light-mode') ? 'light' : 'dark';
        
        // تحديث محلي فوري ليظل ثابتاً عند التنقل
        localStorage.setItem("mode", current_mode);
        toggle_btn.textContent = current_mode === 'light' ? '☀️' : '🌙';

        // إرسال التحديث للسيرفر لحفظه بالـ Model
        const auth_token = localStorage.getItem('authToken');
        if (auth_token) {
            try {
                await fetch('http://localhost:3000/api/users/changeTheme', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${auth_token}`
                    },
                    body: JSON.stringify({ theme: current_mode })
                });
            } catch (err) {
                console.error('Failed to sync theme with server:', err);
            }
        }
    });
}
// ===== Mobile Menu =====
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});
}




