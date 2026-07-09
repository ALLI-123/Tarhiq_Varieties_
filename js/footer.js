/**
 * footer.js
 * Dynamically generates the footer from config.js data.
 * Edit config.js to update the footer across all pages automatically.
 */

const FooterUI = {
    init() {
        const footerContainer = document.getElementById('dynamic-footer');
        if (!footerContainer) return;

        const config = SITE_CONFIG;
        const currentYear = new Date().getFullYear();

        // Generate footer HTML
        const footerHTML = `
            <div class="container">
                <div class="row gy-4">
                    <!-- About Column -->
                    <div class="col-lg-4 col-md-6">
                        <h5 class="business-name">${config.businessName}</h5>
                        <p class="small">${config.tagline || 'Premium quality products at unbeatable prices.'}</p>
                        <div class="social-icons mt-3">
                            ${config.socials.facebook ? `<a href="${config.socials.facebook}" target="_blank" title="Facebook"><i class="bi bi-facebook"></i></a>` : ''}
                            ${config.socials.twitter ? `<a href="${config.socials.twitter}" target="_blank" title="Twitter"><i class="bi bi-twitter-x"></i></a>` : ''}
                            ${config.socials.instagram ? `<a href="${config.socials.instagram}" target="_blank" title="Instagram"><i class="bi bi-instagram"></i></a>` : ''}
                            ${config.socials.linkedin ? `<a href="${config.socials.linkedin}" target="_blank" title="LinkedIn"><i class="bi bi-linkedin"></i></a>` : ''}
                            <a href="https://wa.me/${config.whatsapp}" target="_blank" title="WhatsApp"><i class="bi bi-whatsapp"></i></a>
                        </div>
                    </div>
                    
                    <!-- Quick Links -->
                    <div class="col-lg-2 col-md-6">
                        <h5>Quick Links</h5>
                        <a href="/index.html">Home</a>
                        <a href="/pages/products.html">Shop</a>
                        <a href="/pages/categories.html">Categories</a>
                        <a href="/pages/about.html">About Us</a>
                        <a href="/pages/contact.html">Contact</a>
                    </div>

                    <!-- Customer Service -->
                    <div class="col-lg-2 col-md-6">
                        <h5>Help</h5>
                        <a href="/pages/faq.html">FAQ</a>
                        <a href="/pages/privacy.html">Privacy Policy</a>
                        <a href="/pages/terms.html">Terms & Conditions</a>
                        <a href="/pages/dashboard.html">My Dashboard</a>
                    </div>

                    <!-- Contact Info -->
                    <div class="col-lg-4 col-md-6">
                        <h5>Contact Us</h5>
                        <p class="small mb-1"><i class="bi bi-geo-alt me-2"></i> ${config.address}</p>
                        <p class="small mb-1"><i class="bi bi-telephone me-2"></i> ${config.phone}</p>
                        <p class="small mb-0"><i class="bi bi-envelope me-2"></i> ${config.email}</p>
                    </div>
                </div>
                <hr class="my-4" style="border-color: var(--border-color);">
                <div class="text-center small">
                    &copy; ${currentYear} <span class="business-name">${config.businessName}</span>. All rights reserved. Built by Hazionetechnologies.
                </div>
            </div>
        `;

        footerContainer.innerHTML = footerHTML;
    }
};

document.addEventListener('DOMContentLoaded', () => FooterUI.init());