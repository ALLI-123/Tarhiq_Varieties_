/**
 * cart.js
 * Handles rendering the shopping cart page and managing cart interactions.
 */

const CartUI = {
        init() {
        // Only run if we are on the cart page
        if (document.getElementById('cart-items-container')) {
            
            // 🚨 UPDATED: Wait for products before rendering cart items initially
            window.addEventListener('productsLoaded', () => {
                this.renderCart();
                this.setupEventListeners();
            });
            
            // Listen for cart updates to keep the UI in sync
            window.addEventListener('cartUpdated', () => this.renderCart());
        }
    },

    renderCart() {
        const container = document.getElementById('cart-items-container');
        const summaryContainer = document.getElementById('cart-summary');
        if (!container) return;

        const cart = Storage.getCart();

        // 1. Handle Empty Cart State
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-bag-x display-1 text-muted"></i>
                    <h3 class="mt-3">Your cart is empty</h3>
                    <p class="text-muted">Looks like you haven't added anything to your cart yet.</p>
                    <a href="pages/products.html" class="btn btn-primary-custom mt-3">Start Shopping</a>
                </div>
            `;
            if(summaryContainer) summaryContainer.style.display = 'none';
            return;
        }

        if(summaryContainer) summaryContainer.style.display = 'block';

        // 2. Render Cart Items
        let html = '';
        let subtotal = 0;
        const currency = SITE_CONFIG.currencySymbol;

        cart.forEach(item => {
            const product = App.getProductById(item.id);
            if (!product) return; // Skip if product was removed from JSON

            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            html += `
                <div class="card card-custom mb-3 p-3">
                    <div class="row g-3 align-items-center">
                        <div class="col-4 col-md-2">
                            <img src="${product.image}" class="img-fluid rounded" alt="${product.name}" style="max-height: 100px; object-fit: contain;">
                        </div>
                        <div class="col-8 col-md-4">
                            <h6 class="fw-bold mb-1">${product.name}</h6>
                            <p class="text-muted small mb-0">${currency}${product.price.toLocaleString()} each</p>
                        </div>
                        <div class="col-12 col-md-3">
                            <div class="input-group input-group-sm" style="max-width: 130px;">
                                <button class="btn btn-outline-secondary qty-btn" data-id="${product.id}" data-action="decrease">-</button>
                                <input type="text" class="form-control text-center" value="${item.quantity}" readonly>
                                <button class="btn btn-outline-secondary qty-btn" data-id="${product.id}" data-action="increase">+</button>
                            </div>
                        </div>
                        <div class="col-8 col-md-2 text-end">
                            <h6 class="fw-bold text-primary mb-0">${currency}${itemTotal.toLocaleString()}</h6>
                        </div>
                        <div class="col-4 col-md-1 text-end">
                            <button class="btn btn-link text-danger p-0 remove-btn" data-id="${product.id}" title="Remove">
                                <i class="bi bi-trash fs-5"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        this.updateSummary(subtotal);
    },

    updateSummary(subtotal) {
        const currency = SITE_CONFIG.currencySymbol;
        const shipping = 0; // Free shipping for now
        const total = subtotal + shipping;

        document.getElementById('cart-subtotal').textContent = `${currency}${subtotal.toLocaleString()}`;
        document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Free' : `${currency}${shipping.toLocaleString()}`;
        document.getElementById('cart-total').textContent = `${currency}${total.toLocaleString()}`;
    },

    setupEventListeners() {
        const container = document.getElementById('cart-items-container');
        
        // Event Delegation for Quantity and Remove buttons
        container.addEventListener('click', (e) => {
            // Handle Quantity +/-
            const qtyBtn = e.target.closest('.qty-btn');
            if (qtyBtn) {
                const id = parseInt(qtyBtn.getAttribute('data-id'));
                const action = qtyBtn.getAttribute('data-action');
                const cart = Storage.getCart();
                const item = cart.find(i => i.id === id);
                
                if (item) {
                    if (action === 'increase') {
                        Storage.updateCartQuantity(id, item.quantity + 1);
                    } else {
                        Storage.updateCartQuantity(id, item.quantity - 1);
                    }
                }
                return;
            }

            // Handle Remove
            const removeBtn = e.target.closest('.remove-btn');
            if (removeBtn) {
                const id = parseInt(removeBtn.getAttribute('data-id'));
                Storage.removeFromCart(id);
                return;
            }
        });

        // Handle Clear Cart
        const clearBtn = document.getElementById('clear-cart-btn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (confirm('Are you sure you want to empty your cart?')) {
                    Storage.clearCart();
                }
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => CartUI.init());