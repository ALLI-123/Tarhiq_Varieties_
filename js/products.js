/**
 * products.js
 * Handles rendering product cards and managing product-related user interactions.
 */

const ProductUI = {
    
    /**
     * Generates the HTML string for a single product card
     * @param {Object} product - The product object from our JSON
     * @returns {string} HTML string
     */
    createProductCard(product) {
        // Determine if there is a discount to show the old price
        const hasDiscount = product.oldPrice > 0;
        const discountPercentage = hasDiscount ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
        
        // Format prices with the currency symbol from config
        const currency = SITE_CONFIG.currencySymbol;
        const formattedPrice = `${currency}${product.price.toLocaleString()}`;
        const formattedOldPrice = hasDiscount ? `${currency}${product.oldPrice.toLocaleString()}` : '';

        // Check if product is in wishlist to change the heart icon
        const isInWishlist = Storage.getWishlist().includes(product.id);
        const heartIcon = isInWishlist ? 'bi-heart-fill text-danger' : 'bi-heart';

        return `
            <div class="col">
                <div class="card card-custom h-100 position-relative">
                    ${product.badge ? `<span class="badge bg-danger position-absolute top-0 start-0 m-3">${product.badge}</span>` : ''}
                    
                    <!-- Wishlist Button -->
                    <button class="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-3 shadow-sm wishlist-btn" 
                            data-id="${product.id}" title="Add to Wishlist">
                        <i class="bi ${heartIcon}"></i>
                    </button>

                    <!-- Product Image -->
                    <a href="/pages/product-details.html?id=${product.id}">
                        <img src="${product.image}" class="card-img-top p-3" alt="${product.name}" 
                             style="height: 220px; object-fit: contain;" loading="lazy">
                    </a>

                    <!-- Card Body -->
                    <div class="card-body d-flex flex-column">
                        <p class="text-muted small text-uppercase mb-1">${product.category}</p>
                        <a href="/pages/product-details.html?id=${product.id}" class="text-decoration-none">
                            <h5 class="card-title fw-bold mb-2 text-body">${product.name}</h5>
                        </a>
                        
                        <!-- Rating -->
                        <div class="mb-2">
                            <small class="text-warning">
                                ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                            </small>
                            <span class="text-muted small ms-1">(${product.rating})</span>
                        </div>

                        <!-- Price -->
                        <div class="mt-auto">
                            <div class="d-flex align-items-center gap-2 mb-3">
                                <span class="fs-5 fw-bold text-primary">${formattedPrice}</span>
                                ${hasDiscount ? `<span class="text-muted text-decoration-line-through small">${formattedOldPrice}</span>` : ''}
                                ${hasDiscount ? `<span class="badge bg-success bg-opacity-10 text-success small">-${discountPercentage}%</span>` : ''}
                            </div>
                            
                            <!-- Add to Cart Button -->
                            <button class="btn btn-primary-custom w-100 add-to-cart-btn" data-id="${product.id}">
                                <i class="bi bi-bag-plus me-2"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Renders a grid of products into a specific HTML container
     * @param {string} containerId - The ID of the HTML element to inject into
     * @param {Array} products - Array of product objects
     */
    renderGrid(containerId, products) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<p class="text-center text-muted col-12">No products found.</p>';
            return;
        }

        // We use Bootstrap's grid system (row row-cols-*)
        container.innerHTML = `
            <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
                ${products.map(product => this.createProductCard(product)).join('')}
            </div>
        `;
    },

    /**
     * Initializes the Home Page specific sections
     */
    initHomePage() {
        // Only run if we are on the home page (check if elements exist)
        if (document.getElementById('featured-products')) {
            this.renderGrid('featured-products', App.getFeaturedProducts(4));
        }
        if (document.getElementById('new-arrivals')) {
            this.renderGrid('new-arrivals', App.getNewArrivals(4));
        }
    },

    /**
     * Sets up Event Delegation for Add to Cart and Wishlist buttons.
     * We use Event Delegation because the buttons are created dynamically by JS 
     * AFTER the page loads, so we can't attach standard addEventListener to them directly.
     */
    setupEventListeners() {
        document.body.addEventListener('click', (e) => {
            
            // 1. Handle "Add to Cart" clicks
            const cartBtn = e.target.closest('.add-to-cart-btn');
            if (cartBtn) {
                const productId = parseInt(cartBtn.getAttribute('data-id'));
                Storage.addToCart(productId);
                
                // Visual feedback
                const originalText = cartBtn.innerHTML;
                cartBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i> Added!';
                cartBtn.disabled = true;
                setTimeout(() => {
                    cartBtn.innerHTML = originalText;
                    cartBtn.disabled = false;
                }, 1500);
            }

            // 2. Handle "Wishlist" clicks
            const wishBtn = e.target.closest('.wishlist-btn');
            if (wishBtn) {
                const productId = parseInt(wishBtn.getAttribute('data-id'));
                const isAdded = Storage.toggleWishlist(productId);
                
                // Update the heart icon instantly
                const icon = wishBtn.querySelector('i');
                if (isAdded) {
                    icon.classList.remove('bi-heart');
                    icon.classList.add('bi-heart-fill', 'text-danger');
                } else {
                    icon.classList.remove('bi-heart-fill', 'text-danger');
                    icon.classList.add('bi-heart');
                }
            }
        });
    }
};

// Initialize product UI when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    ProductUI.setupEventListeners();
    
    // 🚨 UPDATED: Wait for products to load before drawing the grids
    window.addEventListener('productsLoaded', () => {
        ProductUI.initHomePage();
    });
});