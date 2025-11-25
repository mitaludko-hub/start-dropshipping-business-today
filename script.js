// ============================================================================
// ECOMBOOST HUB - MAIN APPLICATION
// ============================================================================

const App = {
    // Configuration
    config: {
        headerSelector: '#ecomboost-hub-your-dropshipping-success-platform',
        mobileMenuToggleSelector: '#mobile-menu-toggle',
        mobileNavSelector: '#mobile-nav',
        themeToggleSelector: '#theme-toggle',
        scrollThreshold: 10,
        darkThemeClass: 'dark-theme',
        scrolledClass: 'scrolled',
    },

    // State
    state: {
        mobileMenuOpen: false,
        isDarkTheme: false,
    },

    // Initialize the application
    init() {
        this.setupTheme();
        this.setupHeader();
        this.setupMobileMenu();
        this.setupScrollListener();
        this.setupSmoothScroll();
        this.setupTestimonialsSection();
    },

    // ========================================================================
    // THEME MANAGEMENT
    // ========================================================================

    setupTheme() {
        // Check for saved theme preference or system preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme) {
            this.state.isDarkTheme = savedTheme === 'dark';
        } else if (prefersDark) {
            this.state.isDarkTheme = true;
        }

        this.applyTheme();

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.state.isDarkTheme = e.matches;
                this.applyTheme();
            }
        });
    },

    applyTheme() {
        const themeToggle = document.querySelector(this.config.themeToggleSelector);

        if (this.state.isDarkTheme) {
            document.body.classList.add(this.config.darkThemeClass);
            if (themeToggle) {
                themeToggle.setAttribute('aria-pressed', 'true');
            }
        } else {
            document.body.classList.remove(this.config.darkThemeClass);
            if (themeToggle) {
                themeToggle.setAttribute('aria-pressed', 'false');
            }
        }

        localStorage.setItem('theme', this.state.isDarkTheme ? 'dark' : 'light');
    },

    // ========================================================================
    // HEADER MANAGEMENT
    // ========================================================================

    setupHeader() {
        const themeToggle = document.querySelector(this.config.themeToggleSelector);

        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    },

    toggleTheme() {
        this.state.isDarkTheme = !this.state.isDarkTheme;
        this.applyTheme();
    },

    // ========================================================================
    // MOBILE MENU MANAGEMENT
    // ========================================================================

    setupMobileMenu() {
        const toggle = document.querySelector(this.config.mobileMenuToggleSelector);
        const mobileNav = document.querySelector(this.config.mobileNavSelector);

        if (toggle) {
            toggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu when clicking on a link
        if (mobileNav) {
            const links = mobileNav.querySelectorAll('a');
            links.forEach((link) => {
                link.addEventListener('click', () => this.closeMobileMenu());
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (
                this.state.mobileMenuOpen &&
                !e.target.closest(this.config.mobileMenuToggleSelector) &&
                !e.target.closest(this.config.mobileNavSelector)
            ) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.state.mobileMenuOpen) {
                this.closeMobileMenu();
            }
        });
    },

    toggleMobileMenu() {
        if (this.state.mobileMenuOpen) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    },

    openMobileMenu() {
        const toggle = document.querySelector(this.config.mobileMenuToggleSelector);
        const mobileNav = document.querySelector(this.config.mobileNavSelector);

        if (toggle && mobileNav) {
            this.state.mobileMenuOpen = true;
            toggle.setAttribute('aria-expanded', 'true');
            mobileNav.removeAttribute('hidden');
        }
    },

    closeMobileMenu() {
        const toggle = document.querySelector(this.config.mobileMenuToggleSelector);
        const mobileNav = document.querySelector(this.config.mobileNavSelector);

        if (toggle && mobileNav) {
            this.state.mobileMenuOpen = false;
            toggle.setAttribute('aria-expanded', 'false');
            mobileNav.setAttribute('hidden', '');
        }
    },

    // ========================================================================
    // SCROLL LISTENER
    // ========================================================================

    setupScrollListener() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.updateHeaderOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    },

    updateHeaderOnScroll() {
        const header = document.querySelector(this.config.headerSelector);

        if (header) {
            if (window.scrollY > this.config.scrollThreshold) {
                header.classList.add(this.config.scrolledClass);
            } else {
                header.classList.remove(this.config.scrolledClass);
            }
        }
    },

    // ========================================================================
    // SMOOTH SCROLL
    // ========================================================================

    setupSmoothScroll() {
        // Smooth scroll is handled by CSS scroll-behavior: smooth
        // This function can be extended for additional smooth scroll logic if needed
    },

    // ========================================================================
    // HERO SECTION
    // ========================================================================

    setupHeroSection() {
        // Add any hero-specific interactions here
        // Currently, the hero section is static with CSS animations
    },

    // ========================================================================
    // STEPS SECTION
    // ========================================================================

    setupStepsSection() {
        // Add any steps-specific interactions here
        // Currently, the steps section uses CSS hover effects
    },

    // ========================================================================
    // BENEFITS SECTION
    // ========================================================================

    setupBenefitsSection() {
        // Add any benefits-specific interactions here
        // Currently, the benefits section uses CSS hover effects
    },

    // ========================================================================
    // TOOLS SECTION
    // ========================================================================

    setupToolsSection() {
        // Add any tools-specific interactions here
        // Currently, the tools section uses CSS hover effects
    },

    // ========================================================================
    // TESTIMONIALS SECTION
    // ========================================================================

    setupTestimonialsSection() {
        this.setupCarouselNavigation();
    },

    setupCarouselNavigation() {
        const dots = document.querySelectorAll('.carousel-dots .dot');
        const wrapper = document.querySelector('.testimonials-wrapper');

        if (!dots.length || !wrapper) return;

        dots.forEach((dot) => {
            dot.addEventListener('click', (e) => {
                const slideIndex = parseInt(e.target.getAttribute('data-slide'), 10);
                this.goToSlide(slideIndex, dots, wrapper);
            });
        });

        // Optional: Auto-rotate carousel every 8 seconds
        setInterval(() => {
            const activeIndex = Array.from(dots).findIndex((d) => d.classList.contains('active'));
            const nextIndex = (activeIndex + 1) % dots.length;
            this.goToSlide(nextIndex, dots, wrapper);
        }, 8000);
    },

    goToSlide(index, dots, wrapper) {
        // Update active dot
        dots.forEach((dot) => dot.classList.remove('active'));
        dots[index].classList.add('active');

        // Update visible cards based on screen size
        const cards = wrapper.querySelectorAll('.testimonial-card');
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth < 1024;

        cards.forEach((card, i) => {
            card.style.display = 'none';
        });

        if (isMobile) {
            // Mobile: show 1 card
            if (cards[index]) {
                cards[index].style.display = 'block';
            }
        } else if (isTablet) {
            // Tablet: show 2 cards
            if (cards[index]) cards[index].style.display = 'block';
            if (cards[index + 1]) cards[index + 1].style.display = 'block';
        } else {
            // Desktop: show all 4 cards
            cards.forEach((card) => {
                card.style.display = 'block';
            });
        }
    },

    // ========================================================================
    // CTA SECTION
    // ========================================================================

    setupCtaSection() {
        // Add any CTA-specific interactions here
        // Currently, the CTA section uses CSS animations and is static
    },

    // ========================================================================
    // FOOTER SECTION
    // ========================================================================

    setupFooterSection() {
        // Add any footer-specific interactions here
        // Currently, the footer is static with CSS styling
    },
};

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        App.init();
    });
} else {
    App.init();
}
