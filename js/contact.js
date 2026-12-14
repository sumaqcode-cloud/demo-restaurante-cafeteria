/* =========================================================
   contact.js — Ayudas del formulario de reserva
   (El envío a WhatsApp lo hace main.js con data-wa-form)
   ========================================================= */
(function () {
    'use strict';
    var cfg = (window.SC && window.SC.cfg) || window.siteConfig || {};

    function pad(n) { return String(n).padStart(2, '0'); }

    function limaDateParts(date) {
        try {
            var parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit'
            }).formatToParts(date || new Date());
            var map = {};
            parts.forEach(function (p) { map[p.type] = p.value; });
            return { y: +map.year, m: +map.month, d: +map.day };
        } catch (e) {
            var d = date || new Date();
            return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
        }
    }

    function iso(p) { return p.y + '-' + pad(p.m) + '-' + pad(p.d); }

    function limaNowMinutes() {
        try {
            var parts = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false
            }).formatToParts(new Date());
            var map = {};
            parts.forEach(function (p) { map[p.type] = p.value; });
            return (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10);
        } catch (e) {
            var d = new Date();
            return d.getHours() * 60 + d.getMinutes();
        }
    }

    function toMin(t) {
        var x = String(t).split(':');
        return (+x[0] || 0) * 60 + (+x[1] || 0);
    }

    function fromMin(m) {
        return pad(Math.floor(m / 60)) + ':' + pad(m % 60);
    }

    /* ---------- Fechas del calendario ---------- */
    var today = limaDateParts(new Date());
    var maxParts = limaDateParts(new Date(Date.now() + 90 * 24 * 60 * 60 * 1000));
    var todayISO = iso(today);
    var maxISO = iso(maxParts);

    document.querySelectorAll('input[type="date"][data-date-min]').forEach(function (input) {
        input.min = todayISO;
        input.max = maxISO;
    });

    /* ---------- Horas disponibles ---------- */
    document.querySelectorAll('select[data-slot-select]').forEach(function (sel) {
        var slots = (cfg.timeSlots || []).slice();
        sel.innerHTML = '<option value="">—</option>' + slots.map(function (t) {
            return '<option value="' + t + '">' + t + '</option>';
        }).join('');

        var hint = sel.parentNode.querySelector('[data-slot-hint]');
        if (!hint) {
            hint = document.createElement('p');
            hint.className = 'field-hint';
            hint.setAttribute('data-slot-hint', '');
            hint.setAttribute('aria-live', 'polite');
            sel.parentNode.appendChild(hint);
        }

        var dateInput = document.querySelector('input[type="date"][data-date-min]');

        function updateSlots() {
            var selectedDate = dateInput && dateInput.value ? dateInput.value : '';
            var day = null;
            if (selectedDate) {
                var p = selectedDate.split('-');
                day = new Date(+p[0], +p[1] - 1, +p[2]).getDay();
            }

            var hours = null;
            if (day != null && cfg.openingHours && cfg.openingHours.days) {
                hours = cfg.openingHours.days[day];
            }

            var openMin = hours ? toMin(hours[0]) : 0;
            var closeMin = hours ? toMin(hours[1]) : 24 * 60;
            var isToday = selectedDate === todayISO;
            var nowMin = limaNowMinutes() + 45;
            var available = 0;
            var current = sel.value;

            Array.prototype.forEach.call(sel.options, function (opt) {
                if (!opt.value) return;
                var m = toMin(opt.value);
                var disabled = false;
                if (day != null && !hours) disabled = true;
                else if (day != null && (m < openMin || m >= closeMin)) disabled = true;
                else if (isToday && m < nowMin) disabled = true;
                opt.disabled = disabled;
                if (!disabled) available++;
            });

            if (current) {
                var chosen = Array.prototype.filter.call(sel.options, function (o) { return o.value === current; })[0];
                if (chosen && chosen.disabled) sel.value = '';
            }

            if (day == null) hint.textContent = 'Elige un día para ver los horarios disponibles.';
            else if (!hours) hint.textContent = 'Ese día no abrimos. Elige otra fecha.';
            else if (!available) hint.textContent = 'No quedan horarios para esa fecha. Escríbenos por WhatsApp y vemos qué podemos hacer.';
            else hint.textContent = 'Atendemos de ' + fromMin(openMin) + ' a ' + fromMin(closeMin) + '. Los horarios se ajustan al día y a la hora de Lima.';

            sel.disabled = available === 0;
        }

        if (dateInput) {
            dateInput.addEventListener('change', updateSlots);
            dateInput.addEventListener('input', updateSlots);
            dateInput.addEventListener('input', function () { dateInput.setCustomValidity(''); });
            dateInput.addEventListener('invalid', function () {
                if (!dateInput.value) dateInput.setCustomValidity('Elige el día de tu reserva.');
                else dateInput.setCustomValidity('');
            });
            dateInput.addEventListener('change', function () { dateInput.setCustomValidity(''); });
        }
        updateSlots();
    });

    /* ---------- Validación amable del formulario ---------- */
    document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
        var name = form.querySelector('input[type="text"][required]');
        if (name) {
            name.addEventListener('input', function () { name.setCustomValidity(''); });
        }
        form.addEventListener('submit', function () {
            var status = form.querySelector('.form-status');
            if (status) status.textContent = '';
        });
    });
})();
