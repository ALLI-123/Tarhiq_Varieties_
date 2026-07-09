/**
 * search.js
 * Handles search, filtering, sorting, pagination, and rendering.
 */

const SearchUI = {
    currentPage: 1,
    itemsPerPage: 8, // ⚙️ Change this to control how many products show per page

    init() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;

        searchInput.addEventListener('input', () => {
            this.resetAndSearch();
        });

        // Setup Pagination Click Listener
        const paginationContainer = document.getElementById('pagination-container');
        if (paginationContainer) {
            paginationContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('page-link')) {
                    e.preventDefault();
                    const newPage = parseInt(e.target.dataset.page);
                    
                    if (newPage && newPage !== this.currentPage) {
                        this.currentPage = newPage;
                        this.performSearch();
                        // Smooth scroll back to products top
                        document.getElementById('shop-products-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        }
    },

    /**
     * Resets to page 1 and triggers search
     */
    resetAndSearch() {
        this.currentPage = 1;
        this.performSearch();
    },

    /**
     * Master function: filters, sorts, paginates, and renders
     */
    performSearch() {
        const searchInput = document.getElementById('search-input');
        const sortSelect = document.getElementById('sort-select');
        const activeCategoryBtn = document.querySelector('.category-filter-btn.active');

        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const sortValue = sortSelect ? sortSelect.value : 'default';
        const category = activeCategoryBtn ? activeCategoryBtn.dataset.category : 'all';

        let filtered = App.products;

        // 1. Filter by Category
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === category);
        }

        // 2. Filter by Search Query
        if (query) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
        }

        // 3. Sort
        filtered = FilterUI.sortProducts(filtered, sortValue);

        // 4. Pagination Math
        const totalPages = Math.ceil(filtered.length / this.itemsPerPage);
        if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
        
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const paginatedItems = filtered.slice(start, start + this.itemsPerPage);

        // 5. Render Grid & Update Count
        ProductUI.renderGrid('shop-products-grid', paginatedItems);
        
        const countEl = document.getElementById('results-count');
        if (countEl) countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

        // 6. Render Pagination Buttons
        this.renderPagination(totalPages);
    },

    /**
     * Generates Bootstrap pagination UI
     */
    renderPagination(totalPages) {
        const container = document.getElementById('pagination-container');
        if (!container) return;

        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let html = `<nav aria-label="Product Pagination"><ul class="pagination justify-content-center mt-4">`;

        // Previous Button
        html += `<li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
                    <a class="page-link" href="#" data-page="${this.currentPage - 1}" aria-label="Previous">
                        <span aria-hidden="true">&laquo; Prev</span>
                    </a>
                 </li>`;

        // Numbered Buttons
        for (let i = 1; i <= totalPages; i++) {
            html += `<li class="page-item ${i === this.currentPage ? 'active' : ''}">
                        <a class="page-link" href="#" data-page="${i}">${i}</a>
                     </li>`;
        }

        // Next Button
        html += `<li class="page-item ${this.currentPage === totalPages ? 'disabled' : ''}">
                    <a class="page-link" href="#" data-page="${this.currentPage + 1}" aria-label="Next">
                        <span aria-hidden="true">Next &raquo;</span>
                    </a>
                 </li>`;

        html += `</ul></nav>`;
        container.innerHTML = html;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    SearchUI.init();
    
    window.addEventListener('productsLoaded', () => {
        const urlParams = new URLSearchParams(window.location.search);
        const urlCategory = urlParams.get('category');
        
        if (urlCategory) {
            const categoryBtn = document.querySelector(`.category-filter-btn[data-category="${urlCategory.toLowerCase()}"]`);
            if (categoryBtn) {
                document.querySelectorAll('.category-filter-btn').forEach(btn => btn.classList.remove('active'));
                categoryBtn.classList.add('active');
            }
        }
        
        SearchUI.performSearch(); 
    });
});