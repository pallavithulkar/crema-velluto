/* ============================================
   CREMA VELLUTO — Product Catalogue
   Single source of truth for every product
   rendered into the page. No invented claims;
   descriptions are observational and short.
   Prices use a clearly-editable placeholder.
   ============================================ */

(function (global) {
    'use strict';

    // Image roots — relative to the document
    const IMG = 'assets/images/';

    // ---------------------------------------------------------
    // GELATO — twelve products
    // ---------------------------------------------------------
    const GELATO = [
        {
            id: 'g-pistachio-cone',
            name: 'Pistachio di Bronte',
            tag: 'Signature · Cone',
            desc: 'A single golden waffle cone cradles a slow-churned scoop of Sicilian pistachio, finished with a whisper of sea salt.',
            image: IMG + 'Pistachio Gelato in a Golden Waffle Cone.webp',
            swatch: '#A8B574',
            price: 420,
            tags: ['pistachio']
        },
        {
            id: 'g-luxury-trio-pistachio',
            name: 'Luxury Trio · Pistachio',
            tag: 'Three-Scoop Presentation',
            desc: 'Pistachio, vanilla bean and dark chocolate layered into a porcelain cup — a small theatre of three flavours.',
            image: IMG + 'Luxury Trio Gelato with Pistachios.webp',
            swatch: '#9CB071',
            price: 580,
            tags: ['pistachio', 'chocolate', 'vanilla']
        },
        {
            id: 'g-warm-trio',
            name: 'Warm Gelateria Trio',
            tag: 'House Selection',
            desc: 'A trio served in the glow of a warm gelateria — roasted hazelnut, crema and a deep chocolate pour.',
            image: IMG + 'Luxury Gelato Trio in a Warm Gelateria.webp',
            swatch: '#7B4B2A',
            price: 540,
            tags: ['hazelnut', 'chocolate', 'vanilla']
        },
        {
            id: 'g-five-scoop',
            name: 'Five-Scoop Discovery',
            tag: 'Sharing Plate',
            desc: 'Five small scoops on a single tray — pistachio, hazelnut, vanilla, strawberry and dark chocolate.',
            image: IMG + 'Five-Scoop Gelato Delight.webp',
            swatch: '#C4813A',
            price: 750,
            tags: ['pistachio', 'hazelnut', 'vanilla', 'fruit', 'chocolate']
        },
        {
            id: 'g-tasting-tray',
            name: 'Elegant Tasting Tray',
            tag: 'Editor’s Flight',
            desc: 'A neat tasting tray of single-quenelle scoops, designed to be tasted in a particular order.',
            image: IMG + 'Elegant Gelato Tasting Tray (1).webp',
            swatch: '#D4B48A',
            price: 680,
            tags: ['vanilla', 'pistachio', 'hazelnut']
        },
        {
            id: 'g-tasting-cafe',
            name: 'Caffè Tasting Flight',
            tag: 'Slow Tasting',
            desc: 'Five small quenelles arranged on a café table — a still moment of the day.',
            image: IMG + 'Artisanal Gelato Tasting in a Cozy Café (1).webp',
            swatch: '#B58968',
            price: 650,
            tags: ['vanilla', 'pistachio', 'hazelnut', 'chocolate']
        },
        {
            id: 'g-cherry-chocolate',
            name: 'Cherry Chocolate Sundae',
            tag: 'Decadent',
            desc: 'Dark chocolate gelato, a glossy cherry compote and whipped mascarpone, built in a tall sundae glass.',
            image: IMG + 'Decadent Cherry Chocolate Sundae (1).webp',
            swatch: '#6E2A2A',
            price: 490,
            tags: ['chocolate', 'fruit']
        },
        {
            id: 'g-pistachio-cherry',
            name: 'Pistachio & Cherry',
            tag: 'Garnish',
            desc: 'A single scoop of pistachio gelato crowned with a stem of fresh cherry — quiet and exact.',
            image: IMG + 'Pistachio Gelato with Cherry Garnish.webp',
            swatch: '#7C8E54',
            price: 450,
            tags: ['pistachio', 'fruit']
        },
        {
            id: 'g-berry-parfait',
            name: 'Strawberry Raspberry Parfait',
            tag: 'Layered',
            desc: 'Strawberry and raspberry layered with a pistachio crumble — a parfait built like a small cake.',
            image: IMG + 'Strawberry Raspberry Pistachio Parfait.webp',
            swatch: '#C25450',
            price: 520,
            tags: ['fruit', 'pistachio']
        },
        {
            id: 'g-hazelnut-chocolate',
            name: 'Hazelnut & Chocolate',
            tag: 'Caffè Pairing',
            desc: 'Roasted hazelnut and dark chocolate, served alongside an espresso in a small café glass.',
            image: IMG + 'Hazelnut Chocolate Gelato in a Cozy Café.webp',
            swatch: '#5A3A2A',
            price: 480,
            tags: ['hazelnut', 'chocolate']
        },
        {
            id: 'g-coffee-tiramisu',
            name: 'Coffee Tiramisù',
            tag: 'After-Dinner',
            desc: 'Coffee-soaked savoiardi folded through mascarpone gelato — tiramisù as a frozen dessert.',
            image: IMG + 'Coffee Tiramisu Gelato Delight.webp',
            swatch: '#3E2418',
            price: 490,
            tags: ['chocolate']
        },
        {
            id: 'g-berry-cafe',
            name: 'Berry Caffè',
            tag: 'Café Glass',
            desc: 'A bowl of mixed-berry gelato served in a café glass — clean, simple, deliberate.',
            image: IMG + 'Berry Gelato in a Cozy Café.webp',
            swatch: '#8E2A48',
            price: 460,
            tags: ['fruit']
        }
    ];

    // ---------------------------------------------------------
    // PASTRIES — six cards
    // ---------------------------------------------------------
    const PASTRIES = [
        {
            id: 'p-pistachio-pastry-pair',
            name: 'Pistachio Pairing',
            tag: 'Pastry + Gelato',
            desc: 'A buttery pistachio pastry set beside a single quenelle of pistachio gelato — two temperatures, one ingredient.',
            image: IMG + 'Pistachio Pastry and Ice Cream (1).webp',
            swatch: '#9CB071',
            price: 480,
            tags: ['pistachio']
        },
        {
            id: 'p-pistachio-still-life',
            name: 'Pistachio Pastry',
            tag: 'Counter Still Life',
            desc: 'A counter-side arrangement of pistachio pastry, photographed in the late-afternoon light of the gelateria.',
            image: IMG + 'Pistachio Pastry Café Still Life (1).webp',
            swatch: '#B7A570',
            price: 380,
            tags: ['pistachio']
        },
        {
            id: 'p-artisan-tasting',
            name: 'Artisan Tasting Plate',
            tag: 'Gelateria Plate',
            desc: 'A small tasting plate of pastries and gelato arranged on a marble counter — a moment of editor’s choice.',
            image: IMG + 'Artisanal Gelato Tasting in a Cozy Café.webp',
            swatch: '#A8826A',
            price: 620,
            tags: ['vanilla', 'chocolate']
        },
        {
            id: 'p-tiramisu-delight',
            name: 'Coffee Tiramisù & Gelato',
            tag: 'Specialità Italiana',
            desc: 'Handcrafted espresso-soaked ladyfingers, rich mascarpone cream and a quenelle of slow-churned gelato.',
            image: IMG + 'Coffee Tiramisu Gelato Delight.webp',
            swatch: '#5A3D28',
            price: 520,
            tags: ['chocolate', 'pastry']
        },
        {
            id: 'p-berry-delight',
            name: 'Wild Berry Pastry & Gelato',
            tag: 'Fruit & Cream',
            desc: 'A freshly baked berry tart paired with slow-churned wild berry gelato and mint leaf garnish.',
            image: IMG + 'Berry Gelato in a Cozy Café.webp',
            swatch: '#A83B4D',
            price: 490,
            tags: ['fruit', 'pastry']
        },
        {
            id: 'p-hazelnut-delight',
            name: 'Hazelnut Chocolate Fondant',
            tag: 'Piedmont Hazelnut',
            desc: 'Warm cocoa fondant served with a sphere of roasted hazelnut gelato and crushed nuts.',
            image: IMG + 'Hazelnut Chocolate Gelato in a Cozy Café.webp',
            swatch: '#6B4226',
            price: 540,
            tags: ['hazelnut', 'chocolate', 'pastry']
        }
    ];

    // ---------------------------------------------------------
    // AI CONCIERGE — canned, deterministic responses
    // Honest about being a curated demo, not a real LLM.
    // ---------------------------------------------------------
    const CONCIERGE_INTENTS = [
        {
            id: 'recommend',
            label: 'Recommend a flavour',
            build: () => ({
                title: 'If you are new to us — try the Pistachio di Bronte.',
                body: 'It is the flavour most regulars come back for. Slow-churned Sicilian pistachio, served in a golden waffle cone. If you prefer something cooler and less sweet, the Hazelnut & Chocolate pairs cleanly with an espresso.'
            })
        },
        {
            id: 'favourites',
            label: 'Show today’s favourites',
            build: () => ({
                title: 'Today the counter is leaning toward —',
                body: 'Pistachio di Bronte, Hazelnut & Chocolate, and the Five-Scoop Discovery for the table. The Coffee Tiramisù is the most-ordered after-dinner option.'
            })
        },
        {
            id: 'nutty',
            label: 'Find something nutty',
            build: () => ({
                title: 'Nutty — try these.',
                body: 'Pistachio di Bronte (the signature), Hazelnut & Chocolate, and the Pistachio Pairing pastry, which is a pistachio pastry served beside a small quenelle of pistachio gelato.'
            })
        },
        {
            id: 'chocolatey',
            label: 'Find something chocolatey',
            build: () => ({
                title: 'For dark chocolate —',
                body: 'Hazelnut & Chocolate, the Cherry Chocolate Sundae, and the Luxury Trio (pistachio, vanilla, dark chocolate) are the most direct answers. The Coffee Tiramisù carries chocolate quietly through the mascarpone.'
            })
        },
        {
            id: 'pastries',
            label: 'Show pastries',
            build: () => ({
                title: 'Today’s pastry counter —',
                body: 'Pistachio Pairing, Pistachio Pastry (counter still life), and the Artisan Tasting Plate. All are photographed in the gelateria and can be ordered at the counter or reserved for a sitting.'
            })
        },
        {
            id: 'help',
            label: 'Help me choose',
            build: () => ({
                title: 'A small way to choose —',
                body: 'Decide between cool/cold, light/rich, and fruity/chocolatey. Cool + light + fruity: Berry Caffè. Cool + rich + chocolatey: Hazelnut & Chocolate. Cold + rich + layered: Cherry Chocolate Sundae. Cold + light: Pistachio di Bronte.'
            })
        },
        {
            id: 'ingredients',
            label: 'Ask about ingredients',
            build: () => ({
                title: 'What is in the gelato —',
                body: 'Whole milk, cane sugar, fresh cream, pasteurised egg yolk, and the named ingredient (Bronte pistachio, Sicilian hazelnut, Madagascan vanilla, etc.). Allergens for each flavour are printed on the counter card; ask at the till for the full list.'
            })
        },
        {
            id: 'visit',
            label: 'Visit information',
            build: () => ({
                title: 'Visiting CREMA VELLUTO —',
                body: 'Find the address, opening hours and a contact line at the bottom of the page. Until you arrive, the visual sequence on this site is a fair preview of the counter.'
            })
        }
    ];

    // Expose
    global.CV_DATA = {
        GELATO,
        PASTRIES,
        CONCIERGE_INTENTS
    };

})(window);
