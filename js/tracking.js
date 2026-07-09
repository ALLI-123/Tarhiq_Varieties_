/**
 * tracking.js
 * Handles order tracking via Google Sheets API
 */

const OrderTracking = {
    // 🚨 IMPORTANT: Replace with your actual Google Apps Script URL
    API_URL: 'https://script.google.com/macros/s/AKfycbyPuD99PECgdMrmYPyq0XdriwfzvQGBxz5wnmAzjyyGOGpUIaiwr9bt_LhUZjvhgikV4w/exec',
    
    init() {
        const trackForm = document.getElementById('track-order-form');
        if (!trackForm) return;
        
        trackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.trackOrder();
        });
    },
    
    async trackOrder() {
        const orderIdInput = document.getElementById('order-id-input');
        const resultContainer = document.getElementById('tracking-result');
        const orderId = orderIdInput.value.trim();
        
        if (!orderId) {
            this.showResult(false, 'Please enter your Order ID');
            return;
        }
        
        // Show loading state
        resultContainer.innerHTML = `
            <div class="text-center py-4">
                <div class="spinner-border text-primary" role="status"></div>
                <p class="text-muted mt-3">Checking your order status...</p>
            </div>
        `;
        
        try {
            // Call the Google Apps Script API
            const response = await fetch(`${this.API_URL}?orderId=${encodeURIComponent(orderId)}`);
            const data = await response.json();
            
            if (data.success) {
                this.displayOrder(data.order);
            } else {
                this.showResult(false, data.message);
            }
            
        } catch (error) {
            this.showResult(false, 'Unable to check order status. Please try again later.');
            console.error('Tracking error:', error);
        }
    },
    
    displayOrder(order) {
        const resultContainer = document.getElementById('tracking-result');
        
        // Map status to badge colors
        const statusColors = {
            'Processing': 'warning',
            'Shipped': 'info',
            'Out for Delivery': 'primary',
            'Delivered': 'success',
            'Cancelled': 'danger'
        };
        
        const badgeColor = statusColors[order.status] || 'secondary';
        
        resultContainer.innerHTML = `
            <div class="card card-custom p-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold mb-0">Order Details</h5>
                    <span class="badge bg-${badgeColor} fs-6 px-3 py-2">${order.status}</span>
                </div>
                
                <div class="row g-3">
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Order ID:</strong></p>
                        <p class="text-muted">${order.orderId}</p>
                    </div>
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Customer Name:</strong></p>
                        <p class="text-muted">${order.customerName}</p>
                    </div>
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Items:</strong></p>
                        <p class="text-muted">${order.items}</p>
                    </div>
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Total Amount:</strong></p>
                        <p class="text-muted">₦${parseInt(order.total).toLocaleString()}</p>
                    </div>
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Order Date:</strong></p>
                        <p class="text-muted">${new Date(order.date).toLocaleDateString('en-NG', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</p>
                    </div>
                    <div class="col-md-6">
                        <p class="mb-1"><strong>Current Status:</strong></p>
                        <p class="text-muted">${order.status}</p>
                    </div>
                </div>
                
                <hr class="my-4">
                
                <div class="text-center">
                    <p class="text-muted mb-2">Need help with your order?</p>
                    <a href="https://wa.me/2348000000000?text=Hello!%20I%20have%20a%20question%20about%20my%20order:%20${order.orderId}" 
                       class="btn btn-success" target="_blank">
                        <i class="bi bi-whatsapp me-2"></i> Contact Support
                    </a>
                </div>
            </div>
        `;
    },
    
    showResult(success, message) {
        const resultContainer = document.getElementById('tracking-result');
        
        if (success) {
            resultContainer.innerHTML = `
                <div class="alert alert-success" role="alert">
                    <i class="bi bi-check-circle me-2"></i> ${message}
                </div>
            `;
        } else {
            resultContainer.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="bi bi-exclamation-triangle me-2"></i> ${message}
                </div>
            `;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => OrderTracking.init());