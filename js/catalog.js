/* =========================================================
   catalog.js — Hero, "Según la hora", favoritos, carta,
   café en grano, galería, opiniones y preguntas frecuentes
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;

    function pad(n) { return String(n).padStart(2, '0'); }
    function money(v) { return SC.money(v); }

    /* ---------- Valoración ---------- */
    if (cfg.rating) {
        document.querySelectorAll('[data-rating-score]').forEach(function (el) { el.textContent = cfg.rating.score; });
        document.querySelectorAll('[data-rating-text]').forEach(function (el) { el.textContent = cfg.rating.count + ' reseñas en ' + cfg.rating.source; });
        document.querySelectorAll('[data-rating-count]').forEach(function (el) { el.textContent = cfg.rating.count; });
    }

    /* ---------- Datos del hero ---------- */
    var heroFacts = document.querySelector('[data-hero-facts]');
    if (heroFacts) {
        heroFacts.innerHTML = (cfg.heroFacts || []).map(function (f) {
            return '<li><span class="fact-check" aria-hidden="true">✓</span>' + esc(f) + '</li>';
        }).join('');
    }

    /* ---------- Cinta de especialidades ---------- */
    var marquee = document.querySelector('[data-marquee]');
    if (marquee) {
        var mqItems = (cfg.marquee || []).map(function (t) {
            return '<span class="marquee-item"><span class="bean" aria-hidden="true">✦</span>' + esc(t) + '</span>';
        }).join('');
        marquee.innerHTML = '<div class="marquee-track">' +
            '<div class="marquee-group">' + mqItems + '</div>' +
            '<div class="marquee-group" aria-hidden="true">' + mqItems + '</div>' +
            '</div>';
    }

    /* ---------- Pestañas accesibles ---------- */
    function bindTabs(container, onSelect) {
        if (!container) return;
        container.addEventListener('click', function (e) {
            var b = e.target.closest('[role="tab"]');
            if (b) onSelect(b);
        });
        container.addEventListener('keydown', function (e) {
            var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
            var i = tabs.indexOf(document.activeElement);
            if (i < 0) return;
            var next = null;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
            else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
            else if (e.key === 'Home') next = tabs[0];
            else if (e.key === 'End') next = tabs[tabs.length - 1];
            if (next) {
                e.preventDefault();
                next.focus();
                next.click();
            }
        });
    }
    function selectTab(tabs, idAttr, id) {
        tabs.querySelectorAll('[role="tab"]').forEach(function (b) {
            var on = b.getAttribute(idAttr) === id;
            b.setAttribute('aria-selected', String(on));
            b.setAttribute('tabindex', on ? '0' : '-1');
        });
    }

    /* ---------- Según la hora ---------- */
    var mtabs = document.querySelector('[data-moment-tabs]');
    var mpanel = document.querySelector('[data-moment]');
    var moments = cfg.moments || [];

    function showMoment(id) {
        var m = moments.filter(function (x) { return x.id === id; })[0];
        if (!m) return;
        selectTab(mtabs, 'data-id', id);
        var msg = (cfg.messages.reserva || 'Hola, quiero reservar una mesa.') + ' (' + m.name.toLowerCase() + ')';
        mpanel.innerHTML =
            '<figure class="moment-photo"><img src="' + esc(m.image) + '" alt="' + esc(m.title) + '" width="1000" height="800" loading="lazy"></figure>' +
            '<div class="moment-copy">' +
                '<span class="moment-hours">' + esc(m.hours) + '</span>' +
                (m.eyebrow ? '<span class="moment-eyebrow">' + esc(m.eyebrow) + '</span>' : '') +
                '<h3>' + esc(m.title) + '</h3>' +
                '<p>' + esc(m.text) + '</p>' +
                '<ul class="moment-items">' + (m.items || []).map(function (it) {
                    return '<li><span>' + esc(it[0]) + '</span>' + (it[1] ? '<strong>' + money(it[1]) + '</strong>' : '') + '</li>';
                }).join('') + '</ul>' +
                (m.price ? '<p class="moment-price"><span>' + esc(m.priceNote || 'Precio especial') + '</span><strong>' + money(m.price) + '</strong></p>' : '') +
                '<a class="btn btn-terra" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">' + esc(m.cta || 'Reservar') + '</a>' +
            '</div>';
        mpanel.classList.remove('is-in');
        void mpanel.offsetWidth;
        mpanel.classList.add('is-in');
    }

    if (mtabs && mpanel && moments.length) {
        var now = SC.limaNow();
        var current = moments.filter(function (m) { return now.min >= SC.toMin(m.from) && now.min < SC.toMin(m.to); })[0] || moments[0];
        mtabs.innerHTML = moments.map(function (m) {
            return '<button type="button" role="tab" id="moment-tab-' + esc(m.id) + '" data-id="' + esc(m.id) + '" aria-controls="moment-panel" aria-selected="false" tabindex="-1">' +
                '<strong>' + esc(m.name) + '</strong><small>' + esc(m.hours) + '</small>' +
                (m.id === current.id ? '<span class="now">Ahora</span>' : '') +
            '</button>';
        }).join('');
        mpanel.id = 'moment-panel';
        mpanel.setAttribute('role', 'tabpanel');
        mpanel.setAttribute('aria-labelledby', 'moment-tab-' + current.id);
        bindTabs(mtabs, function (b) {
            mpanel.setAttribute('aria-labelledby', 'moment-tab-' + b.getAttribute('data-id'));
            showMoment(b.getAttribute('data-id'));
        });
        showMoment(current.id);
    }

    /* ---------- Favoritos ---------- */
    var favGrid = document.querySelector('[data-favorites]');
    if (favGrid) {
        favGrid.innerHTML = (cfg.favorites || []).map(function (f, i) {
            var msg = (cfg.messages.plato || 'Hola, quiero consultar por: ') + f.name + ' (' + money(f.price) + ')';
            return '<article class="fav-card reveal" style="--i:' + i + '">' +
                '<figure class="fav-photo">' +
                    '<img src="' + esc(f.photo) + '" alt="' + esc(f.name) + '" width="800" height="600" loading="lazy">' +
                    (f.tag ? '<span class="fav-tag">' + esc(f.tag) + '</span>' : '') +
                '</figure>' +
                '<div class="fav-body">' +
                    '<div class="fav-top"><h3>' + esc(f.name) + '</h3><strong>' + money(f.price) + '</strong></div>' +
                    '<p>' + esc(f.description) + '</p>' +
                    '<a href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Pedir por WhatsApp <span aria-hidden="true">→</span></a>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    /* ---------- La carta ---------- */
    var ctabs = document.querySelector('[data-carta-tabs]');
    var cintro = document.querySelector('[data-carta-intro]');
    var cgrid = document.querySelector('[data-carta]');
    var categories = cfg.categories || [];

    function renderCarta(catId) {
        var cat = categories.filter(function (c) { return c.id === catId; })[0];
        if (!cat) return;
        selectTab(ctabs, 'data-cat', catId);
        var items = (cfg.menu || []).filter(function (m) { return m.category === catId; });
        var index = categories.indexOf(cat) + 1;

        if (cintro) {
            cintro.innerHTML =
                '<figure class="carta-intro-photo"><img src="' + esc(cat.image) + '" alt="' + esc(cat.name) + '" width="1200" height="800" loading="lazy"></figure>' +
                '<div class="carta-intro-copy">' +
                    '<p class="carta-kicker">Sección ' + pad(index) + ' <span>/</span> ' + pad(categories.length) + '</p>' +
                    '<h3>' + esc(cat.name) + '</h3>' +
                    '<p>' + esc(cat.note || '') + '</p>' +
                '</div>' +
                '<span class="carta-count">' + items.length + ' opciones</span>';
        }

        cgrid.innerHTML = items.map(function (m, i) {
            var msg = (cfg.messages.plato || 'Hola, quiero consultar por: ') + m.name + ' (' + money(m.price) + ')';
            return '<article class="dish' + (m.photo ? ' has-photo' : '') + '" style="--i:' + i + '">' +
                (m.photo
                    ? '<img class="dish-photo" src="' + esc(m.photo) + '" alt="' + esc(m.name) + '" width="96" height="96" loading="lazy">'
                    : '<span class="dish-mark" aria-hidden="true">✦</span>') +
                '<div class="dish-body">' +
                    '<div class="dish-top"><h3>' + esc(m.name) + '</h3><strong>' + money(m.price) + '</strong></div>' +
                    '<p>' + esc(m.description) + '</p>' +
                    '<div class="dish-foot">' +
                        (m.tag ? '<span class="dish-tag">' + esc(m.tag) + '</span>' : '<span class="dish-tag is-empty" aria-hidden="true"></span>') +
                        '<a href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Consultar</a>' +
                    '</div>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    if (ctabs && cgrid && categories.length) {
        ctabs.innerHTML = categories.map(function (c, i) {
            return '<button type="button" role="tab" id="carta-tab-' + esc(c.id) + '" data-cat="' + esc(c.id) + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? '0' : '-1') + '">' + esc(c.name) + '</button>';
        }).join('');
        cgrid.setAttribute('role', 'tabpanel');
        cgrid.setAttribute('aria-labelledby', 'carta-tab-' + categories[0].id);
        bindTabs(ctabs, function (b) {
            cgrid.setAttribute('aria-labelledby', 'carta-tab-' + b.getAttribute('data-cat'));
            renderCarta(b.getAttribute('data-cat'));
        });
        renderCarta(categories[0].id);
    }

    /* ---------- Café en grano ---------- */
    var beansGrid = document.querySelector('[data-beans]');
    if (beansGrid) {
        beansGrid.innerHTML = (cfg.beans || []).map(function (b, i) {
            var msg = (cfg.messages.grano || 'Hola, quisiera pedir café en grano: ') + b.name + ' ' + b.weight + ' (' + money(b.price) + ')';
            return '<article class="bean-card' + (i === 2 ? ' is-featured' : '') + ' reveal" style="--i:' + i + '">' +
                '<div class="bean-head"><span class="bean-tag">' + esc(b.tag) + '</span><span class="bean-weight">' + esc(b.weight) + '</span></div>' +
                '<h3>' + esc(b.name) + '</h3>' +
                '<p class="bean-price"><strong>' + money(b.price) + '</strong></p>' +
                '<p class="bean-desc">' + esc(b.description) + '</p>' +
                '<a href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Pedir <span aria-hidden="true">→</span></a>' +
            '</article>';
        }).join('');
        var bn = document.querySelector('[data-beans-note]');
        if (bn && cfg.beansNote) bn.textContent = cfg.beansNote;
    }

    /* ---------- Galería + lightbox ---------- */
    var gal = document.querySelector('[data-gallery]');
    var galleryItems = cfg.gallery || [];
    if (gal) {
        gal.innerHTML = galleryItems.map(function (g, i) {
            return '<button class="gal-item gal-' + (i + 1) + ' reveal" type="button" data-index="' + i + '" aria-label="Ampliar foto: ' + esc(g.alt) + '">' +
                '<img src="' + esc(g.image) + '" alt="' + esc(g.alt) + '" loading="lazy" width="1200" height="900">' +
                '<span class="gal-caption">' + esc(g.caption || '') + '</span>' +
            '</button>';
        }).join('');
    }

    if (gal && galleryItems.length) {
        var lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Galería de fotos de La Terraza Café');
        lb.hidden = true;
        lb.innerHTML =
            '<div class="lightbox-inner">' +
                '<button type="button" class="lightbox-close" aria-label="Cerrar galería">×</button>' +
                '<figure><img alt=""><figcaption></figcaption></figure>' +
                '<button type="button" class="lightbox-nav prev" aria-label="Foto anterior">←</button>' +
                '<button type="button" class="lightbox-nav next" aria-label="Foto siguiente">→</button>' +
            '</div>';
        document.body.appendChild(lb);

        var lbImg = lb.querySelector('img');
        var lbCap = lb.querySelector('figcaption');
        var lbClose = lb.querySelector('.lightbox-close');
        var lbPrev = lb.querySelector('.prev');
        var lbNext = lb.querySelector('.next');
        var lbIndex = 0;
        var lastFocus = null;
        var closeTimer = null;

        function paintLightbox() {
            var g = galleryItems[lbIndex];
            lbImg.src = g.image;
            lbImg.alt = g.alt;
            lbCap.textContent = g.caption || g.alt;
            lbPrev.disabled = galleryItems.length < 2;
            lbNext.disabled = galleryItems.length < 2;
        }
        function openLightbox(index, trigger) {
            if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
            lbIndex = index;
            lastFocus = trigger || document.activeElement;
            paintLightbox();
            lb.hidden = false;
            document.body.classList.add('lightbox-open');
            requestAnimationFrame(function () { lb.classList.add('is-open'); });
            lbClose.focus();
        }
        function closeLightbox() {
            lb.classList.remove('is-open');
            document.body.classList.remove('lightbox-open');
            closeTimer = setTimeout(function () { lb.hidden = true; }, 260);
            if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
        }
        function stepLightbox(dir) {
            lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
            paintLightbox();
        }

        gal.addEventListener('click', function (e) {
            var b = e.target.closest('[data-index]');
            if (b) openLightbox(Number(b.getAttribute('data-index')), b);
        });
        lbClose.addEventListener('click', closeLightbox);
        lbPrev.addEventListener('click', function () { stepLightbox(-1); });
        lbNext.addEventListener('click', function () { stepLightbox(1); });
        lb.addEventListener('click', function (e) {
            if (e.target === lb || e.target.classList.contains('lightbox-inner')) closeLightbox();
        });
        document.addEventListener('keydown', function (e) {
            if (lb.hidden) return;
            if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
            else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
            else if (e.key === 'Tab') {
                var f = [lbClose, lbPrev, lbNext].filter(function (b) { return !b.disabled; });
                var i = f.indexOf(document.activeElement);
                if (i < 0) return;
                e.preventDefault();
                f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
            }
        });
    }

    /* ---------- Opiniones ---------- */
    var q = document.querySelector('[data-testimonials]');
    if (q) {
        q.innerHTML = (cfg.testimonials || []).map(function (t) {
            return '<figure class="quote reveal">' +
                '<span class="qmark" aria-hidden="true">“</span>' +
                '<blockquote>' + esc(t.quote) + '</blockquote>' +
                '<figcaption><strong>' + esc(t.name) + '</strong><span class="quote-stars" aria-label="5 de 5 estrellas">★★★★★</span>' +
                (t.detail ? '<small>' + esc(t.detail) + '</small>' : '') + '</figcaption>' +
            '</figure>';
        }).join('');
    }

    /* ---------- Preguntas frecuentes ---------- */
    var faqBox = document.querySelector('[data-faq]');
    if (faqBox) {
        faqBox.innerHTML = (cfg.faq || []).map(function (f, i) {
            return '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
                '<summary><span>' + esc(f.q) + '</span><span class="faq-icon" aria-hidden="true"></span></summary>' +
                '<div class="faq-answer"><p>' + esc(f.a) + '</p></div>' +
            '</details>';
        }).join('');
        faqBox.addEventListener('toggle', function (e) {
            var d = e.target;
            if (!d.open) return;
            faqBox.querySelectorAll('details').forEach(function (other) {
                if (other !== d) other.open = false;
            });
        }, true);
    }
})();
