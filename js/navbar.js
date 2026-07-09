/**
 * navbar.js
 * Dynamically generates the navbar from config.js data.
 * Automatically highlights the current page in the navigation.
 */

const NavbarUI = {
    init() {
        const navbarContainer = document.getElementById('dynamic-navbar');
        if (!navbarContainer) return;

        const config = SITE_CONFIG;
        const currentPage = this.getCurrentPage();

        // Generate navbar HTML
        const navbarHTML = `
            <div class="container">
                <!-- Logo & Brand -->
                <a class="navbar-brand d-flex align-items-center" href="/index.html">
                    <img id="site-logo" src="${config.logo}" alt="${config.businessName} Logo" height="40" class="me-2" onerror="this.style.display='none'">
                    <span class="fw-bold fs-4 business-name">${config.businessName}</span>
                </a>

                <!-- Mobile Toggle Button -->
                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
                    <i class="bi bi-list fs-2"></i>
                </button>

                <!-- Nav Links & Icons -->
                <div class="collapse navbar-collapse" id="mainNav">
                    <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'home' ? 'active' : ''}" href="/index.html">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'products' ? 'active' : ''}" href="/pages/products.html">Shop</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'categories' ? 'active' : ''}" href="/pages/categories.html">Categories</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'about' ? 'active' : ''}" href="/pages/about.html">About</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'contact' ? 'active' : ''}" href="/pages/contact.html">Contact</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link ${currentPage === 'track' ? 'active' : ''}" href="/pages/track-order.html">Track Order</a>
                        </li>
                    </ul>

                    <!-- Right Side Icons -->
                    <div class="d-flex align-items-center gap-3">
                        <!-- Dark Mode Toggle -->
                        <button class="btn btn-link text-decoration-none p-0" onclick="App.toggleTheme()" title="Toggle Theme">
                            <i class="bi bi-moon-stars-fill fs-5" id="theme-icon"></i>
                        </button>

                        <!-- Wishlist -->
                        <a href="/pages/wishlist.html" class="position-relative text-decoration-none" title="Wishlist">
                            <i class="bi bi-heart fs-5" style="color: var(--text-primary);"></i>
                            <span id="wishlist-count" class="badge bg-danger wishlist-badge" style="display: none;">0</span>
                        </a>

                        <!-- Cart -->
                        <a href="/pages/cart.html" class="position-relative text-decoration-none" title="Cart">
                            <i class="bi bi-bag fs-5" style="color: var(--text-primary);"></i>
                            <span id="cart-count" class="badge bg-primary cart-badge" style="display: none;">0</span>
                        </a>
                    </div>
                </div>
            </div>
        `;

        navbarContainer.innerHTML = navbarHTML;

        // Update theme icon based on current theme
        this.updateThemeIcon();
    },

    /**
     * Detects which page the user is currently on
     * Returns a string identifier for active state highlighting
     */
    getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop().toLowerCase();

        if (filename === 'index.html' || filename === '') return 'home';
        if (filename.includes('products.html')) return 'products';
        if (filename.includes('product-details.html')) return 'products';
        if (filename.includes('categories.html')) return 'categories';
        if (filename.includes('about.html')) return 'about';
        if (filename.includes('contact.html')) return 'contact';
        if (filename.includes('track-order.html')) return 'track';
        
        return '';
    },

    /**
     * Updates the theme icon (moon/sun) based on current theme
     */
    updateThemeIcon() {
        const themeIcon = document.getElementById('theme-icon');
        if (themeIcon && App.currentTheme) {
            if (App.currentTheme === 'dark') {
                themeIcon.classList.remove('bi-moon-stars-fill');
                themeIcon.classList.add('bi-sun-fill');
            } else {
                themeIcon.classList.remove('bi-sun-fill');
                themeIcon.classList.add('bi-moon-stars-fill');
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => NavbarUI.init());