// User Dashboard main.js
// Reuses logic from summariesPage

const summaries_list = [
    { name: "c#", path: "summaries_files/c#.pdf" },
    { name: "java", path: "summaries_files/java.pdf" },
    { name: "python", path: "summaries_files/python.pdf" },
    { name: "javascript", path: "summaries_files/javascript.pdf" },
    { name: "html", path: "summaries_files/html.pdf" },
    { name: "css", path: "summaries_files/css.pdf" },
    { name: "sql", path: "summaries_files/sql.pdf" },
    { name: "reactjs", path: "summaries_files/reactjs.pdf" },
    { name: "php", path: "summaries_files/php.pdf" },
    { name: "nodejs", path: "summaries_files/nodejs.pdf" },
    { name: "nextjs", path: "summaries_files/nextjs.pdf" },
    { name: "flutter", path: "summaries_files/flutter.pdf" },
    { name: "laravel", path: "summaries_files/laravel.pdf" }
];

let favoriteSummaries = [];

let currentUser = { name: 'USER', email: 'USER_EMAIL', avatar: '👤' };

const token = localStorage.getItem('authToken');

const showProfileLoginRequiredMessage = () => {
    const mainContainer = document.querySelector('.dashboard-container') || document.body;

// clear local storage
localStorage.removeItem('authToken');
localStorage.removeItem('currentUser');
localStorage.removeItem('favoriteSummaries');
mainContainer.innerHTML =` 
    <div class="auth-required-container" style="text-align: center; margin: 100px auto; max-width: 500px;">
        <span class="lock-icon" style="font-size: 3rem; display: block; margin-bottom: 15px;">🔒</span>
        <p class="auth-message">Your session has expired. Please log in again to access the dashboard and profile.</p>
        <a href="../loginPage/index.html" class="auth-login-btn">Login</a>
    </div>`
}

const getFavorites = () => {
    const saved = localStorage.getItem('favoriteSummaries');
    return saved ? JSON.parse(saved) : [];
};

const saveFavorites = (favorites) => {
    localStorage.setItem('favoriteSummaries', JSON.stringify(favorites));
};

const isFavorite = (name) => favoriteSummaries.includes(name);

const toggleFavorite = async (name) => {
    if (!token) {
        showProfileLoginRequiredMessage();
        return;
    }

    const isFav = favoriteSummaries.includes(name);
    const url = isFav ? 'http://localhost:3000/api/users/removeFromFavouriteSummary' : 'http://localhost:3000/api/users/addToFavouriteSummary';

    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ summaryName: name }),
        });
        const data = await res.json()
        if (res.ok) {
            favoriteSummaries = data.data.map(summary => summary.name);
            localStorage.setItem('favoriteSummaries', JSON.stringify(favoriteSummaries));
            renderFavorites();
        } else if (res.status === 401) {
            showProfileLoginRequiredMessage();
        } else {
            alert('Failed to update favorites');
        }
    } catch (err) {
        console.error('Error toggling favorite:', err);
        alert('An error occurred while updating favorites. Please try again later.');
    }
};

const getCurrentUser = () => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : currentUser;
};

// get user local data if the server is not responding
const renderUserInfo = () => {
    const user = getCurrentUser();
    if (!user) return;

    const userNameEl = document.getElementById('userName');
    const userEmailEl = document.getElementById('userEmail');
    const userAvatarEl = document.getElementById('userAvatar');

    if (userNameEl) userNameEl.textContent = user.name;
    if (userEmailEl) userEmailEl.textContent = user.email;
    if (userAvatarEl) userAvatarEl.textContent = user.avatar || '👤';
};

//fetch user name and email from backend(server)
const fetchUserProfile = async () => {
    if (!token) {
        showProfileLoginRequiredMessage();
        return;
    }

    try {
        const res = await fetch('http://localhost:3000/api/users/profile', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const userData = await res.json();

        if (!res.ok || res.status === 401) {
            showProfileLoginRequiredMessage();
            return;
        }

        if (res.ok ) {
            const user = userData.data;
            const fullName = `${user.firstName} ${user.lastName}`;

            if (user.favouriteSummary) {
            favoriteSummaries = user.favouriteSummary.map(summary => summary.name);
            }

            const db_theme_mode = user.theme || "dark";
            
            //update local storage for theme
            localStorage.setItem("mode", db_theme_mode);

            // تطبيق المظهر القادم من السيرفر على عناصر الصفحة الحالية
            const page_body = document.body;
            const toggle_btn = document.getElementById('modeToggle');
            
            if (db_theme_mode === 'light') {
                page_body.classList.add('light-mode');
                page_body.classList.remove('dark-mode');
                if (toggle_btn) toggle_btn.textContent = '☀️';
            } else {
                page_body.classList.add('dark-mode');
                page_body.classList.remove('light-mode');
                if (toggle_btn) toggle_btn.textContent = '🌙';
            }

            const userStoragePayload = {
                name: fullName,
                email: user.email,
                role: user.role,
                theme : db_theme_mode
            };


            // update DOM
            const userNameEl = document.getElementById('userName');
            const userEmailEl = document.getElementById('userEmail');
            const userAvatarEl = document.getElementById('userAvatar');

            if (userNameEl) userNameEl.textContent = fullName;
            if (userEmailEl) userEmailEl.textContent = user.email;
            if (userAvatarEl) userAvatarEl.textContent = fullName.charAt(0).toUpperCase() || '👤';

            // Admin UI adjustments
            const roleRaw = user.role;
            const role = (roleRaw === undefined || roleRaw === null) ? '' : roleRaw.toString().trim().toLowerCase();
            // requirement: visible only when role === ADMIN (server role)
            const isAdmin = roleRaw === 'ADMIN' || role === 'admin';



            const verifyAdminBtn = document.getElementById('verifyAdminBtn');
            const verifyAdminForm = document.getElementById('verifyAdminForm');

            const userInfoTitleText = document.getElementById('userInfoTitleText');
            const userInfoTitleIcon = document.getElementById('userInfoTitleIcon');

            const viewAllUsersBtn = document.getElementById('viewAllUsersBtn');
            if (viewAllUsersBtn) {
                viewAllUsersBtn.addEventListener('click', () => {
                    window.location.href = '../allUsersPage/index.html';
                });
            }

            const addCourseBtn = document.getElementById('addCourseBtn');
            const addSummaryBtn = document.getElementById('addSummaryBtn');

            if (isAdmin) {
                if (verifyAdminBtn) verifyAdminBtn.classList.add('hidden');
                if (verifyAdminForm) verifyAdminForm.classList.add('hidden');

                if (viewAllUsersBtn) viewAllUsersBtn.classList.remove('hidden');

                // show Add Course only for admins
                if (addCourseBtn) addCourseBtn.classList.remove('hidden');

                // show Add Summary only for admins
                if (addSummaryBtn) addSummaryBtn.classList.remove('hidden');

                if (document.getElementById('generateAdminCodeBtn')) {
                    document.getElementById('generateAdminCodeBtn').classList.remove('hidden')
                }


                // swap title to Admin Information + admin icon
                if (userInfoTitleText) userInfoTitleText.textContent = 'Admin Information';
                if (userInfoTitleIcon) {
                    userInfoTitleIcon.className = 'fas fa-shield-alt';
                    userInfoTitleIcon.setAttribute('aria-hidden', 'true');
                }
            } else {
                if (viewAllUsersBtn) viewAllUsersBtn.classList.add('hidden');
                if (addCourseBtn) addCourseBtn.classList.add('hidden');
                if (document.getElementById('generateAdminCodeBtn')) {
                    document.getElementById('generateAdminCodeBtn').classList.add('hidden')
                }
                if (document.getElementById('generateAdminCodeForm')) {
                    document.getElementById('generateAdminCodeForm').classList.add('hidden')
                }
            }





            renderFavorites();

            // save to local storage
            localStorage.setItem('currentUser', JSON.stringify(userStoragePayload));
        } 

    } catch (err) {
        console.error('Error fetching user profile:', err);
        showProfileLoginRequiredMessage();
        // Keep local rendering fallback
    }
};

const renderFavorites = () => {
    const container = document.getElementById('favoritesContainer');
    if (!container) return;

    const favorites = favoriteSummaries
        .map(name => summaries_list.find(s => s.name === name))
        .filter(Boolean);

    if (favorites.length === 0) {
        container.innerHTML = '<p style="text-align: center; opacity: 0.7;">No favorite summaries yet. <a href="../summariesPage/index.html">Add some!</a></p>';
        return;
    }

    container.innerHTML = favorites.map(item =>
        `<div class="summary_card">
            <span class="card_icon">📚</span>
            <button class="favorite-btn" data-name="${item.name}" aria-label="Toggle ${item.name} favorite">
                <i class="fas fa-star" style="color: ${isFavorite(item.name) ? '#ffd700' : '#90EE90'}"></i>
            </button>
            <h3>${item.name}</h3>
            <a href="../summariesPage/${item.path}" target="_blank" class="view_btn">View PDF</a>
        </div>`
    ).join('');

    container.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const name = btn.dataset.name;
            if (name) toggleFavorite(name);
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    if (!token) {
        showProfileLoginRequiredMessage();
        return;
    }

    // Admin UI: Add Course
    const addCourseBtn = document.getElementById('addCourseBtn');
    const addCourseModal = document.getElementById('addCourseModal');
    const addCourseForm = document.getElementById('addCourseForm');

    const openAddCourseModal = () => {
        if (!addCourseModal) return;
        addCourseModal.classList.remove('hidden');
        addCourseModal.classList.add('show');
        addCourseModal.setAttribute('aria-hidden', 'false');

        const titleEl = document.getElementById('addCourseTitle');
        if (titleEl) setTimeout(() => titleEl.focus(), 0);
    };

    const closeAddCourseModal = () => {
        if (!addCourseModal) return;
        addCourseModal.classList.add('hidden');
        addCourseModal.classList.remove('show');
        addCourseModal.setAttribute('aria-hidden', 'true');
    };


    if (addCourseBtn) {
        addCourseBtn.addEventListener('click', () => openAddCourseModal());
    }

    // Close modal on overlay click / close button
    if (addCourseModal) {
        const overlayEl = addCourseModal.querySelector('.modal-overlay');
        if (overlayEl) overlayEl.addEventListener('click', closeAddCourseModal);

        addCourseModal.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.getAttribute && target.getAttribute('data-close') === 'true') {
                closeAddCourseModal();
            }
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && addCourseModal && addCourseModal.classList.contains('show')) {
                closeAddCourseModal();
            }
        });
    }


    // Admin: Add Summary
    const addSummaryBtn = document.getElementById('addSummaryBtn');
    const addSummaryModal = document.getElementById('addSummaryModal');
    const addSummaryForm = document.getElementById('addSummaryForm');

    const summaryNameEl = document.getElementById('summaryName');
    const summaryPathEl = document.getElementById('summaryPath');
    const addSummaryErrorEl = document.getElementById('addSummaryError');
    const addSummarySuccessEl = document.getElementById('addSummarySuccess');
    // cancel button inside modal uses data-close="true"
    // kept for backward compatibility if the element ever exists
    const cancelAddSummaryBtn = document.getElementById('cancelAddSummaryBtn');



    const openAddSummaryModal = () => {
        if (!addSummaryModal) return;
        addSummaryModal.classList.remove('hidden');
        addSummaryModal.classList.add('show');
        addSummaryModal.setAttribute('aria-hidden', 'false');

        setTimeout(() => summaryNameEl?.focus(), 0);
    };

    const closeAddSummaryModal = () => {
        if (!addSummaryModal) return;
        addSummaryModal.classList.add('hidden');
        addSummaryModal.classList.remove('show');
        addSummaryModal.setAttribute('aria-hidden', 'true');
    };

    if (addSummaryBtn) {
        addSummaryBtn.addEventListener('click', () => openAddSummaryModal());
    }

    if (addSummaryModal) {
        const overlayEl = addSummaryModal.querySelector('.modal-overlay');
        if (overlayEl) overlayEl.addEventListener('click', closeAddSummaryModal);

        addSummaryModal.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.getAttribute && target.getAttribute('data-close') === 'true') {
                closeAddSummaryModal();
            }
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && addSummaryModal && addSummaryModal.classList.contains('show')) {
                closeAddSummaryModal();
            }
        });
    }

    const submitAddSummary = async (e) => {
        e.preventDefault();
        if (!addSummaryForm) return;


        const summaryName = summaryNameEl?.value?.trim() || '';
        const summaryPath = summaryPathEl?.value?.trim() || '';

        if (addSummaryErrorEl) addSummaryErrorEl.textContent = '';
        if (addSummarySuccessEl) addSummarySuccessEl.textContent = '';

        if (!summaryName || !summaryPath) {
            if (addSummaryErrorEl) addSummaryErrorEl.textContent = 'Both fields are required.';
            return;
        }

        try {
            const res = await fetch('http://localhost:3000/api/users/addSummary', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    summaryName,
                    path: summaryPath
                })
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const msg =
                    data?.message ||
                    data?.error ||
                    (data ? JSON.stringify(data) : '') ||
                    `Request failed (${res.status})`;

                if (addSummaryErrorEl) addSummaryErrorEl.textContent = msg;
                return;
            }

            if (addSummarySuccessEl) addSummarySuccessEl.textContent = 'Summary added successfully.';

            // Refresh favorites UI (favorites list is name-based)
            // Also refresh favorites from server in case user has favs updated.
            await fetchUserProfile();

            // Fetch all summaries and re-render the current favorites section to include new summary if it's already favorite
            const resSummaries = await fetch('http://localhost:3000/api/users/getAllSummaries');
            const dataSummaries = await resSummaries.json().catch(() => ({}));
            if (resSummaries.ok && dataSummaries?.data) {
                summaries_list = dataSummaries.data;
            }

            renderFavorites();

            closeAddSummaryModal();
            if (summaryNameEl) summaryNameEl.value = '';

            if (summaryPathEl) summaryPathEl.value = '';
            if (addSummaryErrorEl) addSummaryErrorEl.textContent = '';
            if (addSummarySuccessEl) addSummarySuccessEl.textContent = '';
        } catch (err) {
            console.error(err);
            if (addSummaryErrorEl) addSummaryErrorEl.textContent = '';
        }
    };

    if (addSummaryForm) {
        addSummaryForm.addEventListener('submit', submitAddSummary);
    }

    const submitAddCourse = async (e) => {
        e.preventDefault();
        if (!addCourseForm) return;


        const title = document.getElementById('addCourseTitle')?.value?.trim();
        const description = document.getElementById('addCourseDescription')?.value?.trim();
        const courseLink = document.getElementById('addCourseLink')?.value?.trim();

        const addCourseErrorEl = document.getElementById('addCourseError');
        const addCourseSuccessEl = document.getElementById('addCourseSuccess');
        if (addCourseErrorEl) addCourseErrorEl.textContent = '';
        if (addCourseSuccessEl) addCourseSuccessEl.textContent = '';

        if (!title || !description || !courseLink) {
            if (addCourseErrorEl) addCourseErrorEl.textContent = 'All fields are required.';
            return;
        }

        try {
            const res = await fetch('http://localhost:3000/api/courses/addCourse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    courseLink
                })
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                if (addCourseErrorEl) addCourseErrorEl.textContent = data?.message || 'Failed to add course.';
                return;
            }

            closeAddCourseModal();
            // Redirect to CoursesPage so it renders the newly created course dynamically
            window.location.href = '../coursesPage/index.html';
        } catch (err) {
            console.error(err);
            if (addCourseErrorEl) addCourseErrorEl.textContent = 'Failed to add course.';
        }
    };

    if (addCourseForm) {
        addCourseForm.addEventListener('submit', submitAddCourse);
    }


    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('authToken');
            localStorage.removeItem('currentUser');
            localStorage.removeItem('favoriteSummaries');
            localStorage.setItem('mode', 'dark')

            window.location.href = '../loginPage/index.html';
        });
    }

    // Load data
    favoriteSummaries = getFavorites();
    const savedUser = getCurrentUser();
    if (savedUser) currentUser = savedUser;

    renderUserInfo();
    renderFavorites();

    // Optionally fetch latest user profile (does not block UI)
    fetchUserProfile();

    // Back button
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = '../welcomPage/index.html';
        });
    }

    // Edit Name
    const toggleEditNameBtn = document.getElementById('toggleEditNameBtn');
    const editNameForm = document.getElementById('editNameForm');

    const cancelEditNameBtn = document.getElementById('cancelEditNameBtn');
    const firstNameEl = document.getElementById('firstName');
    const lastNameEl = document.getElementById('lastName');
    const editNameErrorEl = document.getElementById('editNameError');
    const editNameSuccessEl = document.getElementById('editNameSuccess');

    const openEditName = () => {
        if (!editNameForm) return;
        editNameForm.classList.remove('hidden');
        editNameForm.classList.add('show');
        editNameForm.setAttribute('aria-hidden', 'false');

        // Prefill from local storage/userName
        const saved = localStorage.getItem('currentUser');
        let payload = saved ? JSON.parse(saved) : null;
        const displayName = payload?.name || '';
        const parts = typeof displayName === 'string' ? displayName.split(' ') : [];
        if (payload?.name && (!firstNameEl?.value && !lastNameEl?.value)) {
            if (parts.length >= 2) {
                if (firstNameEl) firstNameEl.value = parts[0];
                if (lastNameEl) lastNameEl.value = parts.slice(1).join(' ');
            }
        }

        // clear old messages
        if (editNameErrorEl) editNameErrorEl.textContent = '';
        if (editNameSuccessEl) editNameSuccessEl.textContent = '';

        if (firstNameEl) setTimeout(() => firstNameEl.focus(), 0);
    };

    const closeEditName = () => {
        if (!editNameForm) return;
        editNameForm.classList.add('hidden');
        editNameForm.classList.remove('show');
        editNameForm.setAttribute('aria-hidden', 'true');

        if (editNameErrorEl) editNameErrorEl.textContent = '';
        if (editNameSuccessEl) editNameSuccessEl.textContent = '';
        if (firstNameEl) firstNameEl.value = '';
        if (lastNameEl) lastNameEl.value = '';
    };

    if (toggleEditNameBtn && editNameForm) {
        toggleEditNameBtn.addEventListener('click', () => {
            // If another form is open, keep it independent; just toggle this one.
            if (editNameForm.classList.contains('hidden')) openEditName();
            else closeEditName();
        });
    }

    if (cancelEditNameBtn) {
        cancelEditNameBtn.addEventListener('click', () => closeEditName());
    }

    if (editNameForm) {
        editNameForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!token) {
                showProfileLoginRequiredMessage();
                return;
            }

            const firstName = firstNameEl?.value?.trim() || '';
            const lastName = lastNameEl?.value?.trim() || '';

            if (!firstName || !lastName) {
                if (editNameErrorEl) editNameErrorEl.textContent = 'Please enter both first name and last name.';
                if (editNameSuccessEl) editNameSuccessEl.textContent = '';
                return;
            }

            if (editNameErrorEl) editNameErrorEl.textContent = '';
            if (editNameSuccessEl) editNameSuccessEl.textContent = '';

            try {
                const res = await fetch('http://localhost:3000/api/users/updateName', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ firstName, lastName })
                });

                const data = await res.json().catch(() => ({}));

                if (!res.ok) {
                    if (editNameErrorEl) editNameErrorEl.textContent = data?.message || 'Failed to update name.';
                    return;
                }

                const updatedFirst = data?.data?.firstName;
                const updatedLast = data?.data?.lastName;
                if (editNameSuccessEl) editNameSuccessEl.textContent = 'Name updated successfully.';

                // Immediately reflect changes on UI
                const fullName = `${updatedFirst || firstName} ${updatedLast || lastName}`.trim();
                const userNameEl = document.getElementById('userName');
                if (userNameEl) userNameEl.textContent = fullName;

                // Immediately reflect changes in localStorage used by UserPage
                const savedUser = getCurrentUser();
                const nextUser = {
                    ...(savedUser || {}),
                    name: fullName,
                    email: savedUser?.email,
                };
                localStorage.setItem('currentUser', JSON.stringify(nextUser));

                closeEditName();
            } catch (err) {
                console.error('Error updating user name:', err);
                if (editNameErrorEl) editNameErrorEl.textContent = 'An error occurred while updating name. Please try again.';
            }
        });
    }

    // Settings - Change Password
    const toggleSettingsBtn = document.getElementById('toggleSettingsBtn');
    const changePasswordForm = document.getElementById('changePasswordForm');


    if (toggleSettingsBtn && changePasswordForm) {
        toggleSettingsBtn.addEventListener('click', () => {
            changePasswordForm.classList.toggle('hidden');
        });
    }

    // Verify as Admin 
    const verifyAdminBtn = document.getElementById('verifyAdminBtn');
    const verifyAdminForm = document.getElementById('verifyAdminForm');


    const adminCodeEl = document.getElementById('adminCode');
    const adminCodeErrorEl = document.getElementById('adminCodeError');
    const cancelAdminVerifyBtn = document.getElementById('cancelAdminVerifyBtn');
    const adminVerifySuccessEl = document.getElementById('adminVerifySuccess');
    const submitBtn = verifyAdminForm.querySelector('button[type="submit"]');


    const setAdminMessage = (message, type) => {
        if (adminCodeErrorEl) adminCodeErrorEl.textContent = '';
        if (adminVerifySuccessEl) adminVerifySuccessEl.textContent = '';

        if (!message) return;
        if (type === 'error') {
            if (adminCodeErrorEl) adminCodeErrorEl.textContent = message;
        } else {
            if (adminVerifySuccessEl) adminVerifySuccessEl.textContent = message;
        }
    };

    const isAdminVerifiedUI = () => localStorage.getItem('isAdminVerifiedUI') === 'true';

    if (adminVerifySuccessEl && isAdminVerifiedUI()) {
        adminVerifySuccessEl.textContent = 'Admin verified ';
        if (verifyAdminForm) verifyAdminForm.classList.add('hidden');
    }

    if (verifyAdminBtn && verifyAdminForm) {
        verifyAdminBtn.addEventListener('click', () => {
            setAdminMessage('', '');
            verifyAdminForm.classList.toggle('hidden');
            if (!verifyAdminForm.classList.contains('hidden')) {
                adminCodeEl?.focus();
            }
        });
    }

    if (cancelAdminVerifyBtn && verifyAdminForm) {
        cancelAdminVerifyBtn.addEventListener('click', () => {
            verifyAdminForm.classList.add('hidden');
            if (adminCodeEl) adminCodeEl.value = '';
            setAdminMessage('', '');
        });
    }

    // Handle admin code verification form submission
    if (verifyAdminForm) {
    verifyAdminForm.addEventListener('submit', async (e) => {
        e.preventDefault()

        const code = (adminCodeEl?.value || '').trim()
        if (!code) {
            setAdminMessage('Please enter the admin code.', 'error')
            return
        }

        // ✅ نكلم الـ backend فعلياً
        try {
            const res = await fetch('http://localhost:3000/api/users/upgradeToAdmin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ admin_code: code })
            })

            const data = await res.json()

            if (res.ok) {
                setAdminMessage(data.message, 'success')
                if (verifyAdminForm) verifyAdminForm.classList.add('hidden')
                if (adminCodeEl) adminCodeEl.value = ''

                // ✅ عرض رسالة نجاح بشكل بارز لمدة ثانيتين ثم تسجيل خروج وإعادة توجيه
                const successMessage = 'Your account has been successfully verified as an administrator. Please log in again to continue.'
                const mainContainer = document.querySelector('.container') || document.body

                mainContainer.innerHTML = `
                    <div class="auth-required-container" style="text-align: center; margin: 100px auto; max-width: 600px;">
                        <span class="lock-icon" style="font-size: 3rem; display: block; margin-bottom: 15px; animation: none;">🛡️</span>
                        <p class="auth-message" style="font-size: 1.2rem; font-weight: 700;">
                            ${successMessage}
                        </p>
                    </div>
                `

                setTimeout(() => {
                    localStorage.removeItem('authToken')
                    localStorage.removeItem('currentUser')
                    localStorage.removeItem('favoriteSummaries')
                    window.location.href = '../loginPage/index.html'
                }, 5000)

            } else if (res.status === 401) {
                showProfileLoginRequiredMessage()
            } else if(res.status === 429){
                setAdminMessage(data.message || 'Too many attempts. Please try again after an hour', 'error')
                if(adminCodeEl) adminCodeEl.disabled = true;
                if(submitBtn) submitBtn.disabled = true;
            }else {
                setAdminMessage(data.message || 'Invalid admin code.', 'error')
            }
        } catch (err) {
            console.error('Error verifying admin code:', err)
            setAdminMessage('An error occurred. Please try again later.', 'error')
        }
    })
}

    const currentPwEl = document.getElementById('currentPw');

    const newPwEl = document.getElementById('newPw');
    const confirmPwEl = document.getElementById('confirmPw');

    const currentPwErrorEl = document.getElementById('currentPwError');
    const newPwErrorEl = document.getElementById('newPwError');
    const confirmPwErrorEl = document.getElementById('confirmPwError');

    const clearPasswordErrors = () => {
        if (currentPwErrorEl) currentPwErrorEl.textContent = '';
        if (newPwErrorEl) newPwErrorEl.textContent = '';
        if (confirmPwErrorEl) confirmPwErrorEl.textContent = '';
    };

    const setFieldError = (el, message) => {
        if (!el) return;
        el.textContent = message || '';
    };

    if (changePasswordForm) {
        clearPasswordErrors();

        changePasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const currentPw = currentPwEl?.value || '';
            const newPw = newPwEl?.value || '';
            const confirmPw = confirmPwEl?.value || '';

            clearPasswordErrors();

            if (newPw !== confirmPw) {
                setFieldError(confirmPwErrorEl, 'New passwords do not match!');
                return;
            }
            if (newPw.length < 6) {
                setFieldError(newPwErrorEl, 'New password must be at least 6 characters!');
                return;
            }

            if (!token) {
                showProfileLoginRequiredMessage();
                return;
            }

            try {
                const res = await fetch('http://localhost:3000/api/users/changePassword', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ oldPassword: currentPw, newPassword: newPw }),
                });

                const data = await res.json().catch(() => ({}));

                if (res.ok) {
                    changePasswordForm.classList.add('hidden');
                    clearPasswordErrors();
                    if (currentPwEl) currentPwEl.value = '';
                    if (newPwEl) newPwEl.value = '';
                    if (confirmPwEl) confirmPwEl.value = '';
                } else if (res.status === 401) {
                    showProfileLoginRequiredMessage();
                } else {
                    const message = data?.message || data?.error || 'current password is incorrect';
                    setFieldError(currentPwErrorEl, message);
                }
            } catch (err) {
                console.error('Error changing password:', err);
                setFieldError(currentPwErrorEl, 'An error occurred while changing password. Please try again later.');
            }
        });
    }

    const cancelPwBtn = document.getElementById('cancelPwBtn');
    if (cancelPwBtn && changePasswordForm) {
        cancelPwBtn.addEventListener('click', () => {
            changePasswordForm.classList.add('hidden');

            if (currentPwEl) currentPwEl.value = '';
            if (newPwEl) newPwEl.value = '';
            if (confirmPwEl) confirmPwEl.value = '';

            clearPasswordErrors();
        });
    }
    //generate admin code
    // =========================================================
    // =========================================================
    const generate_admin_code_btn = document.getElementById('generateAdminCodeBtn');
    const generate_admin_code_form = document.getElementById('generateAdminCodeForm');
    const new_admin_code_input = document.getElementById('newAdminCodeInput');
    const cancel_generate_admin_code_btn = document.getElementById('cancelGenerateAdminCodeBtn');
    const new_admin_code_error = document.getElementById('newAdminCodeError');
    const generate_admin_code_success = document.getElementById('generateAdminCodeSuccess');

    const set_generate_admin_message = (message, type) => {
        if (new_admin_code_error) new_admin_code_error.textContent = '';
        if (generate_admin_code_success) generate_admin_code_success.textContent = '';

        if (!message) return;
        if (type === 'error') {
            if (new_admin_code_error) new_admin_code_error.textContent = message;
        } else {
            if (generate_admin_code_success) generate_admin_code_success.textContent = message;
        }
    };

    if (generate_admin_code_btn && generate_admin_code_form) {
        generate_admin_code_btn.addEventListener('click', () => {
            set_generate_admin_message('', '');
            generate_admin_code_form.classList.toggle('hidden');
            if (!generate_admin_code_form.classList.contains('hidden')) {
                new_admin_code_input?.focus();
            }
        });
    }

    // Cancel
    if (cancel_generate_admin_code_btn && generate_admin_code_form) {
        cancel_generate_admin_code_btn.addEventListener('click', () => {
            generate_admin_code_form.classList.add('hidden');
            if (new_admin_code_input) new_admin_code_input.value = '';
            set_generate_admin_message('', '');
        });
    }

    if (generate_admin_code_form) {
        generate_admin_code_form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const code_value = (new_admin_code_input?.value || '').trim();
            if (!code_value) {
                set_generate_admin_message('Please enter an admin code to save.', 'error');
                return;
            }

            try {
                const res = await fetch('http://localhost:3000/api/users/generateAdminCode', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ codeValue: code_value })
                });

                const data = await res.json();

                if (res.ok) {
                    set_generate_admin_message('Admin code has been generated and saved successfully!', 'success');
                    if (new_admin_code_input) new_admin_code_input.value = '';
                    
                    // إخفاء الفورم تلقائياً بعد ثانيتين من النجاح
                    setTimeout(() => {
                        generate_admin_code_form.classList.add('hidden');
                        set_generate_admin_message('', '');
                    }, 2000);

                } else if (res.status === 401) {
                    showProfileLoginRequiredMessage(); 
                } else {
                    set_generate_admin_message(data.message || 'Failed to generate admin code.', 'error');
                }
            } catch (err) {
                console.error('Error generating admin code:', err);
                set_generate_admin_message('An error occurred. Please try again later.', 'error');
            }
        });
    }
});


const viewAllUsersBtn = document.getElementById("viewAllUsersBtn");

if (viewAllUsersBtn) {
    viewAllUsersBtn.addEventListener("click", () => {
        window.location.href = "../allUsersPage/index.html";
    });
}


