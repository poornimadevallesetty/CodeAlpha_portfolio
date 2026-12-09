const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

// Mobile navigation menu
menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close menu after clicking a navigation link
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();