// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return; // Exit if no navbar found

    let lastScroll = 0;
    const scrollThreshold = 10; // Minimum scroll distance before hiding/showing navbar

    // Handle navbar hide/show on scroll
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Always show navbar at top of page
        if (currentScroll <= 0) {
            navbar.style.transform = 'translateY(0)';
            return;
        }
        
        // Calculate scroll distance
        const scrollDistance = Math.abs(currentScroll - lastScroll);
        
        // Only trigger if scrolled enough to avoid jitter
        if (scrollDistance > scrollThreshold) {
            if (currentScroll > lastScroll && currentScroll > 100) {
                // Scrolling down and not at top
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up or at top
                navbar.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        }
    });

    // Mobile menu toggle
    function toggleMenu() {
        const menu = document.getElementById('mobileMenu');
        if (menu) {
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        }
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobilemenu a').forEach(link => {
        link.addEventListener('click', function() {
            const menu = document.getElementById('mobileMenu');
            if (menu) {
                menu.style.display = 'none';
            }
        });
    });

    // Make sure mobile menu is hidden by default
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.style.display = 'none';
    }

    // Initialize lastScroll to current position
    lastScroll = window.pageYOffset;
});