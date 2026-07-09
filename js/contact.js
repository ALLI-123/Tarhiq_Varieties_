/**
 * contact.js
 * Handles the frontend-only Contact Form by redirecting submissions to WhatsApp.
 */

const ContactForm = {
    init() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the page from refreshing

            // 1. Get the form values
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            // 2. Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all fields before sending.');
                return;
            }

            // 3. Format the message for WhatsApp
            // %0A is a line break in WhatsApp URLs
            let waMessage = `*New Inquiry from Website*%0A%0A`;
            waMessage += `*Name:* ${name}%0A`;
            waMessage += `*Email:* ${email}%0A%0A`;
            waMessage += `*Message:*%0A${message}`;

            // 4. Open WhatsApp
            const whatsappNumber = SITE_CONFIG.whatsapp;
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${waMessage}`;
            
            window.open(whatsappURL, '_blank');

            // 5. Clear the form and show success feedback
            form.reset();
            alert('Thank you! Your message is ready to be sent via WhatsApp.');
        });
    }
};

document.addEventListener('DOMContentLoaded', () => ContactForm.init());