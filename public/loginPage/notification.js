// Login page toast notifications helper

export function showToast(message, { type = 'success', timeoutMs = 3000 } = {}) {
    const toastEl = document.getElementById('loginToast');
    if (!toastEl) return;

    toastEl.textContent = message || '';
    toastEl.dataset.type = type;
    toastEl.classList.add('show');

    if (toastEl._timer) clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
        toastEl.classList.remove('show');
    }, timeoutMs);
}

