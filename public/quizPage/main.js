function checkUserAuth() {
    const token = localStorage.getItem("authToken");
    const quizzesGrid = document.getElementById("quizzes-grid");

    if (!quizzesGrid) {
        console.error("Quizzes grid element not found.");
        return;
    }

    const existingMessage = document.getElementById("auth-message");
    if (existingMessage) {
        existingMessage.remove();
    }

    if (token) {
        
        quizzesGrid.style.display = "";
    } else {
        quizzesGrid.style.display = "none";

        const authMessage = document.createElement("div");
        authMessage.id = "auth-message";
        authMessage.className = "auth-message";
        authMessage.innerHTML = `
            <div class="auth-card">
                <i class="fas fa-lock auth-icon"></i>
                <h2>🔒Authentication Required</h2>
                <p>You must be logged in to view available quizzes .</p>
                <a href="../loginPage/index.html" class="action-btn">Log In Now</a>
            </div>
        `;

        quizzesGrid.insertAdjacentElement("afterend", authMessage);
    }
}

document.addEventListener("DOMContentLoaded", checkUserAuth);