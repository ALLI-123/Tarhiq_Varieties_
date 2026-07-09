/**
 * dashboard.js
 * Handles the frontend-only User Dashboard.
 */

const DashboardUI = {
    init() {
        if (!document.getElementById('dashboard-container')) return;

        window.addEventListener('productsLoaded', () => this.renderDashboard());
        window.addEventListener('cartUpdated', () => this.updateCounts());
        window.addEventListener('wishlistUpdated', () => this.updateCounts());
    },

    updateCounts() {
        const cartEl = document.getElementById('dash-cart-count');
        const wishEl = document.getElementById('dash-wishlist-count');
        if(cartEl) cartEl.textContent = Storage.getCartCount();
        if(wishEl) wishEl.textContent = Storage.getWishlistCount();
    },

    renderDashboard() {
        this.updateCounts();

        // 1. Display Theme Preference
        const themeEl = document.getElementById('dash-theme');
        if (themeEl) {
            themeEl.textContent = App.currentTheme === 'dark' ? 'Dark Mode 🌙' : 'Light Mode ☀️';
        }

        // 2. Display Recently Viewed Products
        const recentIds = Storage.getRecentlyViewed();
        const recentContainer = document.getElementById('recently-viewed-grid');
        
        if (recentContainer) {
            if (recentIds.length > 0) {
                const recentProducts = recentIds.map(id => App.getProductById(id)).filter(p => p);
                ProductUI.renderGrid('recently-viewed-grid', recentProducts);
            } else {
                recentContainer.innerHTML = '<p class="text-muted col-12">You haven\'t viewed any products yet. <a href="products.html">Start browsing!</a></p>';
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => DashboardUI.init());