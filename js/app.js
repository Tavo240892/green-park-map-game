
// =========================================
// GREEN PARK MAP GAME
// Application navigation
// =========================================

"use strict";

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link");

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

const validPages = new Set(
    Array.from(sections, section => section.id)
);

// Close the mobile navigation menu.
function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

// Display the selected section.
function showPage(pageId) {

    const selectedPage = validPages.has(pageId)
        ? pageId
        : "home";

    sections.forEach(section => {
        section.hidden = section.id !== selectedPage;
    });

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${selectedPage}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    closeMenu();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}

// Read the current URL fragment.
function handleNavigation() {

    const pageId = window.location.hash.slice(1) || "home";

    showPage(pageId);
}

// Open or close the mobile navigation.
menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

// Handle navigation changes.
window.addEventListener("hashchange", handleNavigation);

// Initialize the application.
handleNavigation();
