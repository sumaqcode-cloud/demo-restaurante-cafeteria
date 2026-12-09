/**
 * Catalog JS - La Terraza Café
 * Categorías, carta, promociones, galería y reseñas.
 */
(function () {
    'use strict';

    const FALLBACK = 'assets/images/placeholder.svg';

    document.addEventListener('DOMContentLoaded', () => {
        const config = window.siteConfig;
        if (!config) return;

        renderCategories(config);
        renderProducts(config, 'all');
        renderPromotions(config);
        renderGallery(config);
        renderTestimonials(config);
        initFilters(config);
    });

    function renderCategories(config) {
        const container = document.getElementById('categories-list');
        if (!container || !config.categories) return;

        container.innerHTML = config.categories.map(cat => `
            <a class="category-card" href="#menu">
                <div class="category-img">
                    <img src="${cat.image}" alt="${cat.name}" width="600" height="600" loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${FALLBACK}'">
                </div>
                <h3>${cat.name}</h3>
            </a>
        `).join('');
    }

    function renderProducts(config, filter) {
        const container = document.getElementById('products-list');
        if (!container || !config.products) return;

        const products = filter === 'all'
            ? config.products
            : config.products.filter(p => p.category === filter);

        if (products.length === 0) {
            container.innerHTML = '<p class="no-results">No se encontraron opciones en esta categoría.</p>';
            return;
        }

        container.innerHTML = products.map(product => `
            <article class="product-card">
                <div class="product-image">
                    ${product.featured ? '<span class="product-tag">Sugerencia</span>' : ''}
                    <img src="${product.image}" alt="${product.name}" width="800" height="600" loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${FALLBACK}'">
                </div>
                <div class="product-body">
                    <span class="product-cat">${getCategoryName(config, product.category)}</span>
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price ? 'S/ ' + product.price : 'Consultar'}</span>
                        <a href="#" class="btn-buy-ws" data-whatsapp="product" title="Consultar ${product.name} por WhatsApp" aria-label="Consultar ${product.name} por WhatsApp">
                            <svg class="icon icon-fill" aria-hidden="true"><use href="#i-whatsapp"></use></svg>
                        </a>
                    </div>
                </div>
            </article>
        `).join('');

        initProductWhatsAppLinks(config);
    }

    function renderPromotions(config) {
        const container = document.getElementById('promos-list');
        if (!container || !config.promotions) return;

        if (config.promotions.length === 0) {
            const section = document.querySelector('.promos-section');
            if (section) section.style.display = 'none';
            return;
        }

        container.innerHTML = config.promotions.map(promo => `
            <article class="promo-card">
                ${promo.image ? `<img class="promo-img" src="${promo.image}" alt="" loading="lazy" decoding="async" aria-hidden="true" onerror="this.remove()">` : ''}
                <div class="promo-content">
                    <p class="eyebrow">Oferta especial</p>
                    <h3>${promo.title}</h3>
                    <p>${promo.description}</p>
                    <span class="promo-date">${promo.validUntil}</span>
                    <div class="promo-action">
                        <a href="#" class="button button-accent" data-whatsapp="general">Reservar ahora</a>
                    </div>
                </div>
            </article>
        `).join('');
    }

    function renderGallery(config) {
        const container = document.getElementById('gallery-list');
        if (!container || !config.gallery) return;

        container.innerHTML = config.gallery.map(item => `
            <figure class="gallery-item">
                <img src="${item.image}" alt="${item.alt}" width="800" height="800" loading="lazy" decoding="async"
                     onerror="this.onerror=null;this.src='${FALLBACK}'">
                <figcaption>${item.alt}</figcaption>
            </figure>
        `).join('');
    }

    function renderTestimonials(config) {
        const container = document.getElementById('testimonials-list');
        if (!container || !config.testimonials) return;

        container.innerHTML = config.testimonials.map(item => {
            const stars = '★'.repeat(item.rating || 5) + '☆'.repeat(5 - (item.rating || 5));
            return `
                <figure class="testimonial-card">
                    <div class="stars" aria-label="${item.rating || 5} de 5 estrellas">${stars}</div>
                    <blockquote>“${item.quote}”</blockquote>
                    <figcaption>
                        <strong>${item.name}</strong>
                        <span>Reseña en ${item.source}</span>
                    </figcaption>
                </figure>
            `;
        }).join('');
    }

    function initFilters(config) {
        const filterContainer = document.querySelector('.filter-controls');
        if (!filterContainer || !config.products) return;

        const activeCategories = [...new Set(config.products.map(p => p.category))];

        activeCategories.forEach(catId => {
            const cat = config.categories.find(c => c.id === catId);
            if (!cat) return;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter-btn';
            btn.dataset.filter = catId;
            btn.textContent = cat.name;
            btn.setAttribute('aria-pressed', 'false');
            filterContainer.appendChild(btn);
        });

        const buttons = filterContainer.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                renderProducts(config, btn.dataset.filter);
            });
        });
    }

    function getCategoryName(config, id) {
        const cat = config.categories.find(c => c.id === id);
        return cat ? cat.name : id;
    }

    function initProductWhatsAppLinks(config) {
        document.querySelectorAll('.btn-buy-ws[data-whatsapp="product"]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const card = el.closest('.product-card');
                const productName = card ? card.querySelector('h3').textContent : '';
                const message = (config.messages.product || 'Hola, deseo consultar por el producto: ') + productName;
                const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
                window.open(url, '_blank', 'noopener');
            });
        });
    }
})();
