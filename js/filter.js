/**
 * filter.js
 * Handles category filtering, sorting, and rendering the filter UI.
 */

const FilterUI = {
        init() {
        const categoryContainer = document.getElementById('category-filters');
        const sortSelect = document.getElementById('sort-select');

        if (categoryContainer) {
            this.renderCategories();
            
            categoryContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('category-filter-btn')) {
                    categoryContainer.querySelectorAll('.category-filter-btn').forEach(btn => btn.classList.remove('active'));
                    e.target.classList.add('active');
                    
                    // 🚨 UPDATED: Reset to page 1 when category changes
                    SearchUI.resetAndSearch(); 
                }
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                // 🚨 UPDATED: Reset to page 1 when sort changes
                SearchUI.resetAndSearch();
            });
        }
    },

    renderCategories() {
        const container = document.getElementById('category-filters');
        if (!container) return;
        
        // Get unique categories and add 'All' at the beginning
        const categories = ['All', ...App.getCategories()];
        
        container.innerHTML = categories.map(cat => `
            <button class="btn btn-sm btn-outline-secondary category-filter-btn ${cat === 'All' ? 'active' : ''}" 
                    data-category="${cat.toLowerCase()}">
                ${cat}
            </button>
        `).join(' ');
    },

    /**
     * Sorts an array of products based on the selected value
     * @param {Array} products 
     * @param {string} sortValue 
     * @returns {Array} Sorted copy of the products
     */
    sortProducts(products, sortValue) {
        // Create a shallow copy so we don't mutate the original App.products array
        let sorted = [...products]; 

        switch(sortValue) {
            case 'price-low':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                // For this demo, we assume higher IDs are newer, so we reverse the array
                sorted.reverse(); 
                break;
            case 'popularity':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }
        return sorted;
    }
};

document.addEventListener('DOMContentLoaded', () => FilterUI.init());