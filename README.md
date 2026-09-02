# 🍨 CREMA VELLUTO — Luxury Italian Gelateria & Pastry Atelier

> *"Crafted slowly. Savoured forever."*

Welcome to **CREMA VELLUTO**, a high-end, editorial web application for a premier Italian gelateria and artisan pastry counter. Designed with filmic luxury aesthetics, high-contrast dark espresso typography, rich gold accents, and seamless interactive UX.

---

## 🌟 Live Demo & Repository

- **GitHub Repository**: [https://github.com/pallavithulkar/crema-velluto](https://github.com/pallavithulkar/crema-velluto)
- **Local Dev Server**: `http://localhost:3000`
- deploy link- https://dynamic-eclair-557764.netlify.app/

---

## ✨ Key Features & Experience

- 🍦 **Artisan Gelato & Pastry Catalogue**  
  High-contrast product cards displaying high-definition food photography, observational tasting notes, category tags, and real pricing (`₹ 380` – `₹ 750`).

- 🏷️ **Interactive Flavour Filter Navigation**  
  Filter the collection by flavour profiles (*All*, *Pistachio*, *Chocolate*, *Vanilla*, *Hazelnut*, *Fruit*, *Seasonal*) with a sleek animated sliding gold underline indicator.

- 🎥 **Exploded Assembly View**  
  A full-bleed video showcase depicting the 3D deconstruction of an artisan gelato sundae, flanked by floating golden ingredient badges (*Pistachio Gelato*, *Crisp Wafer*, *Roasted Nuts*, *Mascarpone Cream*).

- 🛒 **Full Shopping Cart & Dynamic Subtotal**  
  Real-time item quantity increment/decrement, item removal, persistent state management, and real-time subtotal calculation in Indian Rupees (`₹`).

- 🎉 **Order Confirmation Checkout Modal**  
  A custom animated order modal featuring:
  - Golden checkmark success animation
  - Random Order ID generation (e.g., `#CV-84920`)
  - Estimated delivery timeline (25–35 mins)
  - Itemized receipt breakdown and total paid calculation

- 🤖 **Interactive AI Concierge Drawer**  
  An embedded assistant providing deterministic flavour recommendations, ingredient origins (e.g., *Bronte Pistachio*, *Piedmont Hazelnut*), and dietary pairings.

- 📊 **Reading Scroll Progress Bar**  
  A top-mounted luxury golden progress indicator tracking real-time scroll depth down the page.

- 📱 **Responsive & Accessible UX**  
  Fully responsive layout supporting desktop, tablet, and mobile viewpoints, built with `Headroom.js` auto-hiding sticky header and high-contrast typography.

---

## 🛠️ Technology Stack

- **Frontend Core**: HTML5, Vanilla CSS3 (Custom Properties & Design Tokens), Modern ES6+ JavaScript
- **Fonts**: `Cormorant Garamond` (Editorial Serif), `Inter` (Minimal Sans-Serif), `Playfair Display`
- **Utility Libraries**: `Headroom.js` v0.12.0 (Header scroll behavior)
- **Media**: Custom high-resolution gelato photography and MP4 video renders

---

## 📂 Project Architecture

```
CREMA VELLUTO/
├── assets/
│   ├── images/         # High-resolution food & gelateria imagery
│   └── videos/         # Hero background & exploded assembly video
├── css/
│   └── style.css       # Unified design system & high-contrast tokens
├── js/
│   ├── main.js         # Core application logic, cart, modal, scroll progress
│   └── products.js     # Single source of truth for catalogue data
├── index.html          # Semantic HTML5 page structure
├── prompt.md           # Master design manifesto & specifications
├── .gitignore          # Version control ignore rules
└── README.md           # Project documentation
```

---

## 🚀 Quick Start / Local Setup

No build step or Node.js dependencies are required! You can run the app directly using any static HTTP server.

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/pallavithulkar/crema-velluto.git
   cd crema-velluto
   ```

2. **Launch Local HTTP Server**:
   Using Python 3:
   ```bash
   python -m http.server 3000
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000` in Google Chrome or Microsoft Edge.

---

## 🎨 Color Palette & Typography

| Element | Color Code | Role |
| :--- | :--- | :--- |
| **Dark Espresso** | `#120803` / `#190D06` | Primary background & high-contrast dark text |
| **Warm Cream / Ivory** | `#F5EDE2` / `#F5E8D6` | Secondary surfaces & crisp body text |
| **Bright Gold** | `#FFD700` | High-visibility labels, prices, & active indicators |
| **Caramel Bronze** | `#D4A853` | Accent borders & primary buttons |

---

## 📄 License

Designed and developed for **CREMA VELLUTO — Gelateria Italiana**. All rights reserved.
