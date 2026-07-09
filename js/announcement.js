/**
 * announcement.js
 * Handles the updatable announcement banner at the top of every page.
 */

const AnnouncementBanner = {
    init() {
        // Only run if announcement is enabled in config
        if (!SITE_CONFIG.announcement.enabled) return;

        // Check if user has dismissed this specific banner
        const bannerKey = 'hazzi_banner_dismissed_' + this.getBannerHash();
        if (localStorage.getItem(bannerKey) === 'true') return;

        this.render();
    },

    /**
     * Creates a unique hash for the current banner message
     * So if the message changes, the banner shows again even if previously dismissed
     */
    getBannerHash() {
        const message = SITE_CONFIG.announcement.message;
        let hash = 0;
        for (let i = 0; i < message.length; i++) {
            hash = ((hash << 5) - hash) + message.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash);
    },

    render() {
        // Create the banner element
        const banner = document.createElement('div');
        banner.className = 'announcement-banner';
        banner.id = 'announcement-banner';
        
        // Apply custom colors from config
        banner.style.backgroundColor = SITE_CONFIG.announcement.backgroundColor;
        banner.style.color = SITE_CONFIG.announcement.textColor;
        
        // Set the message (allows HTML like <strong> tags)
        banner.innerHTML = `
            <span>${SITE_CONFIG.announcement.message}</span>
            <button class="close-banner" onclick="AnnouncementBanner.dismiss()" title="Dismiss">
                <i class="bi bi-x-lg"></i>
            </button>
        `;

        // Insert at the very top of the body
        document.body.insertBefore(banner, document.body.firstChild);
        document.body.classList.add('banner-visible');

        // Adjust navbar position
        this.adjustNavbar();
    },

    dismiss() {
        const banner = document.getElementById('announcement-banner');
        if (banner) {
            banner.classList.add('hidden');
            document.body.classList.remove('banner-visible');
            
            // Remember that user dismissed THIS specific banner
            const bannerKey = 'hazzi_banner_dismissed_' + this.getBannerHash();
            localStorage.setItem(bannerKey, 'true');
            
            // Reset navbar position
            const navbar = document.querySelector('.navbar-custom');
            if (navbar) navbar.style.top = '0';
        }
    },

    adjustNavbar() {
        const navbar = document.querySelector('.navbar-custom');
        if (navbar) {
            navbar.style.top = '42px';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => AnnouncementBanner.init());