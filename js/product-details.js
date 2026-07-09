/**
 * product-details.js
 * Handles the single product view page.
 * Reads the product ID from the URL, fetches the data, and renders the UI.
 */

const ProductDetails = {
    init() {
        // Only run if we are on the product details page
        if (!document.getElementById('product-details-container')) return;

        // 1. Extract the Product ID from the URL (?id=101)
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (!productId) {
            // If no ID is in the URL, redirect to the shop page
            window.location.href = 'products.html'; 
            return;
        }

        // 2. Get the product data from our App memory
        const product = App.getProductById(productId);

        if (!product) {
            document.getElementById('product-details-container').innerHTML = `
                <div class="text-center py-5">
                    <h3 class="text-danger">Product not found!</h3>
                    <a href="products.html" class="btn btn-primary-custom mt-3">Back to Shop</a>
                </div>
            `;
            return;
        }

        // 3. Track this product in "Recently Viewed"
        Storage.addToRecentlyViewed(product.id);

        // 4. Render the page
        this.renderProduct(product);
        this.renderRelatedProducts(product);
    },

    renderProduct(product) {
        const container = document.getElementById('product-details-container');
        const currency = SITE_CONFIG.currencySymbol;
        const hasDiscount = product.oldPrice > 0;
        const discountPercentage = hasDiscount ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
        
        const isInWishlist = Storage.getWishlist().includes(product.id);
        const heartIcon = isInWishlist ? 'bi-heart-fill text-danger' : 'bi-heart';

        const html = `
            <div class="row g-5 align-items-center">
                <!-- Product Image (with Zoom effect) -->
                <div class="col-lg-6">
                    <div class="card card-custom p-4 text-center image-zoom-container" style="overflow: hidden;">
                        ${product.badge ? `<span class="badge bg-danger position-absolute top-0 start-0 m-3 fs-6 px-3 py-2">${product.badge}</span>` : ''}
                        <img src="${product.image}" alt="${product.name}" class="img-fluid zoom-image" 
                             style="max-height: 450px; object-fit: contain; transition: transform 0.4s ease;">
                    </div>
                </div>

                <!-- Product Info -->
                <div class="col-lg-6">
                    <p class="text-muted text-uppercase small mb-2">${product.category}</p>
                    <h1 class="fw-bold mb-3">${product.name}</h1>
                    
                    <!-- Rating -->
                    <div class="mb-3">
                        <span class="text-warning fs-5">
                            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                        </span>
                        <span class="text-muted ms-2">(${product.rating} Rating)</span>
                    </div>

                    <!-- Price -->
                    <div class="d-flex align-items-center gap-3 mb-4">
                        <h2 class="fw-bold text-primary mb-0">${currency}${product.price.toLocaleString()}</h2>
                        ${hasDiscount ? `<span class="fs-5 text-muted text-decoration-line-through">${currency}${product.oldPrice.toLocaleString()}</span>` : ''}
                        ${hasDiscount ? `<span class="badge bg-success bg-opacity-10 text-success fs-6 px-3 py-2">Save ${discountPercentage}%</span>` : ''}
                    </div>

                    <!-- Description -->
                    <p class="text-muted lead mb-4">${product.description}</p>

                    <!-- Stock Status -->
                    <p class="mb-4">
                        ${product.stock > 0 
                            ? `<span class="text-success fw-semibold"><i class="bi bi-check-circle-fill me-1"></i> In Stock (${product.stock} available)</span>` 
                            : `<span class="text-danger fw-semibold"><i class="bi bi-x-circle-fill me-1"></i> Out of Stock</span>`}
                    </p>

                    <!-- Action Buttons -->
                    <div class="d-flex gap-3 flex-wrap mb-4">
                        <button class="btn btn-primary-custom btn-lg px-5 add-to-cart-btn" data-id="${product.id}" ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="bi bi-bag-plus me-2"></i> Add to Cart
                        </button>
                        <button class="btn btn-outline-secondary btn-lg rounded-circle d-flex align-items-center justify-content-center wishlist-btn" 
                                style="width: 55px; height: 55px;" data-id="${product.id}" title="Add to Wishlist">
                            <i class="bi ${heartIcon} fs-4"></i>
                        </button>
                    </div>

                    <!-- Extra Info -->
                    <div class="border-top pt-3">
                        <p class="small text-muted mb-1"><i class="bi bi-truck me-2"></i> Delivery Fees on orders is subject to location .</p>
                        <p class="small text-muted mb-0"><i class="bi bi-whatsapp me-2"></i> Order directly via WhatsApp for faster processing.</p>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Setup the Image Zoom Effect
        const imgContainer = container.querySelector('.image-zoom-container');
        const img = container.querySelector('.zoom-image');
        
        imgContainer.addEventListener('mousemove', (e) => {
            const rect = imgContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;
            
            img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
            img.style.transform = 'scale(1.5)'; // Zoom in 1.5x
        });

        imgContainer.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)'; // Zoom out
        });
    },

    renderRelatedProducts(currentProduct) {
        const relatedContainer = document.getElementById('related-products');
        if (!relatedContainer) return;

        // Find products in the same category, excluding the current one
        const related = App.products
            .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
            .slice(0, 4); // Limit to 4 items

        if (related.length > 0) {
            // We reuse the renderGrid function from products.js!
            ProductUI.renderGrid('related-products', related);
        } else {
            relatedContainer.innerHTML = ''; // Hide section if no related products
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 🚨 UPDATED: Wait for products to load before trying to find the specific product
    window.addEventListener('productsLoaded', () => {
        ProductDetails.init();
    });
});