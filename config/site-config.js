/**
 * Configuración del sitio - La Terraza Café
 * Edita este archivo para adaptar la plantilla a tu negocio.
 */
window.siteConfig = {
    businessName: 'La Terraza Café',
    tagline: 'Buen café, buen momento.',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'hola@laterrazacafe.pe',
    address: 'Jr. San Martín 321, Arequipa',
    city: 'Arequipa, Perú',

    // Búsqueda real en Google Maps (sin API key)
    mapEmbedUrl: 'https://maps.google.com/maps?q=-16.4090,-71.5367(La+Terraza+Caf%C3%A9)&z=16&output=embed',

    schedule: [
        ['Lunes - Viernes', '7:00 a.m. - 9:00 p.m.'],
        ['Sábados', '8:00 a.m. - 10:00 p.m.'],
        ['Domingos', '8:00 a.m. - 8:00 p.m.']
    ],

    scheduleSummary: 'Lun - Dom · desde las 7:00 a.m.',

    rating: {
        score: '4.8',
        count: 327,
        source: 'Google'
    },

    social: {
        facebook: 'https://facebook.com/laterrazacafe',
        instagram: 'https://instagram.com/laterrazacafe',
        tiktok: 'https://tiktok.com/@laterrazacafe'
    },

    aboutText: 'La Terraza Café nació en 2019 del deseo de crear un espacio cálido donde la comunidad se reencuentra. Trabajamos con café de origen de productores de la región y una cocina fresca, de temporada, hecha cada mañana. Somos el punto de encuentro para disfrutar del buen momento.',

    footerText: 'Café de origen local, platos frescos y atención cálida en cada visita.',

    categories: [
        { id: 'entradas', name: 'Entradas', image: 'assets/images/categories/entradas.jpg' },
        { id: 'principales', name: 'Platos Principales', image: 'assets/images/categories/principales.jpg' },
        { id: 'postres', name: 'Postres', image: 'assets/images/categories/postres.jpg' },
        { id: 'bebidas', name: 'Bebidas', image: 'assets/images/categories/bebidas.jpg' }
    ],

    products: [
        {
            name: 'Café Latte Artesanal',
            category: 'bebidas',
            description: 'Leche de avena, espresso doble y un toque de canela.',
            price: '12.00',
            image: 'assets/images/products/cafe-latte.jpg',
            featured: true
        },
        {
            name: 'Bruschetta de Tomate',
            category: 'entradas',
            description: 'Pan tostado, tomate fresco, albahaca y aceite de oliva.',
            price: '16.00',
            image: 'assets/images/products/bruschetta.jpg',
            featured: true
        },
        {
            name: 'Lomo Saltado',
            category: 'principales',
            description: 'Lomo de res salteado con cebolla, tomate y papas fritas.',
            price: '28.00',
            image: 'assets/images/products/lomo-saltado.jpg',
            featured: true
        },
        {
            name: 'Tiramisú Casero',
            category: 'postres',
            description: 'Mascarpone, café espresso y cacao en polvo.',
            price: '18.00',
            image: 'assets/images/products/tiramisu.jpg',
            featured: true
        },
        {
            name: 'Smoothie de Frutas',
            category: 'bebidas',
            description: 'Banana, fresa, espinaca y jugo de naranja.',
            price: '14.00',
            image: 'assets/images/products/smoothie.jpg',
            featured: false
        },
        {
            name: 'Ensalada César',
            category: 'entradas',
            description: 'Lechuga romana, croutons, parmesano y salsa césar.',
            price: '20.00',
            image: 'assets/images/products/ensalada-cesar.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Combo Almuerzo',
            description: 'Entrada + plato principal + bebida a S/ 35.00.',
            image: 'assets/images/gallery/gallery-2.jpg',
            validUntil: 'De lunes a viernes, de 12:00 p.m. a 3:00 p.m.'
        },
        {
            title: 'Café por la mañana',
            description: 'Café americano + pan con mantequilla por S/ 8.00.',
            image: 'assets/images/gallery/gallery-1.jpg',
            validUntil: 'Lunes a viernes, de 7:00 a.m. a 10:00 a.m.'
        }
    ],

    gallery: [
        {
            image: 'assets/images/gallery/gallery-1.jpg',
            alt: 'Salón principal de La Terraza Café'
        },
        {
            image: 'assets/images/gallery/gallery-2.jpg',
            alt: 'Mesa servida con platos de la casa'
        },
        {
            image: 'assets/images/gallery/gallery-3.jpg',
            alt: 'Barra de café y zona de coworking'
        }
    ],

    testimonials: [
        {
            quote: 'El mejor café de Arequipa. El latte con leche de avena es otro nivel y la atención es súper cálida.',
            name: 'María González',
            source: 'Google',
            rating: 5
        },
        {
            quote: 'Vine a trabajar por la tarde y me quedé hasta el cierre. Buen wifi, enchufes y el lomo saltado espectacular.',
            name: 'Diego Ramírez',
            source: 'Google',
            rating: 5
        },
        {
            quote: 'Pedimos el combo de almuerzo y nos encantó. Se nota que todo es fresco y casero. Ya somos clientes fijos.',
            name: 'Lucía Fernández',
            source: 'TripAdvisor',
            rating: 5
        }
    ],

    messages: {
        general: 'Hola, deseo recibir información sobre La Terraza Café.',
        reservation: 'Hola, deseo reservar una mesa en La Terraza Café.',
        order: 'Hola, deseo realizar un pedido.',
        product: 'Hola, deseo consultar por el producto: '
    }
};
