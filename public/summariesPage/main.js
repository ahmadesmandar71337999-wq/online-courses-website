//sumariesPage main js file
let summaries_list = [];

let favoriteSummaries = []; //favourite summaries for current user

const token = localStorage.getItem('authToken');

//check token function
// const checkAuth = () => {
//     if (!token) {
//         alert('you are not authorized, please login first');
//         window.location.href = '../loginPage/index.html'
//     }
// }

const showLoginRequiredMessage = () => {
    const container = document.getElementById('summaries_list');
    if (!container) return;

    container.innerHTML =` 
        <div class="auth-required-container">
            <span class="lock-icon">🔒</span>
            <p class="auth-message">Your session has expired.Please log in first to view and download the summaries.</p>
            <a href="../loginPage/index.html" class="auth-login-btn">Login</a>
        </div>`
};

const loadPageData = async () => {
    if (!token) {
        showLoginRequiredMessage();
        return;
    }
    try {
        const resSummaries = await fetch('http://localhost:3000/api/users/getAllSummaries');
        const dataSummaries = await resSummaries.json();

        if (resSummaries.ok) {
            summaries_list = dataSummaries.data
        } else {
            console.error('Failed to fetch(load) summaries:');
        }

        const resProfile = await fetch('http://localhost:3000/api/users/profile', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });// fetch user profile
        const dataProfile = await resProfile.json();
        if (!resProfile.ok || resProfile.status === 401) {
            localStorage.removeItem('authToken');
            showLoginRequiredMessage();
            return;
        }
        if (resProfile.ok) {
            const favObjects = dataProfile.data.favouriteSummary || [];
            favoriteSummaries = favObjects.map(summary => summary.name);
            render_summaries();
        }
    } catch (err) {
        console.error('Error loading page data:', err);
        showLoginRequiredMessage();
    }
}

const getFavorites = () => {
    const saved = localStorage.getItem('favoriteSummaries');
    return saved ? JSON.parse(saved) : [];
};

const saveFavorites = (favorites) => {
    localStorage.setItem('favoriteSummaries', JSON.stringify(favorites));
};

// toggle function when the user click on the star
const toggleFavoriteBackend =async (name) => {
    const isFav = favoriteSummaries.includes(name);
    const url = isFav ? 'http://localhost:3000/api/users/removeFromFavouriteSummary' : 'http://localhost:3000/api/users/addToFavouriteSummary';

    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ summaryName: name })
        })//fetch to add/remove from favourite
        const data = await res.json();
        if (res.ok) {
            favoriteSummaries = data.data.map(summary => summary.name);
            render_summaries();
        } else {
            alert(data.message || 'Failed to update favorites');
        }
    }catch (err) {
        console.error('Error toggling favorite:', err);
    }
};

const isFavorite = (name) => {
    return favoriteSummaries.includes(name);
};

const render_summaries = () => {
    const container = document.getElementById('summaries_list');
    if (!container) return;

    if (summaries_list.length === 0) {
        container.innerHTML = '<p style="text-align: center; font-size: 1.2em; color: #555;">No summaries available.</p>';
        return;
    }

    container.innerHTML = summaries_list.map(item => 
        `<div class="summary_card">
            <span class="card_icon">📚</span>
            <button class="favorite-btn" data-name="${item.name}" aria-label="Toggle ${item.name} favorite">
                <i class="fa-${isFavorite(item.name) ? 'solid' : 'regular'} fa-star"></i>
            </button>
            <h3>${item.name}</h3>
            <a href="${item.path}" target="_blank" class="view_btn">View PDF</a>
        </div>`
    ).join('');
};


document.addEventListener('DOMContentLoaded', () => {
    loadPageData();
    
    // Event delegation for favorite buttons
    document.getElementById('summaries_list').addEventListener('click', (e) => {
        if (e.target.classList.contains('fa-star') || e.target.classList.contains('favorite-btn')) {
            e.stopPropagation();
            const btn = e.target.closest('.favorite-btn');
            const name = btn.dataset.name;
            toggleFavoriteBackend(name);
            render_summaries(); // Re-render to update visuals
        }
    });

});





































































// const summaries_list = [
//     { name: "c#", path: "summaries_files/c#.pdf" },
//     { name: "java", path: "summaries_files/java.pdf" },
//     { name: "python", path: "summaries_files/python.pdf" },
//     { name: "javascript", path: "summaries_files/javascript.pdf" },
//     { name: "html", path: "summaries_files/html.pdf" },
//     { name: "css", path: "summaries_files/css.pdf" },
//     { name: "sql", path: "summaries_files/sql.pdf" },
//     { name: "ruby", path: "summaries_files/ruby.pdf" },
//     { name: "reactjs", path: "summaries_files/reactjs.pdf" },
//     { name: "php", path: "summaries_files/php.pdf" },
//     { name: "nodejs", path: "summaries_files/nodejs.pdf" },
//     { name: "nextjs", path: "summaries_files/nextjs.pdf" },
//     { name: "flutter", path: "summaries_files/flutter.pdf" }
// ];

// let favoriteSummaries = [];

// const getFavorites = () => {
//     const saved = localStorage.getItem('favoriteSummaries');
//     return saved ? JSON.parse(saved) : [];
// };

// const saveFavorites = (favorites) => {
//     localStorage.setItem('favoriteSummaries', JSON.stringify(favorites));
// };

// const isFavorite = (name) => {
//     return favoriteSummaries.includes(name);
// };

// const toggleFavorite = (name) => {
//     if (isFavorite(name)) {
//         favoriteSummaries = favoriteSummaries.filter(fav => fav !== name);
//     } else {
//         favoriteSummaries.push(name);
//     }
//     saveFavorites(favoriteSummaries);
// };

// const render_summaries = () => {
//     const container = document.getElementById('summaries_list');
//     if (!container) return;

//     container.innerHTML = summaries_list.map(item => 
//         `<div class="summary_card">
//             <span class="card_icon">📚</span>
//             <button class="favorite-btn" data-name="${item.name}" aria-label="Toggle ${item.name} favorite">
//                 <i class="fa-${isFavorite(item.name) ? 'solid' : 'regular'} fa-star"></i>
//             </button>
//             <h3>${item.name}</h3>
//             <a href="${item.path}" target="_blank" class="view_btn">View PDF</a>
//         </div>`
//     ).join('');
// };


// document.addEventListener('DOMContentLoaded', () => {
//     favoriteSummaries = getFavorites();
//     render_summaries();
    
//     // Event delegation for favorite buttons
//     document.getElementById('summaries_list').addEventListener('click', (e) => {
//         if (e.target.classList.contains('fa-star')) {
//             e.stopPropagation();
//             const btn = e.target.closest('.favorite-btn');
//             const name = btn.dataset.name;
//             toggleFavorite(name);
//             render_summaries(); // Re-render to update visuals
//         }
//     });

// });

