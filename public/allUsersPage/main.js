const token = localStorage.getItem('authToken');

const stateEl = document.getElementById('state');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const usersWrapEl = document.getElementById('usersWrap');
const tbodyEl = document.getElementById('usersTbody');
const emptyEl = document.getElementById('empty');

const getCurrentUserRole = () => {
  const saved = localStorage.getItem('currentUser');
  const parsed = saved ? JSON.parse(saved) : null;
  const role = parsed?.role;
  if (!role) return '';
  return String(role).toLowerCase();
};

const isAdminUI = () => {
  const role = getCurrentUserRole();
  return role === 'admin' || role.includes('admin');
};

const showLoading = () => {
  if (loadingEl) loadingEl.style.display = 'block';
  if (errorEl) errorEl.style.display = 'none';
  if (usersWrapEl) usersWrapEl.style.display = 'none';
  if (emptyEl) emptyEl.style.display = 'none';
};

const showError = (message) => {
  if (loadingEl) loadingEl.style.display = 'none';
  if (usersWrapEl) usersWrapEl.style.display = 'none';
  if (emptyEl) emptyEl.style.display = 'none';
  if (errorEl) {
    errorEl.style.display = 'block';
    errorEl.textContent = message;
  }
};

const showUsers = () => {
  if (loadingEl) loadingEl.style.display = 'none';
  if (errorEl) errorEl.style.display = 'none';
  if (usersWrapEl) usersWrapEl.style.display = 'block';
};

const renderUsers = (users) => {
  tbodyEl.innerHTML = '';

  if (!users || users.length === 0) {
    if (emptyEl) emptyEl.style.display = 'block';
    if (usersWrapEl) usersWrapEl.style.display = 'none';
    return;
  }

  const admin = isAdminUI();

  const rows = users
    .map((u) => {
      const firstName = u.firstName || '';
      const lastName = u.lastName || '';
      const name = `${firstName} ${lastName}`.trim() || u.name || '—';
      const email = u.email || '—';
      const role = u.role || '—';

      const deleteBtn = admin
        ? `<button class="delete-btn" data-user-id="${u._id}" aria-label="Delete ${name}">
            <i class="fa-solid fa-trash"></i> Delete
          </button>`
        : `<span class="actions-muted">—</span>`;

      return `
        <tr>
          <td>${escapeHtml(name)}</td>
          <td>${escapeHtml(email)}</td>
          <td>${escapeHtml(role)}</td>
          <td class="actions-col">${deleteBtn}</td>
        </tr>`;
    })
    .join('');

  tbodyEl.innerHTML = rows;

  // attach delete handlers
  if (admin) {
    tbodyEl.querySelectorAll('.delete-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleDeleteUser(btn.dataset.userId, btn));
    });
  }
};

const escapeHtml = (str) => {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
    .replaceAll('"', '"')
    .replaceAll("'", '&#039;');
};

const handleDeleteUser = async (userId, btnEl) => {
  if (!userId) return;
  const nameCell = btnEl?.closest('tr')?.querySelector('td')?.textContent || 'this user';

  const confirmed = window.confirm(`Are you sure you want to delete ${nameCell}? This action cannot be undone.`);
  if (!confirmed) return;

  try {
    btnEl.disabled = true;
    btnEl.classList.add('is-deleting');

    const res = await fetch(`http://localhost:3000/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data?.message || data?.error || `Failed to delete user (HTTP ${res.status}).`;
      throw new Error(msg);
    }

    // Optimistic UI: remove row
    btnEl.closest('tr')?.remove();

    // If table becomes empty, show empty state
    if (tbodyEl.children.length === 0) {
      usersWrapEl.style.display = 'none';
      emptyEl.style.display = 'block';
    }
  } catch (err) {
    console.error(err);
    alert(err.message || 'An error occurred while deleting the user.');
  } finally {
    btnEl.disabled = false;
    btnEl.classList.remove('is-deleting');
  }
};

const fetchUsers = async () => {
  if (!token) {
    showError('You must be logged in to view users.');
    return;
  }

  showLoading();

  try {
    const res = await fetch('http://localhost:3000/api/users', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok || res.status === 401) {
      throw new Error(data?.message || data?.error || `Failed to load users (HTTP ${res.status}).`);
    }

    const users = data?.data?.users || [];

    showUsers();
    renderUsers(users);
  } catch (err) {
    console.error(err);
    showError(err.message || 'An error occurred while loading users.');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  fetchUsers();
});

