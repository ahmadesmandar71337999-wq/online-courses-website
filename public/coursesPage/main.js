
const getApiBaseUrl = () => {
    // Keep compatibility with existing code: backend runs on localhost:3000
    // but allow override if deployed elsewhere.
    if (window.__API_BASE_URL__) return window.__API_BASE_URL__;
    return 'http://localhost:3000';
};

const apiBaseUrl = getApiBaseUrl();
const coursesGrid = document.getElementById('coursesGrid');

const authToken = localStorage.getItem('authToken');

const escapeHtml = (unsafe) => {
    if (unsafe === null || unsafe === undefined) return '';
    return String(unsafe)
        .replace(/&/g, '&amp;')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"')
        .replace(/'/g, '&#039;');
};

const renderCourses = ({ courses, canSeeLink, isAdmin }) => {
    if (!coursesGrid) return;

    if (!courses || courses.length === 0) {
        coursesGrid.innerHTML = '<p class="courses-empty">No courses found.</p>';
        return;
    }

    coursesGrid.innerHTML = courses
        .map((course) => {
            const title = escapeHtml(course.title);
            const description = escapeHtml(course.description);
            const link = escapeHtml(course.courseLink);

            const linkBlock = canSeeLink && link
                ? `<a class="course-link" href="${link}" target="_blank" rel="noopener noreferrer">Open Course</a>`
                : `<span class="course-link course-link-hidden">Link hidden</span>`;

            const buttonsBlock = isAdmin
                ? `
                    <div class="course-admin-actions">
                        <button class="admin-btn edit-btn" data-id="${escapeHtml(course._id)}">Edit</button>
                        <button class="admin-btn delete-btn" data-id="${escapeHtml(course._id)}">Delete</button>
                    </div>
                `
                : '';

            return `
                <article class="course-card" data-id="${escapeHtml(course._id)}">
                    <h2 class="course-title">${title}</h2>
                    <p class="course-description">${description}</p>
                    <div class="course-link-wrapper">
                        ${linkBlock}
                    </div>
                    ${buttonsBlock}
                </article>
            `;
        })
        .join('');

    if (isAdmin) {
        coursesGrid.querySelectorAll('.edit-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                handleEditCourse(id);
            });
        });

        coursesGrid.querySelectorAll('.delete-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                handleDeleteCourse(id);
            });
        });
    }
};

const fetchJson = async (url, options = {}) => {
    const res = await fetch(url, options);
    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Request failed (${res.status}): ${text || res.statusText}`);
    }
    return res.json();
};

const loadCoursesForGuest = async () => {
    const url = `${apiBaseUrl}/api/courses`;
    const json = await fetchJson(url);

    renderCourses({
        courses: json.data?.courses || [],
        canSeeLink: false,
        isAdmin: false,
    });
};

const loadCoursesForLoggedInUser = async (isAdmin) => {
    const url = `${apiBaseUrl}/api/courses/admin`;
    const json = await fetchJson(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${authToken}`,
        },
    });

    renderCourses({
        courses: json.data?.courses || [],
        canSeeLink: true,
        isAdmin: !!isAdmin,
    });
};

const handleDeleteCourse = async (id) => {
    if (!id) return;

    // confirm using custom HTML modal (no browser confirm/alert)
    openDeleteModal(id);
};

// ===== Delete modal (Admin) =====
const deleteModalEl = document.getElementById('deleteCourseModal');
const deleteCourseForm = document.getElementById('deleteCourseForm');
const deleteCourseIdEl = document.getElementById('deleteCourseId');

const openDeleteModal = (id) => {
    if (!deleteModalEl || !deleteCourseForm) return;
    if (!id) return;

    deleteCourseIdEl.value = id;
    deleteModalEl.classList.add('show');
    deleteModalEl.setAttribute('aria-hidden', 'false');
};

const closeDeleteModal = () => {
    if (!deleteModalEl) return;
    deleteModalEl.classList.remove('show');
    deleteModalEl.setAttribute('aria-hidden', 'true');
};

const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    const id = deleteCourseIdEl.value;
    if (!id) return;

    try {
        await fetchJson(`${apiBaseUrl}/api/courses/deleteCourse/${encodeURIComponent(id)}`,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${authToken}`,
                }
            }
        );
        closeDeleteModal();
        // reload as admin to show updated list
        await loadCoursesForLoggedInUser(true);
    } catch (err) {
        console.error(err);
        alert('Failed to delete course.');
    }
};

const setupDeleteModalHandlers = () => {
    if (!deleteModalEl || !deleteCourseForm) return;

    const overlayEl = deleteModalEl.querySelector('.modal-overlay');
    if (overlayEl) {
        overlayEl.addEventListener('click', closeDeleteModal);
    }

    deleteModalEl.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.getAttribute && target.getAttribute('data-close') === 'true') {
            closeDeleteModal();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && deleteModalEl.classList.contains('show')) {
            closeDeleteModal();
        }
    });

    deleteCourseForm.addEventListener('submit', handleDeleteSubmit);
};

setupDeleteModalHandlers();

const editModalEl = document.getElementById('editCourseModal');
const editCourseForm = document.getElementById('editCourseForm');
const editCourseIdEl = document.getElementById('editCourseId');
const editCourseTitleEl = document.getElementById('editCourseTitle');
const editCourseDescriptionEl = document.getElementById('editCourseDescription');
const editCourseLinkEl = document.getElementById('editCourseLink');

let currentEditingCourse = null;

const openEditModal = ({ id, title, description, courseLink }) => {
    if (!editModalEl || !editCourseForm) return;

    currentEditingCourse = {
        id,
        // keep originals so we can restore when optional inputs are left empty
        original: {
            title: title ?? '',
            description: description ?? '',
            courseLink: courseLink ?? '',
        }
    };

    editCourseIdEl.value = id;
    editCourseTitleEl.value = title ?? '';
    editCourseDescriptionEl.value = description ?? '';
    editCourseLinkEl.value = courseLink ?? '';

    editModalEl.classList.add('show');
    editModalEl.setAttribute('aria-hidden', 'false');

    // focus first input
    setTimeout(() => editCourseTitleEl.focus(), 0);
};

const closeEditModal = () => {
    if (!editModalEl) return;
    editModalEl.classList.remove('show');
    editModalEl.setAttribute('aria-hidden', 'true');
    currentEditingCourse = null;
};

// When optional inputs are left empty, keep existing values.
const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!currentEditingCourse) return;

    const id = editCourseIdEl.value;
    const title = (editCourseTitleEl.value || '').trim();
    const descriptionRaw = (editCourseDescriptionEl.value || '').trim();
    const courseLinkRaw = (editCourseLinkEl.value || '').trim();

    if (!title) {
        alert('Title is required.');
        editCourseTitleEl.focus();
        return;
    }

    const payload = {
        title,
    };

    if (!descriptionRaw || !courseLinkRaw) {
        alert('Description and Link are required.');
        if (!descriptionRaw) editCourseDescriptionEl.focus();
        else editCourseLinkEl.focus();
        return;
    }

    payload.description = descriptionRaw;
    payload.courseLink = courseLinkRaw;



    try {
        await fetchJson(`${apiBaseUrl}/api/courses/editCourse/${encodeURIComponent(id)}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${authToken}`,
                },
                body: JSON.stringify(payload),
            }
        );
        closeEditModal();
        await loadCoursesForLoggedInUser(true);
    } catch (err) {
        console.error(err);
        alert('Failed to edit course.');
    }
};

const handleEditCourse = async (id) => {
    if (!id) return;

    const card = coursesGrid?.querySelector(`.course-card[data-id="${CSS.escape(id)}"]`);
    if (card) {
        const titleEl = card.querySelector('.course-title');
        const descriptionEl = card.querySelector('.course-description');
        const linkEl = card.querySelector('.course-link');

        const title = titleEl?.textContent ?? '';
        const description = descriptionEl?.textContent ?? '';
        const courseLink = linkEl?.getAttribute?.('href') ?? '';

        openEditModal({ id, title, description, courseLink });
        return;
    }

    openEditModal({ id, title: '', description: '', courseLink: '' });
};

const setupEditModalHandlers = () => {
    if (!editModalEl || !editCourseForm) return;

    // Close on overlay click / elements with data-close
    const overlayEl = editModalEl.querySelector('.modal-overlay');
    if (overlayEl) {
        overlayEl.addEventListener('click', closeEditModal);
    }

    editModalEl.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.getAttribute && target.getAttribute('data-close') === 'true') {
            closeEditModal();
        }
    });

    // Close on ESC
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && editModalEl.classList.contains('show')) {
            closeEditModal();
        }
    });

    // Submit
    editCourseForm.addEventListener('submit', handleEditSubmit);
};

setupEditModalHandlers();

const init = async () => {
    if (!coursesGrid) return;

    if (authToken) {
        try {
            // 1. جلب بيانات البروفايل للمستخدم الحالي باستخدام الـ token
            // تأكد من مطابقة هذا المسار (URL) للمسار الذي يوجه إلى getProfileInfo في الـ routes لديك
            const profileUrl = `${apiBaseUrl}/api/users/profile`; 
            const json = await fetchJson(profileUrl, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            });

            // 2. استخراج الـ role من الاستجابة القادمة من الـ Controller
            // الـ Controller يرجع البيانات داخل كائن data يحتوي على role مباشرة
            const userRole = json.data?.role; 
            
            // 3. التحقق مما إذا كان المستخدم أدمن بالفعل
            const isAdmin = userRole === 'ADMIN'; // تأكد من مطابقة الكلمة لـ userRole.ADMIN في السيرفر

            // 4. تحميل الكورسات وتمرير حالة الأدمن الحقيقية (true أو false)
            await loadCoursesForLoggedInUser(isAdmin);
            return;

        } catch (err) {
            // في حال كان التوكن منتهي الصلاحية أو حدث خطأ بالطلب، يتم التعامل معه كـ Guest
            console.warn('Logged-in user verification failed, showing guest courses:', err?.message || err);
        }
    }

    // إذا لم يكن هناك توكن من الأساس، يتم تحميل كورسات الزوار
    await loadCoursesForGuest();
};
window.addEventListener('DOMContentLoaded', init);


