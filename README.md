# PlayLand Toy Store

PlayLand is a colorful, responsive toy-store storefront built with HTML, CSS, and vanilla JavaScript. It presents age-appropriate toys for children from 0 to 13+ years, with a shopping experience designed for both kids and parents.

## Preview
<img src="./assets/kids-toys1.png">
<img src="./assets/kids-toys2.png">
<img src="./assets/kids-toys3.png">
<img src="./assets/kids-toys4.png">
<img src="./assets/kids-toys5.png">
<img src="./assets/kids-toys6.png">
<img src="./assets/kids-toys7.png">

## Demo
[▶️ Demo](assets/kids-toys.mp4)

## Features

- Browse toys by category, age group, search term, or sort order
- View product ratings, descriptions, specifications, materials, safety notes, and stock
- Add products to a shopping cart with quantity controls
- Save products to a wishlist
- Open quick-view and full product-details dialogs
- Apply deal and promotional pricing
- Complete a client-side checkout flow with order confirmation
- Responsive desktop and mobile navigation
- Flash-sale countdown and testimonial slider

## Run Locally

### Prerequisites

- Node.js 18 or newer
- npm

### Install and start the development server

```bash
npm install
npm run dev
```

Open the URL shown by Vite. The configured development port is `3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |

## Project Structure

```text
index.html       Storefront markup and page sections
css/             Storefront styles and responsive rules
js/              Product data, cart, filters, wishlist, and UI behavior
assets/          Local project assets
src/             React/Vite scaffold files
```

The current storefront is implemented through `index.html`, `css/`, and `js/`. The files in `src/` are the project’s React scaffold and are not yet connected to the storefront UI.

## Notes

- Product data and cart state are handled in the browser; there is no backend or real payment processing.
- Product imagery is loaded from external Unsplash URLs, so an internet connection may be required for all images to display.
- Checkout validation is client-side and intended for demonstration purposes only.
