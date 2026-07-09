/**
 * config.js
 * Central configuration file for the e-commerce website.
 * Update these values to reflect your business details.
 * The entire website will automatically pull data from here.
 */

const SITE_CONFIG = {
    // --- Business Information ---
    businessName: "Tarhiq Varieties", // Change to your client's or your store's name
    logo: "images/logo.png",     // Path to your logo
    tagline: "Premium Quality, Unbeatable Prices",
    
    // --- Contact Details ---
    phone: "+234 913 126 9529",
    whatsapp: "2349131269529",   // WhatsApp number without '+' or spaces (used for wa.me links)
    email: "tarhiqvarieties@gmail.com",
    address: "Zanmu Compound, Car Wash Busstop, Around Anglican Primary School, Itoga, Badagry, Lagos, Nigeria",
    
    // --- Social Media Links ---
    socials: {
        facebook: "https://facebook.com/yourpage",
        twitter: "https://twitter.com/yourpage",
        instagram: "https://instagram.com/yourpage",
        linkedin: "https://linkedin.com/in/yourpage"
    },


 // 🚨 NEW: PAYMENT DETAILS (For WhatsApp Checkout)
    payment: {
        bankName: "Opay",
        accountNumber: "9131269529",
        accountName: "Olowu Hikmah Oluwatoyin",
        note: "Please send payment proof via WhatsApp after transfer."
    },

    // 🚨 NEW: ANNOUNCEMENT BANNER (Shows on all pages)
    announcement: {
        enabled: true, // Set to false to hide the banner
        message: "🎉 Pay directly to our account: <strong>Opay - 9131269529 - Olowu Hikmah Oluwatoyin </strong> | please send payment proof via WhatsApp after transfer!",
        backgroundColor: "#28a745", // Green (Bootstrap success)
        textColor: "#ffffff"
    },




    // --- Store Settings ---
    currencySymbol: "₦", // Naira symbol
    currencyCode: "NGN",
    
    // --- Theme Colors (CSS Variables will be set dynamically) ---
    colors: {
        primary: "#0d6efd",    // Bootstrap default primary blue (Change as needed)
        secondary: "#6c757d",  // Bootstrap default secondary gray
        accent: "#ffc107",     // Bootstrap default warning yellow
        dark: "#212529",
        light: "#f8f9fa"
    }
};

/**
 * Function to apply configuration settings to the DOM
 * This runs automatically when the script is loaded.
 */
function applySiteConfig() {
    // 1. Update the browser tab title
    document.title = SITE_CONFIG.businessName + " | " + SITE_CONFIG.tagline;

    // 2. Update the logo if an image with id="site-logo" exists in our HTML
    const logoEl = document.getElementById("site-logo");
    if (logoEl) {
        logoEl.src = SITE_CONFIG.logo;
        logoEl.alt = SITE_CONFIG.businessName + " Logo";
    }

    // 3. Update business name anywhere we use the class "business-name"
    const businessNameEls = document.querySelectorAll(".business-name");
    businessNameEls.forEach(el => el.textContent = SITE_CONFIG.businessName);

    // 4. Inject CSS variables for colors so Bootstrap and our custom CSS can use them
    const root = document.documentElement;
    root.style.setProperty('--site-primary', SITE_CONFIG.colors.primary);
    root.style.setProperty('--site-secondary', SITE_CONFIG.colors.secondary);
    root.style.setProperty('--site-accent', SITE_CONFIG.colors.accent);
}

// Execute the configuration application once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", applySiteConfig);