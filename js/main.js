/**
 * Main JS - La Terraza Café
 * Sumaq Code Studio
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    updateFooterYear();
    initWhatsAppLinks();
    initWhatsAppFloat();
}

/**
 * Carga la configuración global en los elementos con data-config
 */
function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    // Textos simples
    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key] !== undefined) {
            el.textContent = config[key];
        }
    });

    // Valoración de Google
    document.querySelectorAll('[data-config-rating]').forEach(el => {
        if (config.rating) el.textContent = config.rating.score;
    });
    document.querySelectorAll('[data-config-review-count]').forEach(el => {
        if (config.rating) el.textContent = config.rating.count;
    });

    // Links de teléfono
    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    // Links de email
    document.querySelectorAll('[data-email-link]').forEach(el => {
        el.href = `mailto:${config.email}`;
    });

    // Redes sociales
    document.querySelectorAll('[data-social]').forEach(el => {
        const platform = el.getAttribute('data-social');
        if (config.social && config.social[platform]) {
            el.href = config.social[platform];
            el.target = '_blank';
            el.rel = 'noopener';
        } else {
            el.style.display = 'none';
        }
    });

    // Horario en el footer
    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li>
                <span>${item[0]}</span>
                <span>${item[1]}</span>
            </li>
        `).join('');
    }

    // Mapa
    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap && config.mapEmbedUrl) {
        const iframe = document.createElement('iframe');
        iframe.src = config.mapEmbedUrl;
        iframe.title = `Ubicación de ${config.businessName} en Google Maps`;
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.setAttribute('allowfullscreen', '');
        mapWrap.appendChild(iframe);
    }
}

/**
 * Menú móvil accesible
 */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    const links = nav.querySelectorAll('a');
    const mq = window.matchMedia('(max-width: 768px)');

    const isOpen = () => nav.classList.contains('active');

    const syncInert = () => {
        if (mq.matches && !isOpen()) {
            nav.setAttribute('inert', '');
        } else {
            nav.removeAttribute('inert');
        }
    };

    const closeMenu = () => {
        nav.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
        syncInert();
    };

    toggle.addEventListener('click', () => {
        const open = !isOpen();
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        syncInert();
    });

    links.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) {
            closeMenu();
            toggle.focus();
        }
    });

    mq.addEventListener('change', syncInert);
    syncInert();
}

/**
 * Año actual del footer
 */
function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * Generador de links de WhatsApp
 */
function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config || !config.messages) return;

    document.querySelectorAll('[data-whatsapp]:not(.btn-buy-ws)').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const type = el.getAttribute('data-whatsapp');
            const message = config.messages[type] || config.messages.general;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener');
        });
    });
}

/**
 * Oculta el botón flotante mientras se ve el formulario de contacto
 * para que no tape el botón de reserva.
 */
function initWhatsAppFloat() {
    const float = document.querySelector('.whatsapp-float');
    const contact = document.getElementById('contacto');
    if (!float || !contact || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            float.classList.toggle('is-hidden', entry.isIntersecting);
        });
    }, { threshold: 0.35 });

    observer.observe(contact);
}
