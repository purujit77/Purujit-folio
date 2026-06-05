document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateIcon(true);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        updateIcon(false);
    }

    // Toggle theme on click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        updateIcon(newTheme === 'dark');
    });

    // Navbar Scroll Blend Effect
    const navbar = document.querySelector('.navbar');
    function checkScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Run initially in case of refresh

    // Helper to update the icon
    function updateIcon(isDark) {
        if (isDark) {
            themeIcon.classList.remove('ph-moon');
            themeIcon.classList.add('ph-sun');
        } else {
            themeIcon.classList.remove('ph-sun');
            themeIcon.classList.add('ph-moon');
        }
    }
    
    // Mobile Menu Toggle Logic
    const menuToggleBtn = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = menuToggleBtn ? menuToggleBtn.querySelector('i') : null;

    if (menuToggleBtn && navLinks) {
        // Create backdrop element dynamically
        const backdrop = document.createElement('div');
        backdrop.className = 'nav-backdrop';
        document.body.appendChild(backdrop);

        menuToggleBtn.addEventListener('click', () => {
            const isActive = navLinks.classList.toggle('active');
            menuToggleBtn.classList.toggle('active', isActive);
            backdrop.classList.toggle('active', isActive);
            document.body.classList.toggle('no-scroll', isActive);

            if (menuIcon) {
                if (isActive) {
                    menuIcon.classList.remove('ph-list');
                    menuIcon.classList.add('ph-x');
                } else {
                    menuIcon.classList.remove('ph-x');
                    menuIcon.classList.add('ph-list');
                }
            }
        });

        // Close menu function
        const closeMenu = () => {
            navLinks.classList.remove('active');
            menuToggleBtn.classList.remove('active');
            backdrop.classList.remove('active');
            document.body.classList.remove('no-scroll');
            if (menuIcon) {
                menuIcon.classList.remove('ph-x');
                menuIcon.classList.add('ph-list');
            }
        };

        // Close when clicking backdrop or a menu link
        backdrop.addEventListener('click', closeMenu);
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
