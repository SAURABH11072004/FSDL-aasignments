function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function toggleDropdown() {
    event.preventDefault();
    
    let dropdown = document.getElementById("dropdownMenu");

    if (dropdown.style.display === "block") {
        dropdown.style.display = "none";
    } else {
        dropdown.style.display = "block";
    }
}