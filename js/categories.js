/**
 * categories.js
 * Handles rendering the Categories page.
 */

const CategoriesUI = {
    init() {
        if (!document.getElementById('categories-grid')) return;
        window.addEventListener('productsLoaded', () => this.renderCategories());
    },

    renderCategories() {
        const container = document.getElementById('categories-grid');
        if (!container) return;

        const categories = App.getCategories();
        let html = '<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">';

        categories.forEach(cat => {
            // 1. Get products for this category
            const products = App.getProductsByCategory(cat);
            const count = products.length; // 🚨 Here is the answer to your Socratic question!
            
            // 2. Use the first product's image as the category cover photo
            const coverImage = products.length > 0 ? products[0].image : 'https://via.placeholder.com/400x300?text=' + cat;

            // 3. Create the card. Notice the href passes the category in the URL!
            html += `
                <div class="col">
                    <a href="/pages/products.html?category=${encodeURIComponent(cat)}" class="text-decoration-none">
                        <div class="card card-custom overflow-hidden h-100 category-card">
                            <img src="${coverImage}" class="card-img-top" alt="${cat}" style="height: 250px; object-fit: cover;">
                            <div class="card-body text-center p-4">
                                <h4 class="fw-bold text-body mb-1">${cat}</h4>
                                <p class="text-muted mb-0">${count} ${count === 1 ? 'Product' : 'Products'}</p>
                            </div>
                        </div>
                    </a>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }
};

document.addEventListener('DOMContentLoaded', () => CategoriesUI.init());