# CREMA VELLUTO — Luxury Italian Gelateria & Pastry Atelier

> *"Crafted slowly. Savoured forever."*

A cinematic, editorial web application for a premier Italian gelateria and artisan pastry counter. Built with semantic HTML5, custom CSS design tokens, and modular ES6+ JavaScript.

---

## Live Demo & Repository

- **Live Site (GitHub Pages):** [https://pallavithulkar.github.io/crema-velluto/](https://pallavithulkar.github.io/crema-velluto/)
- **Live Site (Netlify):** [https://dynamic-eclair-557764.netlify.app/](https://dynamic-eclair-557764.netlify.app/)
- **GitHub Repository:** [https://github.com/pallavithulkar/crema-velluto](https://github.com/pallavithulkar/crema-velluto)

---

## Problem Statement

Artisan food and hospitality brands often rely on generic templates that fail to convey craft, ingredient provenance, and tactile atmosphere while still offering fast browsing, filtering, and ordering on both desktop and mobile viewports. **CREMA VELLUTO** pairs filmic dark-espresso editorial storytelling with an interactive flavour catalogue, persistent cart (`cv_cart_v1`), and an accessible mobile-first experience.

---

## Key Features

- **Artisan Gelato & Pastry Catalogue** — 18 curated items (12 gelato flavours, 6 pastries) rendered from a single source of truth (`js/products.js`) with tasting notes, WebP photography, and INR pricing (`₹380` – `₹750`).
- **Interactive Flavour Filtering** — Filter by *All*, *Pistachio*, *Chocolate*, *Vanilla*, *Hazelnut*, *Fruit*, and *Pastry* with live DOM updates.
- **Exploded Assembly Showcase** — Auto-playing exploded sundae video framed by responsive ingredient badges (*Crisp Wafer*, *Roasted Nuts*, *Mascarpone Cream*, *Dark Chocolate*, *Fresh Fruit*).
- **Persistent Cart & Checkout Modal** — Add, increment/decrement, and remove items with `localStorage` persistence (`cv_cart_v1`), real-time subtotal calculation, and an order confirmation modal generating `#CV-XXXXX` receipts.
- **Curated AI Concierge Drawer** — Deterministic intent-based flavour and ingredient guide (`CONCIERGE_INTENTS`), focus-trapped and keyboard-accessible (`Escape` to close).
- **Reading Progress & Sticky Header** — Top scroll-depth progress bar and `Headroom.js` auto-hiding navigation.

---

## Technology Stack

- **Core:** HTML5, Vanilla CSS3 (Custom Properties & Design Tokens), ES6+ JavaScript
- **Typography:** `Cormorant Garamond`, `Playfair Display`, `Inter` (Google Fonts)
- **Libraries:** `Headroom.js` v0.12.0 (CDN)
- **Media:** Optimized WebP imagery (92% size reduction from source PNGs) + MP4 video

---

## Project Architecture

```text
CREMA VELLUTO/
├── assets/
│   ├── images/          # 17 optimized WebP food & gelateria photographs
│   └── videos/          # Hero & exploded assembly MP4 videos
├── css/
│   └── style.css        # Design tokens, layout, drawers, responsive breakpoints
├── js/
│   ├── main.js          # Headroom, cart, checkout modal, AI concierge, filters
│   └── products.js      # Catalogue data & deterministic concierge intents
├── favicon.svg          # Brand mark favicon
├── index.html           # Semantic HTML5 structure
└── README.md            # Project documentation
```

---

## Local Setup

No build step or Node.js dependencies are required.

```bash
git clone https://github.com/pallavithulkar/crema-velluto.git
cd crema-velluto
python -m http.server 3000
```

Open `http://localhost:3000` in your browser.

---

## Known Limitations

- **Client-Side Cart & Checkout:** Cart state (`cv_cart_v1`) and order confirmation (`#CV-XXXXX`) run entirely in the browser via `localStorage` without a backend order API or payment gateway.
- **Deterministic AI Concierge:** The AI Concierge drawer serves curated, pre-authored responses (`CONCIERGE_INTENTS` in `js/products.js`) rather than calling a live LLM API.
- **Static Editorial Content:** Storefront address, hours, and contact details are showcase copy for the fictional Milano gelateria.

---

## License

Designed and developed for **CREMA VELLUTO — Gelateria Italiana**. All rights reserved.
