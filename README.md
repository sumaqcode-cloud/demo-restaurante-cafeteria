# La Terraza Café — Plantilla demo

Landing page para una **cafetería de especialidad**, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** editorial cálido en espresso, crema y terracota, con fotos en arco, cinta de especialidades y una carta pensada para café.

## Qué incluye

- **Hero** editorial con valoración de Google, indicador *Abierto / Cerrado* y datos de la casa.
- **Cinta de especialidades** animada (café de especialidad, repostería casera, brunch, terraza pet friendly…).
- **Según la hora**: pestañas Mañana / Mediodía / Tarde que se abren solas según la hora de Lima, con sugerencias y botón de reserva por momento.
- **Favoritos de la casa**: tres clásicos con foto, precio y pedido por WhatsApp.
- **La carta** completa por secciones: cafés de especialidad, bebidas frías, desayunos y brunch, sándwiches y tostas, postres y horneados, tés e infusiones. Cada sección tiene foto, nota y productos con imagen redonda opcional.
- **Nuestro café**: origen peruano, tueste propio y métodos de preparación (espresso, V60, Chemex, prensa francesa).
- **Café en grano**: bolsas de 250 g y 500 g, y suscripción mensual, con pedido por WhatsApp.
- **Galería en arcos** con *lightbox* accesible (teclado, flechas y foco).
- **Opiniones** de Google y **preguntas frecuentes** en acordeón.
- **Reserva de mesa**: personas, día, hora, zona terraza/salón/barra y ocasión. Los horarios se ajustan al día y a la hora de Lima.
- **Footer** completo con horarios, contacto, mapa y redes sociales.
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable, animaciones suaves y respeto por `prefers-reduced-motion`.

## Cómo personalizar

Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `heroFacts` y `marquee`: pequeños textos del hero y la cinta.
- `moments`: los tres momentos del día (horas, textos, foto y productos).
- `favorites`: los favoritos de la casa (foto, precio, etiqueta).
- `categories` y `menu`: secciones de la carta; cada producto lleva categoría, precio, descripción y `photo` / `tag` opcionales.
- `beans` y `beansNote`: café en grano y suscripción.
- `gallery`, `testimonials`, `faq`, `rating` y `timeSlots`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).
Las fotos viven en `assets/images/` organizadas por `hero`, `about`, `categories`, `products` y `gallery`.

## Estructura

```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo y fotos
```

## Publicar

Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
