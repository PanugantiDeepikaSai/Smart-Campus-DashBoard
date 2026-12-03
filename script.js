
const themeToggle = document.getElementById("themeToggle");

const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("campus-theme");

if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
}

// Update button
function updateButton() {

    if (root.dataset.theme === "dark") {

        themeToggle.textContent = "☀️ Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.setAttribute("aria-pressed", "true");

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.setAttribute("aria-pressed", "false");
    }
}

// Light and Dark Mode Toggle
themeToggle.addEventListener("click", function() {

    if (root.dataset.theme === "light") {
        root.dataset.theme = "dark";
    } else {
        root.dataset.theme = "light";
    }

    // Save selected theme
    localStorage.setItem(
        "campus-theme",
        root.dataset.theme
    );

    updateButton();
});

// Card Button Function
function showMessage(section) {
    alert("Welcome to " + section + "!");
}

// Initial button setup
updateButton();
