// ---
// Main script for Flair Laundry Services Website
// ---

// Wait for the DOM to be fully loaded before running scripts.
document.addEventListener('DOMContentLoaded', () => {

    // ---
    // 1. Hamburger Menu Toggle for Mobile
    // ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            // Toggle the 'active' class to show/hide the mobile menu.
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // ---
    // 2. Active Page Link Highlighter in Navigation
    // ---
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Get the current page's file name (e.g., "services.html").
    const currentPage = window.location.pathname.split("/").pop();

    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href').split("/").pop();

            // Handle the case for the homepage (services.html) when URL might be empty.
            // If current page is empty, it's the root, which we've set to services.html.
            if (currentPage === '' && linkPage === 'services.html') {
                 link.classList.add('active');
            }
            
            // For all other pages, directly compare file names.
            if (linkPage === currentPage) {
                link.classList.add('active');
            }
        });
    }

    // ---
    // 3. Close mobile menu when a link is clicked
    // ---
    if (navMenu && hamburger) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // If the mobile menu is open, close it upon navigation.
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });
    }

    // Note on FAQs: The FAQ section uses the native HTML <details> and <summary> tags.
    // This provides a JavaScript-free, accessible accordion effect out of the box.
    // Custom animations can be added here if desired, but are not necessary for functionality.

});