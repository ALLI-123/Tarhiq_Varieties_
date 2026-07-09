# 🛍️ Hazzi Store - Modern Static E-commerce Website

A fully functional, modern, and responsive e-commerce website built with **HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript**. This project demonstrates a complete frontend-only solution for small businesses that need an online presence without the complexity and cost of backend development.

![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

---

## 🌟 Features

### Core Functionality
- ✅ **Product Catalog** - Browse products from a local JSON "database"
- ✅ **Shopping Cart** - Add, remove, and update quantities with LocalStorage persistence
- ✅ **Wishlist** - Save favorite products for later
- ✅ **Search & Filter** - Real-time search, category filtering, and sorting
- ✅ **Product Details** - Individual product pages with image zoom and related products
- ✅ **WhatsApp Checkout** - Seamless order processing via WhatsApp (no payment gateway needed)
- ✅ **Dark Mode** - Toggle between light and dark themes (preference saved)
- ✅ **Recently Viewed** - Track browsing history
- ✅ **User Dashboard** - Personalized stats and activity summary
- ✅ **Pagination** - Efficient product browsing with page navigation
- ✅ **Responsive Design** - Mobile-first, works perfectly on all devices

### Pages Included
- Home (Hero, Featured Products, New Arrivals, Promotional Banner)
- Shop (Full catalog with search, filter, sort, and pagination)
- Product Details (Individual product view)
- Categories (Browse by category with product counts)
- Shopping Cart (Review and checkout)
- Wishlist (Saved items)
- User Dashboard (Personal stats)
- About Us (Company story and values)
- Contact (Form with WhatsApp integration + Google Maps)
- FAQ (Accordion-style questions)
- Privacy Policy
- Terms & Conditions
- 404 Error Page

---

## 🚀 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS variables and animations
- **Bootstrap 5.3** - Responsive grid and components
- **Bootstrap Icons** - Beautiful, scalable icons
- **Vanilla JavaScript (ES6+)** - No frameworks, pure JS
- **LocalStorage API** - Client-side data persistence
- **Fetch API** - Load product data from JSON
- **URLSearchParams** - Handle query parameters for deep linking

---

## 📁 Project Structure


hazzi-ecommerce/
│
├── css/
│ ├── style.css # Main custom styles
│ └── responsive.css # Mobile and tablet media queries
│
├── js/
│ ├── config.js # ⚙️ Central configuration (edit this!)
│ ├── app.js # Core app logic and data fetching
│ ├── storage.js # LocalStorage management
│ ├── products.js # Product card rendering
│ ├── product-details.js # Single product view
│ ├── cart.js # Shopping cart logic
│ ├── wishlist.js # Wishlist functionality
│ ├── dashboard.js # User dashboard
│ ├── search.js # Search and pagination
│ ├── filter.js # Category and sort filters
│ ├── categories.js # Categories page
│ ├── contact.js # Contact form handler
│ └── whatsapp.js # WhatsApp checkout integration
│
├── data/
│ └── products.json # Product database (add your products here)
│
├── images/
│ └── (Your product images and logo go here)
│
├── pages/
│ ├── products.html # Shop page
│ ├── product-details.html # Single product page
│ ├── categories.html # Categories page
│ ├── cart.html # Shopping cart
│ ├── wishlist.html # Wishlist
│ ├── dashboard.html # User dashboard
│ ├── about.html # About us
│ ├── contact.html # Contact page
│ ├── faq.html # FAQ
│ ├── privacy.html # Privacy policy
│ └── terms.html # Terms & conditions
│
├── index.html # Home page
├── 404.html # Custom 404 error page
└── README.md # This file



1234567891011121314
Step 2: Run a Local Server
Option A: VS Code Live Server (Recommended)
Install the "Live Server" extension in VS Code
Right-click index.html → "Open with Live Server"
The site opens at http://127.0.0.1:5500
Option B: Python
bash
1
Then visit http://localhost:8000
Option C: Node.js
bash
1
Step 3: Customize for Your Business
Open js/config.js and update these values:
javascript
12345678910
Step 4: Add Your Products
Edit data/products.json and add your products:
json
1234567891011121314

Step 5: Add Product Images
Place your product images in the /images folder and update the image paths in products.json.
🎨 Customization Guide
Change Colors
Edit the CSS variables in css/style.css:
css
12345
Adjust Products Per Page
In js/search.js, change:
javascript
1
Modify WhatsApp Message Format
Edit js/whatsapp.js → processOrder() function to customize the message template.
🌐 Deployment
This is a static website, so deployment is simple and free!
Option 1: Netlify (Easiest)
Go to netlify.com and sign up
Drag and drop your entire hazzi-ecommerce folder
Your site is live instantly! (e.g., hazzistore.netlify.app)
Connect a custom domain if needed
Option 2: GitHub Pages
Push your code to a GitHub repository
Go to Settings → Pages
Select the main branch as source
Your site will be live at yourusername.github.io/hazzi-ecommerce
Option 3: Traditional Hosting (cPanel)
Upload all files to your public_html folder via FTP or File Manager
Ensure the folder structure is maintained
Your site will be live at your domain
📊 Performance & Scalability
Current Capacity
1 - 300 products: ✅ Works perfectly
300 - 1,000 products: ✅ Good (pagination included)
1,000 - 5,000 products: ⚠️ Requires optimization (split JSON files)
5,000+ products: 🛑 Migrate to backend (Laravel, Node.js, etc.)
Performance Features
Lazy loading images
Optimized JavaScript modules
CSS animations (GPU-accelerated)
Minimal external dependencies
Efficient LocalStorage usage
🔮 Future Enhancements
This project is designed to be easily extended. Potential additions:
Product reviews and ratings system
Coupon/discount codes
Email newsletter integration (Mailchimp)
Product image gallery with multiple images
Size/color variants
Advanced analytics dashboard
Backend integration (API endpoints)
Progressive Web App (PWA) support
Multi-language support
🤝 Contributing
This is a portfolio project, but feel free to fork it and customize for your own use!
If you find bugs or have suggestions, please open an issue.
📄 License
This project is open source and available under the MIT License.
👨‍💻 Author
Alli Olaonipekun Oladipupo (Izzudeen - Abu Zaydah)
Tech Freelancer | Web Developer | Data Analyst
🌐 Company: Hazionetechnologies
📧 Email: support@hazzistore.com
💼 LinkedIn: Your LinkedIn Profile
🐦 Twitter: @yourhandle
🙏 Acknowledgments
Bootstrap - UI framework
Bootstrap Icons - Icon library
Google Fonts - Typography
Picsum Photos - Placeholder images
📞 Support
If you need help customizing this project for your business or want to hire me for a similar project, feel free to reach out via WhatsApp or email!
Built with ❤️ and ☕ in Badagry, Lagos, Nigeria
© 2026 Hazionetechnologies. All rights reserved.





---

## 🛠️ Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- A code editor (VS Code recommended)
- A local web server (to avoid CORS issues with fetch API)

### Step 1: Clone or Download
```bash
git clone https://github.com/yourusername/hazzi-ecommerce.git
cd hazzi-ecommerce




Step 2: Run a Local Server
Option A: VS Code Live Server (Recommended)
Install the "Live Server" extension in VS Code
Right-click index.html → "Open with Live Server"
The site opens at http://127.0.0.1:5500
Option B: Python

python -m http.server 8000

Then visit http://localhost:8000
Option C: Node.js

npx http-server



Step 3: Customize for Your Business
Open js/config.js and update these values:

const SITE_CONFIG = {
    businessName: "Your Store Name",
    logo: "images/your-logo.png",
    phone: "+234 800 000 0000",
    whatsapp: "2348000000000",  // Without + or spaces
    email: "your@email.com",
    address: "Your Business Address",
    currencySymbol: "₦",
    // ... more settings
};


Step 4: Add Your Products
Edit data/products.json and add your products:

{
  "id": 101,
  "name": "Your Product Name",
  "category": "Electronics",
  "description": "Product description here...",
  "price": 25000,
  "oldPrice": 35000,
  "image": "images/product-image.jpg",
  "badge": "Sale",
  "rating": 4.8,
  "stock": 15,
  "featured": true,
  "newArrival": true
}


Step 5: Add Product Images
Place your product images in the /images folder and update the image paths in products.json.
🎨 Customization Guide
Change Colors
Edit the CSS variables in css/style.css:


:root {
    --site-primary: #0d6efd;    /* Main brand color */
    --site-secondary: #6c757d;  /* Secondary color */
    --site-accent: #ffc107;     /* Accent/highlight color */
}

Adjust Products Per Page
In js/search.js, change:

itemsPerPage: 8,  // Change this number



Modify WhatsApp Message Format
Edit js/whatsapp.js → processOrder() function to customize the message template.
🌐 Deployment
This is a static website, so deployment is simple and free!
Option 1: Netlify (Easiest)
Go to netlify.com and sign up
Drag and drop your entire hazzi-ecommerce folder
Your site is live instantly! (e.g., hazzistore.netlify.app)
Connect a custom domain if needed
Option 2: GitHub Pages
Push your code to a GitHub repository
Go to Settings → Pages
Select the main branch as source
Your site will be live at yourusername.github.io/hazzi-ecommerce
Option 3: Traditional Hosting (cPanel)
Upload all files to your public_html folder via FTP or File Manager
Ensure the folder structure is maintained
Your site will be live at your domain
📊 Performance & Scalability
Current Capacity
1 - 300 products: ✅ Works perfectly
300 - 1,000 products: ✅ Good (pagination included)
1,000 - 5,000 products: ⚠️ Requires optimization (split JSON files)
5,000+ products: 🛑 Migrate to backend (Laravel, Node.js, etc.)
Performance Features
Lazy loading images
Optimized JavaScript modules
CSS animations (GPU-accelerated)
Minimal external dependencies
Efficient LocalStorage usage
🔮 Future Enhancements
This project is designed to be easily extended. Potential additions:
Product reviews and ratings system
Coupon/discount codes
Email newsletter integration (Mailchimp)
Product image gallery with multiple images
Size/color variants
Advanced analytics dashboard
Backend integration (API endpoints)
Progressive Web App (PWA) support
Multi-language support
🤝 Contributing
This is a portfolio project, but feel free to fork it and customize for your own use!
If you find bugs or have suggestions, please open an issue.
📄 License
This project is open source and available under the MIT License.
👨‍💻 Author
Alli Olaonipekun Oladipupo (Izzudeen - Abu Zaydah)
Tech Freelancer | Web Developer | Data Analyst
🌐 Company: Hazionetechnologies
📧 Email: support@hazzistore.com
💼 LinkedIn: Your LinkedIn Profile
🐦 Twitter: @yourhandle
🙏 Acknowledgments
Bootstrap - UI framework
Bootstrap Icons - Icon library
Google Fonts - Typography
Picsum Photos - Placeholder images
📞 Support
If you need help customizing this project for your business or want to hire me for a similar project, feel free to reach out via WhatsApp or email!
Built with ❤️ and ☕ in Badagry, Lagos, Nigeria
© 2026 Hazionetechnologies. All rights reserved.
