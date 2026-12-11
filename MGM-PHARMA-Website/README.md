# MGM PHARMA – Pharmacy Management System

A browser-based demonstration pharmacy management application built with HTML, CSS, and Vanilla JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Sign in using one of the demo accounts below.

You can also use VS Code with the Live Server extension and open `index.html`.

## Demo accounts
- Administrator: `admin` / `admin123`
- Staff: `staff` / `staff123`

Change the demo passwords before entering any non-demo information.

## Included modules
Dashboard, products, categories, inventory and stock movements, POS checkout, printable receipts, sales history, reports, suppliers, notifications, user management, activity logs, settings, JSON backup and restore.

## Important limitations
This is a frontend demonstration. LocalStorage data is stored only in the current browser profile and is not shared between computers or users. Passwords are stored in browser storage and are not securely hashed. Client-side role checks can be bypassed by a technically capable user. Do not use this version for real pharmacy operations, sensitive patient data, prescription processing, or regulated transactions. A production system requires a secure backend, database, server-side authorization, audit controls, and compliance review.

The sample product list and transactions are for demonstration only. No prescription or clinical suitability decision is made by this software.

## Product images

Product images are stored in `images/product/`. The demo products use the matching files below:

- `images/product/Paracetamol.jpg`
- `images/product/Amoxcillin.jpg`
- `images/product/Enervon.jpg`

The included images are mapped to matching demo products and appear on the Products, Inventory, and Point of Sale pages, and in the product details modal. Products without a matching image show the default placeholder. When an image file is missing, a default pharmacy placeholder is shown instead of a broken image.

### Uploading product images

Administrators can upload or replace a product image from the Edit product / Add product form on the Products page. Uploaded images are saved using the product's exact name and shown everywhere the product appears. Supported formats: JPG, JPEG, PNG, WEBP. Maximum file size: 2MB.

Note: this is a frontend demo. Uploaded images are stored in the browser's LocalStorage along with the rest of the MGM PHARMA data and are not persisted on a server.
