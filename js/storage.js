/**
 * storage.js
 * Manages all Local Storage operations for the application.
 * Acts as the client-side "database" for user data (Cart, Wishlist, Theme).
 */

const Storage = {
    
    // ==========================================
    // CART MANAGEMENT
    // ==========================================
    
    /**
     * Retrieves the cart array from Local Storage
     * @returns {Array} Array of objects: [{ id: 101, quantity: 2 }, ...]
     */
    getCart() {
        const cartData = localStorage.getItem('hazzi_cart');
        return cartData ? JSON.parse(cartData) : [];
    },

    /**
     * Saves the cart array to Local Storage
     * @param {Array} cart 
     */
    saveCart(cart) {
        localStorage.setItem('hazzi_cart', JSON.stringify(cart));
        // Dispatch a custom event so other parts of the UI (like the cart counter) can update
        window.dispatchEvent(new Event('cartUpdated'));
    },

    /**
     * Adds a product to the cart or increases its quantity
     * @param {number} productId 
     * @param {number} quantity 
     */
    addToCart(productId, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ id: productId, quantity: quantity });
        }
        
        this.saveCart(cart);
    },

    /**
     * Removes a product completely from the cart
     * @param {number} productId 
     */
    removeFromCart(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
    },

    /**
     * Updates the quantity of a specific item in the cart
     * @param {number} productId 
     * @param {number} newQuantity 
     */
    updateCartQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCart(cart);
        }
    },

    /**
     * Empties the entire cart
     */
    clearCart() {
        localStorage.removeItem('hazzi_cart');
        window.dispatchEvent(new Event('cartUpdated'));
    },

    /**
     * Returns the total number of individual items in the cart
     * @returns {number}
     */
    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },


    // ==========================================
    // WISHLIST MANAGEMENT
    // ==========================================

    getWishlist() {
        const wishlistData = localStorage.getItem('hazzi_wishlist');
        return wishlistData ? JSON.parse(wishlistData) : [];
    },

    saveWishlist(wishlist) {
        localStorage.setItem('hazzi_wishlist', JSON.stringify(wishlist));
        window.dispatchEvent(new Event('wishlistUpdated'));
    },

    /**
     * Toggles a product in the wishlist (adds if not there, removes if it is)
     * @param {number} productId 
     * @returns {boolean} True if added, False if removed
     */
    toggleWishlist(productId) {
        let wishlist = this.getWishlist();
        
        if (wishlist.includes(productId)) {
            wishlist = wishlist.filter(id => id !== productId);
            this.saveWishlist(wishlist);
            return false; // Removed
        } else {
            wishlist.push(productId);
            this.saveWishlist(wishlist);
            return true; // Added
        }
    },

    getWishlistCount() {
        return this.getWishlist().length;
    },


    // ==========================================
    // RECENTLY VIEWED & THEME
    // ==========================================

    getRecentlyViewed() {
        const data = localStorage.getItem('hazzi_recent');
        return data ? JSON.parse(data) : [];
    },

    addToRecentlyViewed(productId) {
        let recent = this.getRecentlyViewed();
        // Remove the product if it's already in the list (to move it to the front)
        recent = recent.filter(id => id !== productId);
        // Add it to the beginning of the array
        recent.unshift(productId);
        // Keep only the last 5 viewed products
        if (recent.length > 5) recent = recent.slice(0, 5);
        
        localStorage.setItem('hazzi_recent', JSON.stringify(recent));
    },

    getTheme() {
        return localStorage.getItem('hazzi_theme') || 'light';
    },

    setTheme(theme) {
        localStorage.setItem('hazzi_theme', theme);
    }
};