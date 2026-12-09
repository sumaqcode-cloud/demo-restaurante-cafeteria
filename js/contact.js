/**
 * Contact JS - La Terraza Café
 * Envía la reserva por WhatsApp con todos los datos del formulario.
 */

document.addEventListener('DOMContentLoaded', initContactForm);

function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    const config = window.siteConfig;

    if (!form || !config) return;

    // No permitir fechas pasadas
    const dateInput = form.querySelector('#fecha');
    if (dateInput) {
        const today = new Date();
        const iso = today.getFullYear() + '-' +
            String(today.getMonth() + 1).padStart(2, '0') + '-' +
            String(today.getDate()).padStart(2, '0');
        dateInput.min = iso;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!form.reportValidity()) return;

        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const phone = String(data.get('phone') || '').trim();
        const fecha = String(data.get('fecha') || '').trim();
        const hora = String(data.get('hora') || '').trim();
        const personas = String(data.get('personas') || '').trim();
        const comentarios = String(data.get('message') || '').trim();

        const lineas = [
            `*Reserva en ${config.businessName}*`,
            '',
            `*Nombre:* ${name}`,
            `*Teléfono:* ${phone}`,
            '',
            `*Fecha:* ${formatDate(fecha)}`,
            `*Hora:* ${hora}`,
            `*Personas:* ${personas}`
        ];

        if (comentarios) {
            lineas.push('', `*Comentarios:* ${comentarios}`);
        }

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`;
        window.open(url, '_blank', 'noopener');

        if (status) {
            status.textContent = 'Abriendo WhatsApp con tu reserva… Si no se abrió, revisa el bloqueador de ventanas.';
            window.setTimeout(() => { status.textContent = ''; }, 8000);
        }

        form.reset();
    });
}

function formatDate(value) {
    if (!value) return '—';
    const date = new Date(value + 'T00:00:00');
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('es-PE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}
