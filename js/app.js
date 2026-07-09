/**
 * app.js
 * The central brain of the application.
 * Handles data fetching, global state, and core utility functions.
 */

const App = {
    products: [], // Will hold our product data from JSON
    currentTheme: 'light',

    /**
     * Initializes the application
     */
    async init() {
        // 1. Apply the saved theme (Dark/Light mode)
        this.applyTheme();

        // 2. Fetch products from the JSON file
        await this.loadProducts();

        // 3. Initialize UI counters (Cart/Wishlist badges)
        this.updateUI();
    },

    /**
     * Fetches the products from the local JSON file using the Fetch API
     */
    async loadProducts() {
        try {
            const response = await fetch('/data/products.json');
            if (!response.ok) throw new Error('Failed to load products');
            this.products = await response.json();
            console.log(`✅ ${this.products.length} products loaded successfully.`);

         // 🚨 NEW: Announce to the rest of the app that data is ready!
            window.dispatchEvent(new Event('productsLoaded')); 

        } catch (error) {
            console.error("❌ Error loading products:", error);
            this.products = []; // Fallback to empty array to prevent crashes
        }
    },

    // ==========================================
    // DATA HELPER FUNCTIONS
    // ==========================================

    /**
     * Get a single product by its ID
     * Note: We use parseInt() because IDs from HTML data-attributes or URLs 
     * are often strings, while our JSON IDs are numbers.
     */
    getProductById(id) {
        return this.products.find(p => p.id === parseInt(id));
    },

    /**
     * Get featured products for the homepage
     */
    getFeaturedProducts(limit = 4) {
        return this.products.filter(p => p.featured).slice(0, limit);
    },

    /**
     * Get new arrivals for the homepage
     */
    getNewArrivals(limit = 4) {
        return this.products.filter(p => p.newArrival).slice(0, limit);
    },

    /**
     * Get an array of unique category names
     */
    getCategories() {
        // Set automatically removes duplicates, then we spread it back into an array
        return [...new Set(this.products.map(p => p.category))];
    },

    /**
     * Get products filtered by category
     */
    getProductsByCategory(category) {
        if (!category || category.toLowerCase() === 'all') return this.products;
        return this.products.filter(p => p.category === category);
    },

    // ==========================================
    // THEME & UI MANAGEMENT
    // ==========================================

    /**
     * Applies the current theme to the body element
     */
    applyTheme() {
        this.currentTheme = Storage.getTheme();
        // We use a data attribute so CSS can easily target it
        document.body.setAttribute('data-theme', this.currentTheme);
    },

    /**
     * Toggles between light and dark mode
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        Storage.setTheme(this.currentTheme);
        this.applyTheme();
    },

    /**
     * Updates UI elements that depend on storage (like cart/wishlist counters)
     */
    updateUI() {
        // Update Cart Counter in Navbar
        const cartCountEl = document.getElementById('cart-count');
        if (cartCountEl) {
            const count = Storage.getCartCount();
            cartCountEl.textContent = count;
            // Hide the badge if the cart is empty
            cartCountEl.style.display = count > 0 ? 'inline-block' : 'none'; 
        }

        // Update Wishlist Counter in Navbar
        const wishlistCountEl = document.getElementById('wishlist-count');
        if (wishlistCountEl) {
            const count = Storage.getWishlistCount();
            wishlistCountEl.textContent = count;
            wishlistCountEl.style.display = count > 0 ? 'inline-block' : 'none';
        }
    }
};

// ==========================================
// START THE APP
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Start the application
    App.init();

    // 2. Listen for custom events from storage.js to keep the UI in sync
    // Whenever an item is added/removed from cart/wishlist, update the navbar counters
    window.addEventListener('cartUpdated', () => App.updateUI());
    window.addEventListener('wishlistUpdated', () => App.updateUI());
});