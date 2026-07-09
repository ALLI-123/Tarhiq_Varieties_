/**
 * wishlist.js
 * Handles rendering the Wishlist page.
 */

const WishlistUI = {
    init() {
        // Only run if we are on the wishlist page
        if (!document.getElementById('wishlist-grid')) return;

        // Wait for products to load, then render
        window.addEventListener('productsLoaded', () => this.renderWishlist());
        
        // If the user removes an item from the wishlist, update the UI instantly
        window.addEventListener('wishlistUpdated', () => this.renderWishlist());
    },

    renderWishlist() {
        const container = document.getElementById('wishlist-grid');
        if (!container) return;

        const ids = Storage.getWishlist();

        // 1. Handle Empty State
        if (ids.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5 col-12">
                    <i class="bi bi-heart display-1 text-muted"></i>
                    <h3 class="mt-3">Your wishlist is empty</h3>
                    <p class="text-muted">Save your favorite items to buy them later.</p>
                    <a href="products.html" class="btn btn-primary-custom mt-3">Discover Products</a>
                </div>
            `;
            return;
        }

        // 2. Map IDs to full product objects
        // We use .filter(p => p) to remove any undefined values if a product was deleted from JSON
        const products = ids.map(id => App.getProductById(id)).filter(p => p);

        // 3. Render using our reusable grid function from products.js!
        ProductUI.renderGrid('wishlist-grid', products);
    }
};

document.addEventListener('DOMContentLoaded', () => WishlistUI.init());