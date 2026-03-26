# NOCTURNE — Streetwear E-Commerce

A frontend-only React e-commerce site for a local Manila streetwear brand.
Dark industrial aesthetic, fully responsive.

## Tech Stack

- React 18
- React Router v6
- Vanilla CSS (no CSS framework — all custom)
- Google Fonts: Bebas Neue, Barlow Condensed, Barlow

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, Cart drawer
│   ├── sections/        # Page sections (Hero, FeaturedProducts, etc.)
│   └── ui/              # Reusable UI pieces (ProductCard)
├── data/
│   └── index.js         # All fake product & brand data
├── hooks/
│   └── useCart.js       # Cart state via Context + useReducer
├── pages/
│   ├── HomePage.jsx
│   ├── ShopPage.jsx
│   ├── ProductPage.jsx
│   ├── CollectionsPage.jsx
│   ├── AboutPage.jsx
│   └── NotFoundPage.jsx
└── styles/
    └── globals.css      # CSS variables, reset, base styles
```

## Features

- Browse all products with category filters + sorting
- Product detail page with size/color selection
- Cart drawer with qty management
- Lookbook / Collections page
- About page
- Responsive mobile layout
- Animated marquee ticker
- Slide-in cart drawer
- Mobile hamburger menu

## Customization

- Edit `src/data/index.js` to change brand name, products, pricing, categories
- Colors live in `src/styles/globals.css` under `:root`
- All prices in Philippine Peso (₱)
