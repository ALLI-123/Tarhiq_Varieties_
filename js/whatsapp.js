/**
 * whatsapp.js
 * Handles generating the WhatsApp checkout message with payment info.
 */

const WhatsAppCheckout = {
    init() {
        const checkoutBtn = document.getElementById('whatsapp-checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.processOrder();
            });
        }
    },

    processOrder() {
        const cart = Storage.getCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const currency = SITE_CONFIG.currencySymbol;
        const payment = SITE_CONFIG.payment; // 🚨 NEW: Get payment details
        
        let message = `*New Order from ${SITE_CONFIG.businessName}*%0A%0A`;
        message += `*Items Ordered:*%0A`;
        
        let subtotal = 0;

        cart.forEach(item => {
            const product = App.getProductById(item.id);
            if (!product) return;

            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            message += `• ${product.name}%0A`;
            message += `  Qty: ${item.quantity} x ${currency}${product.price.toLocaleString()} = ${currency}${itemTotal.toLocaleString()}%0A`;
        });

        message += `%0A*Subtotal:* ${currency}${subtotal.toLocaleString()}%0A`;
        message += `*Shipping:* To be confirmed (based on delivery location)%0A`;
        message += `*Estimated Total:* ${currency}${subtotal.toLocaleString()} + shipping%0A%0A`;

        // 🚨 NEW: Payment Information
        message += `💳 *PAYMENT DETAILS:*%0A`;
        message += `Bank: ${payment.bankName}%0A`;
        message += `Account No: ${payment.accountNumber}%0A`;
        message += `Account Name: ${payment.accountName}%0A`;
        message += `_${payment.note}_%0A%0A`;

        message += `*Customer Details:*%0A`;
message += `Name: [Please enter your name]%0A`;
message += `Phone: [Please enter your phone number]%0A`;
message += `Delivery Address: [Please enter your full delivery address]%0A`;
message += `State: [Please enter your state]%0A%0A`;

message += `_Note: Shipping fee will be calculated based on your location and added to the total. We'll confirm the final amount shortly._%0A`;

message += `Thank you for shopping with us! 🙏`;

        const whatsappNumber = SITE_CONFIG.whatsapp;
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

        window.open(whatsappURL, '_blank');
    }
};

document.addEventListener('DOMContentLoaded', () => WhatsAppCheckout.init());