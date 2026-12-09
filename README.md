# Plantilla 05 - Restaurante / Cafetería

Landing page profesional, cálida y artesanal para negocios gastronómicos (restaurantes, cafés, pastelerías). Incluye carta filtrable, promociones, galería, reseñas y reservas por WhatsApp, sin backend.

## 🚀 Características

- **Diseño acogedor y elegante:** tipografía serif (`Playfair Display`) y paleta de colores cálidos (café, crema, dorado).
- **Carta digital dinámica:** platos y bebidas por categorías con filtros instantáneos.
- **Reservas por WhatsApp:** formulario con fecha, hora y número de personas que genera el mensaje automáticamente.
- **Galería y reseñas:** secciones para mostrar el local y la opinión de los clientes.
- **SEO listo:** metadatos Open Graph, datos estructurados `Restaurant` y mapa de Google.
- **Accesible:** navegación por teclado, skip link, foco visible y contraste revisado.
- **Totalmente responsive:** experiencia optimizada para móviles (revisión de la carta en el local).
- **Sin backend:** todo se gestiona desde un archivo de configuración.

## 📂 Estructura de carpetas

```text
05-restaurante-cafeteria-template/
├── index.html              # Estructura principal
├── config/
│   └── site-config.js      # Datos personalizables (carta, precios, horarios, reseñas)
├── assets/
│   ├── favicon.svg         # Logo / favicon
│   └── images/
│       ├── hero/           # Foto principal
│       ├── about/          # Fotos del local
│       ├── categories/     # Imágenes de categorías
│       ├── products/       # Fotos de platos y bebidas
│       ├── gallery/        # Galería y promociones
│       └── placeholder.svg # Fallback si falta una imagen
├── css/
│   ├── style.css           # Estilos base, colores y tipografía
│   └── responsive.css      # Adaptación móvil
└── js/
    ├── main.js             # Configuración global, menú y mapa
    ├── catalog.js          # Carta, filtros, galería y reseñas
    └── contact.js          # Formulario de reservas por WhatsApp
```

## 🛠️ Personalización

Modifica el archivo `config/site-config.js` para adaptar la plantilla:

1. Actualiza `businessName`, `tagline` y los datos de contacto.
2. Define las `categories` de tu carta (Entradas, Principales, Postres, Bebidas).
3. Agrega tus platos y bebidas en el array `products`.
4. Configura tus `promotions`, `gallery` y `testimonials`.
5. Reemplaza las fotos de `assets/images/` respetando las subcarpetas.

### Cambiar la foto principal

Sustituye `assets/images/hero/hero.jpg` por tu propia imagen (ideal 1600 × 1100 px). El resto de fotos se recomienda en formato horizontal 4:3 y menos de 300 KB para mantener la página rápida.

## 🎨 Identidad visual

- **Primario:** Café tostado (`#6f4e37`)
- **Fondo:** Crema suave (`#fefae0`)
- **Acento:** Dorado cálido (`#d4a373`)
- **Texto de acento accesible:** (`#8a5a2f`)

## 📝 Notas

- Las fotos de ejemplo provienen de [Unsplash](https://unsplash.com) y son de uso libre.
- El mapa usa el embed público de Google Maps, sin necesidad de API key.
- Los enlaces de WhatsApp apuntan al número definido en `whatsapp` (formato internacional, sin `+`).

---

Diseñado por **Sumaq Code Studio**
