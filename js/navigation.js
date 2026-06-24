// navigation.js
function toggleMobileNav() {
    const panel = document.getElementById('mobileNavPanel');
    const hamburger = document.getElementById('navHamburger');
    
    if (panel.classList.contains('open')) {
        closeMobileNav();
    } else {
        panel.classList.add('open');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
    }
}

function closeMobileNav() {
    const panel = document.getElementById('mobileNavPanel');
    const hamburger = document.getElementById('navHamburger');
    
    if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

// Close panel when clicking outside
document.addEventListener('click', (e) => {
    const panel = document.getElementById('mobileNavPanel');
    const hamburger = document.getElementById('navHamburger');
    if (panel && panel.classList.contains('open') && !panel.contains(e.target) && !hamburger.contains(e.target)) {
        closeMobileNav();
    }
});

// Close panel on Esc key
document.addEventListener('keydown', (e) => {
    const panel = document.getElementById('mobileNavPanel');
    if (e.key === 'Escape' && panel && panel.classList.contains('open')) {
        closeMobileNav();
        document.getElementById('navHamburger').focus();
    }
});

// Keyboard support for hamburger
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('navHamburger');
    if(hamburger) {
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMobileNav();
            }
        });
    }
});
