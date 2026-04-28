window.onload = function () {
    let savedTheme = localStorage.getItem("selectedTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.add("light-mode");
    }
};

function toggleTheme() {
    if (document.body.classList.contains("light-mode")) {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");

        localStorage.setItem("selectedTheme", "dark");
    } 
    else {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");

        localStorage.setItem("selectedTheme", "light");
    }
}