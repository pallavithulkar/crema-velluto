/* ============================================
   CREMA VELLUTO — main.js
   Handles all interaction:
   - Scroll-controlled exploded video (hero is plain autoplay)
   - Horizontal scroll (left + right tracks)
   - Scroll reveal animations
   - Cart drawer + localStorage
   - AI Concierge panel
   - Mobile menu
   - Reduced-motion guard
   ============================================ */

(function () {
    'use strict';

    // ──────────────────────────────────────────────
    // 0.  Reduced motion
    // ──────────────────────────────────────────────
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // ──────────────────────────────────────────────
    // 1.  HEADROOM.js — sticky header
    // ──────────────────────────────────────────────
    const header = document.querySelector('.site-header');
    if (header && typeof Headroom !== 'undefined') {
        const headroom = new Headroom(header, {
            offset: 80,
            tolerance: { up: 8, down: 15 },
            classes: {
                initial: 'headroom',
                pinned: 'headroom--pinned',
                unpinned: 'headroom--unpinned',
                top: 'headroom--top',
                'not-top': 'headroom--scrolled',
                bottom: 'headroom--bottom',
                notBottom: 'headroom--not-bottom'
            },
            onPin: function () {
                header.style.transition = 'none';
                requestAnimationFrame(() => { header.style.transition = ''; });
            },
            onTop: function () { header.classList.remove('headroom--scrolled'); },
            notTop: function () { header.classList.add('headroom--scrolled'); }
        });
        headroom.init();
    }

    // ──────────────────────────────────────────────
    // 2.  FOOTER YEAR & SCROLL PROGRESS BAR
    // ──────────────────────────────────────────────
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const totalH = document.documentElement.scrollHeight - window.innerHeight;
            if (totalH > 0) {
                const pct = (window.scrollY / totalH) * 100;
                progressBar.style.width = Math.min(100, Math.max(0, pct)) + '%';
            }
        }, { passive: true });
    }

    // ──────────────────────────────────────────────
    // 3.  SMOOTH SCROLL with fixed-header offset
    // ──────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offset = 88; // matches header height
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            // Close mobile menu if open
            closeMobileMenu();
            // Close cart if open
            closeCart();
            // Close AI panel if open
            closeAIPanel();
        });
    });

    // ──────────────────────────────────────────────
    // 4.  MOBILE MENU
    // ──────────────────────────────────────────────
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    function openMobileMenu() {
        mobileMenu.classList.add('is-open');
        mobileMenu.setAttribute('aria-hidden', 'false');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('is-locked');
        // Focus first link
        const first = mobileMenu.querySelector('a, button');
        if (first) first.focus();
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('is-locked');
        hamburger.focus();
    }

    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('is-open')) closeMobileMenu();
        else openMobileMenu();
    });

    // Mobile nav links close menu
    mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeMobileMenu);
    });

    // ──────────────────────────────────────────────
    // 5.  SCROLL REVEAL — Intersection Observer
    // ──────────────────────────────────────────────
    const revealSelectors = [
        '.section-title', '.section-label', '.section-intro',
        '.about-text p', '.craft-copy p',
        '.atmosphere-title', '.atmosphere-body', '.atmosphere-eyebrow',
        '.craft-img-wrap',
        '.about-visual-img', '.about-visual-caption',
        '.hs-header .section-label', '.hs-header .section-title'
    ].join(', ');

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        document.querySelectorAll(revealSelectors).forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });

        // Atmosphere parallax — background moves slower than foreground
        const atmosphereSection = document.querySelector('.atmosphere-section');
        const atmosphereBg = document.getElementById('atmosphere-bg');
        if (atmosphereSection && atmosphereBg) {
            let raf = null;
            let lastScrollY = -1;

            function updateParallax() {
                const sy = window.scrollY;
                if (sy === lastScrollY) return;
                lastScrollY = sy;

                const rect = atmosphereSection.getBoundingClientRect();
                // Only apply while the section is in or near the viewport
                if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;

                // offset = how far the section top has scrolled past the viewport top
                // positive = section is above the fold, negative = below
                const offset = rect.top;
                const speed = 0.28; // slower = parallax depth
                atmosphereBg.style.transform = `translateY(${offset * speed}px)`;
            }

            function onScroll() {
                if (raf) cancelAnimationFrame(raf);
                raf = requestAnimationFrame(updateParallax);
            }

            window.addEventListener('scroll', onScroll, { passive: true });
            updateParallax();
        }
    }

    // ──────────────────────────────────────────────
    // 6.  HERO VIDEO — normal autoplay background
    // ──────────────────────────────────────────────
    // The hero video is a normal autoplay/muted/loops/playsinline background.
    // Scrolling MUST NOT modify video.currentTime. No scrubber, no rAF
    // tied to scroll. The video plays continuously on its own timeline.
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.playsInline = true;
        heroVideo.loop = true;
        heroVideo.autoplay = true;
        // Best-effort play() to satisfy mobile autoplay heuristics.
        try { heroVideo.play().catch(() => {}); } catch (_) {}
    }

    // ──────────────────────────────────────────────
    // 7.  NORMAL GRID LAYOUT — No JS pinned horizontal scroll
    // ──────────────────────────────────────────────
    function initHorizontalSection(trackEl) {
        if (!trackEl) return;
        trackEl.style.transform = 'none';
    }

    initHorizontalSection(document.getElementById('gelato-track'));
    initHorizontalSection(document.getElementById('pastry-track'));

    // ──────────────────────────────────────────────
    // 8.  EXPLODED VIEW (Smooth Autoplay Background)
    // ──────────────────────────────────────────────
    const explodedVideo = document.getElementById('exploded-video');
    const ingredientLabels = document.querySelectorAll('.ingredient-label');

    function initExplodedView() {
        if (!explodedVideo) return;
        explodedVideo.muted = true;
        explodedVideo.loop = true;
        explodedVideo.autoplay = true;
        explodedVideo.playsInline = true;
        try { explodedVideo.play().catch(() => {}); } catch (_) {}
        ingredientLabels.forEach(label => label.classList.add('is-visible'));
    }

    initExplodedView();

    // On mobile: autoplay normally, no scroll scrub, show all labels
    if (explodedVideo) {
        if (window.innerWidth <= 768) {
            explodedVideo.muted = true;
            explodedVideo.playsInline = true;
            explodedVideo.loop = true;
            explodedVideo.autoplay = true;
            try { explodedVideo.play(); } catch (_) {}
            ingredientLabels.forEach(l => l.classList.add('is-visible'));
        } else {
            initExplodedView();
        }
    }

    // ──────────────────────────────────────────────
    // 9.  PRODUCT CARDS — rendered from CV_DATA
    // ──────────────────────────────────────────────
    function renderProductCard(product) {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.dataset.productId = product.id;
        card.dataset.tags = (product.tags || []).join(' ');
        card.innerHTML = `
            <img
                class="product-card-img"
                src="${product.image}"
                alt="${product.name} — ${product.tag}"
                loading="lazy"
                decoding="async"
            >
            <div class="product-card-body">
                <p class="product-card-tag">${product.tag}</p>
                <h3 class="product-card-name">${product.name}</h3>
                <p class="product-card-desc">${product.desc}</p>
                <div class="product-card-meta">
                    <span class="product-card-price">${product.price ? '₹' + product.price : ''}</span>
                    <button
                        class="product-add-btn"
                        data-id="${product.id}"
                        data-name="${product.name}"
                        data-tag="${product.tag}"
                        data-price="${product.price}"
                        data-image="${product.image}"
                        aria-label="Add ${product.name} to cart"
                    ><svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Add to Cart</button>
                </div>
            </div>
        `;
        return card;
    }

    function buildProductCards() {
        const gelatoTrack  = document.getElementById('gelato-track');
        const pastryTrack = document.getElementById('pastry-track');

        if (window.CV_DATA) {
            if (gelatoTrack) {
                CV_DATA.GELATO.forEach(p => {
                    gelatoTrack.appendChild(renderProductCard(p));
                });
            }
            if (pastryTrack) {
                CV_DATA.PASTRIES.forEach(p => {
                    pastryTrack.appendChild(renderProductCard(p));
                });
            }
        }

        // ADD TO CART — delegate
        document.addEventListener('click', e => {
            const btn = e.target.closest('.product-add-btn');
            if (!btn) return;
            e.preventDefault();
            const item = {
                id:    btn.dataset.id,
                name:  btn.dataset.name,
                tag:   btn.dataset.tag,
                price: btn.dataset.price,
                image: btn.dataset.image,
                qty:   1
            };
            cartAdd(item);
            openCart();
        });
    }

    // ──────────────────────────────────────────────
    // 10.  CART — state, localStorage, drawer
    // ──────────────────────────────────────────────
    const CART_KEY = 'cv_cart_v1';

    let cart = [];

    function cartLoad() {
        try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; }
        catch (_) { cart = []; }
    }
    function cartSave() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    function cartAdd(item) {
        const existing = cart.find(i => i.id === item.id);
        if (existing) { existing.qty++; }
        else { cart.push(Object.assign({}, item)); }
        cartSave();
        cartRender();
        updateCartCount();
    }

    function cartRemove(id) {
        cart = cart.filter(i => i.id !== id);
        cartSave();
        cartRender();
        updateCartCount();
    }

    function cartChangeQty(id, delta) {
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) { cartRemove(id); return; }
        cartSave();
        cartRender();
        updateCartCount();
    }

    function updateCartCount() {
        const el = document.getElementById('cart-count');
        if (!el) return;
        const total = cart.reduce((s, i) => s + i.qty, 0);
        el.textContent = total;
        el.classList.toggle('is-visible', total > 0);
    }

    function cartRender() {
        const itemsEl   = document.getElementById('cart-items');
        const emptyEl   = document.getElementById('cart-empty');
        const footerEl  = document.getElementById('cart-footer');
        const subtotalEl = document.getElementById('cart-subtotal');

        if (!itemsEl) return;

        if (cart.length === 0) {
            itemsEl.innerHTML = '';
            if (emptyEl) emptyEl.hidden = false;
            if (footerEl) footerEl.style.display = 'none';
            return;
        }

        if (emptyEl) emptyEl.hidden = true;
        if (footerEl) footerEl.style.display = '';

        itemsEl.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img
                    class="cart-item-img"
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                    decoding="async"
                >
                <div class="cart-item-body">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-tag">${item.tag}</p>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
                        <span class="cart-qty-value">${item.qty}</span>
                        <button class="cart-qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove ${item.name}">Remove</button>
                </div>
            </div>
        `).join('');

        // Subtotal calculation
        const totalSum = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);
        if (subtotalEl) subtotalEl.textContent = '₹ ' + totalSum.toLocaleString('en-IN');

        // Quantity buttons
        itemsEl.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                cartChangeQty(btn.dataset.id, parseInt(btn.dataset.delta));
            });
        });

        // Remove buttons
        itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => cartRemove(btn.dataset.id));
        });
    }

    // Cart drawer open/close
    const cartDrawer  = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartCloseBtn = document.getElementById('cart-close');
    const cartTrigger  = document.getElementById('cart-trigger');
    const cartContBtn  = document.getElementById('cart-continue-btn');
    let cartFocusedBefore = null;

    function openCart() {
        cartFocusedBefore = document.activeElement;
        cartDrawer.classList.add('is-open');
        cartDrawer.setAttribute('aria-hidden', 'false');
        cartBackdrop.classList.add('is-open');
        cartTrigger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('is-locked');
        focusTrap(cartDrawer);
    }

    function closeCart() {
        cartDrawer.classList.remove('is-open');
        cartDrawer.setAttribute('aria-hidden', 'true');
        cartBackdrop.classList.remove('is-open');
        cartTrigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('is-locked');
        if (cartFocusedBefore) cartFocusedBefore.focus();
    }

    if (cartTrigger) cartTrigger.addEventListener('click', () => {
        if (cartDrawer.classList.contains('is-open')) closeCart();
        else openCart();
    });
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartContBtn)  cartContBtn.addEventListener('click', closeCart);
    if (cartBackdrop)  cartBackdrop.addEventListener('click', closeCart);

    // Order Placement & Modal Flow
    const enquiryBtn = document.getElementById('cart-enquiry-btn');
    const orderModal = document.getElementById('order-modal');
    const orderBackdrop = document.getElementById('order-backdrop');
    const orderModalClose = document.getElementById('order-modal-close');
    const orderSummaryBox = document.getElementById('order-summary-box');

    if (enquiryBtn) {
        enquiryBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            const orderId = '#CV-' + Math.floor(10000 + Math.random() * 90000);
            const total = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);

            let itemsListHtml = cart.map(i => `<div style="display:flex; justify-content:space-between; margin-bottom: 0.4rem;"><span>${i.name} (x${i.qty})</span><span style="color:#FFD700; font-weight:700;">₹ ${((Number(i.price) || 0) * i.qty).toLocaleString('en-IN')}</span></div>`).join('');

            if (orderSummaryBox) {
                orderSummaryBox.innerHTML = `
                    <div style="display:flex; justify-content:space-between; margin-bottom: 0.8rem; border-bottom: 1px solid rgba(212, 168, 83, 0.35); padding-bottom: 0.5rem;">
                        <span style="color:#FFD700; font-weight:700;">Order ID: ${orderId}</span>
                        <span style="color:#F5E8D6;">Est: 25-35 mins</span>
                    </div>
                    ${itemsListHtml}
                    <div style="display:flex; justify-content:space-between; margin-top: 0.8rem; border-top: 1.5px solid #FFD700; padding-top: 0.6rem; font-size: 1.05rem; font-weight: 700;">
                        <span>Total Paid:</span>
                        <span style="color:#FFD700;">₹ ${total.toLocaleString('en-IN')}</span>
                    </div>
                `;
            }

            closeCart();

            if (orderModal && orderBackdrop) {
                orderModal.classList.add('is-open');
                orderModal.setAttribute('aria-hidden', 'false');
                orderBackdrop.classList.add('is-open');
                document.body.classList.add('is-locked');
                if (orderModalClose) orderModalClose.focus();
            }

            // Clear cart
            cart = [];
            cartSave();
            cartRender();
            updateCartCount();
        });
    }

    function closeOrderModal() {
        if (!orderModal || !orderBackdrop) return;
        orderModal.classList.remove('is-open');
        orderModal.setAttribute('aria-hidden', 'true');
        orderBackdrop.classList.remove('is-open');
        document.body.classList.remove('is-locked');
    }

    if (orderModalClose && orderModal && orderBackdrop) {
        orderModalClose.addEventListener('click', closeOrderModal);
        orderBackdrop.addEventListener('click', closeOrderModal);
    }

    // ──────────────────────────────────────────────
    // 11.  AI CONCIERGE
    // ──────────────────────────────────────────────
    const aiPanel     = document.getElementById('ai-panel');
    const aiBackdrop  = document.getElementById('ai-backdrop');
    const aiCloseBtn  = document.getElementById('ai-close');
    const aiTrigger   = document.querySelector('.ai-trigger');
    const aiMobileTrigger = document.getElementById('ai-trigger-mobile');
    const aiIntentsEl = document.getElementById('ai-intents');
    const aiResponse  = document.getElementById('ai-response');
    const aiResTitle  = document.getElementById('ai-response-title');
    const aiResBody   = document.getElementById('ai-response-body');
    let aiFocusedBefore = null;

    function openAIPanel() {
        aiFocusedBefore = document.activeElement;
        aiPanel.classList.add('is-open');
        aiPanel.setAttribute('aria-hidden', 'false');
        aiBackdrop.classList.add('is-open');
        if (aiTrigger) aiTrigger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('is-locked');
        focusTrap(aiPanel);
        // Populate intent chips
        buildAIChips();
    }

    function closeAIPanel() {
        aiPanel.classList.remove('is-open');
        aiPanel.setAttribute('aria-hidden', 'true');
        aiBackdrop.classList.remove('is-open');
        if (aiTrigger) aiTrigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('is-locked');
        // Reset
        if (aiResponse) {
            aiResponse.hidden = true;
            aiResponse.classList.remove('is-open');
        }
        aiIntentsEl.querySelectorAll('.ai-intent-chip').forEach(c => c.classList.remove('is-active'));
        if (aiFocusedBefore) aiFocusedBefore.focus();
    }

    function buildAIChips() {
        if (!aiIntentsEl || !window.CV_DATA) return;
        aiIntentsEl.innerHTML = CV_DATA.CONCIERGE_INTENTS.map(intent => `
            <button class="ai-intent-chip" data-id="${intent.id}" role="listitem">
                ${intent.label}
            </button>
        `).join('');

        aiIntentsEl.querySelectorAll('.ai-intent-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const intent = CV_DATA.CONCIERGE_INTENTS.find(i => i.id === chip.dataset.id);
                if (!intent) return;
                const response = intent.build();
                aiResTitle.textContent = response.title;
                aiResBody.textContent  = response.body;
                if (aiResponse) {
                    aiResponse.hidden = false;
                    aiResponse.classList.add('is-open');
                }
                aiIntentsEl.querySelectorAll('.ai-intent-chip').forEach(c => c.classList.remove('is-active'));
                chip.classList.add('is-active');
            });
        });
    }

    if (aiTrigger)      aiTrigger.addEventListener('click', openAIPanel);
    if (aiMobileTrigger) aiMobileTrigger.addEventListener('click', openAIPanel);
    if (aiCloseBtn)     aiCloseBtn.addEventListener('click', closeAIPanel);
    if (aiBackdrop)     aiBackdrop.addEventListener('click', closeAIPanel);

    // ──────────────────────────────────────────────
    // 12.  FOCUS TRAP utility
    // ──────────────────────────────────────────────
    function focusTrap(container) {
        const focusable = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];

        function trap(e) {
            if (e.key !== 'Tab') return;
            if (e.shiftKey) {
                if (document.activeElement === first) {
                    e.preventDefault(); last.focus();
                }
            } else {
                if (document.activeElement === last) {
                    e.preventDefault(); first.focus();
                }
            }
        }
        container.addEventListener('keydown', trap);
        container._focusTrap = trap;
        first.focus();
    }

    function releaseTrap(container) {
        if (container._focusTrap) {
            container.removeEventListener('keydown', container._focusTrap);
            delete container._focusTrap;
        }
    }

    // Release traps on close
    const _origCloseCart = closeCart;
    closeCart = function () {
        _origCloseCart();
        releaseTrap(cartDrawer);
    };
    const _origCloseAI = closeAIPanel;
    closeAIPanel = function () {
        _origCloseAI();
        releaseTrap(aiPanel);
    };

    // ──────────────────────────────────────────────
    // 13.  ESC to close drawers
    // ──────────────────────────────────────────────
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (orderModal && orderModal.classList.contains('is-open')) closeOrderModal();
        if (cartDrawer && cartDrawer.classList.contains('is-open')) closeCart();
        if (aiPanel && aiPanel.classList.contains('is-open'))       closeAIPanel();
        if (mobileMenu && mobileMenu.classList.contains('is-open')) closeMobileMenu();
    });

    // ──────────────────────────────────────────────
    // 14.  CATEGORY FILTER (gelato intro strip)
    // ──────────────────────────────────────────────
    const categoryPills = document.querySelectorAll('.category-pill');
    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            categoryPills.forEach(p => p.classList.remove('is-active'));
            pill.classList.add('is-active');
            const filter = pill.dataset.filter;
            document.querySelectorAll('.product-card').forEach(card => {
                if (filter === 'all') {
                    card.classList.remove('is-hidden');
                } else {
                    const tags = (card.dataset.tags || '').split(' ');
                    card.classList.toggle('is-hidden', !tags.includes(filter));
                }
            });
        });
    });

    // ──────────────────────────────────────────────
    // 15.  INIT
    // ──────────────────────────────────────────────
    cartLoad();
    cartRender();
    updateCartCount();
    buildProductCards();

})();
