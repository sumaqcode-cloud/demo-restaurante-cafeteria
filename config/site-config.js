/* =========================================================
   La Terraza Café — Configuración central
   Edita este archivo para personalizar la cafetería sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'La Terraza Café',
    tagline: 'Buen café, buen momento.',
    since: '2019',
    description: 'Café de especialidad, desayunos, sándwiches y repostería casera en el centro de Arequipa.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'hola@laterrazacafe.pe',
    address: 'Jr. San Martín 321',
    city: 'Arequipa, Perú',
    district: 'Cercado, a dos cuadras de la Plaza de Armas',
    currency: 'S/',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Jr.+San+Mart%C3%ADn+321%2C+Arequipa%2C+Per%C3%BA',

    schedule: [
        ['Lunes a viernes', '7:00 a.m. – 9:00 p.m.'],
        ['Sábados', '8:00 a.m. – 10:00 p.m.'],
        ['Domingos y feriados', '8:00 a.m. – 8:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['08:00', '20:00'],
            1: ['07:00', '21:00'], 2: ['07:00', '21:00'], 3: ['07:00', '21:00'],
            4: ['07:00', '21:00'], 5: ['07:00', '21:00'],
            6: ['08:00', '22:00']
        }
    },
    timeSlots: ['7:30', '8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30',
        '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '16:00', '16:30',
        '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'],

    rating: { score: '4.8', count: 327, source: 'Google' },

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Pequeños datos del hero ---------- */
    heroFacts: [
        'Café de origen peruano',
        'Tueste propio cada semana',
        'Opciones veganas y sin gluten'
    ],

    /* ---------- Cinta de especialidades ---------- */
    marquee: [
        'Café de especialidad',
        'Repostería casera',
        'Brunch hasta las 4',
        'Tueste artesanal',
        'Terraza pet friendly',
        'Wifi y enchufes'
    ],

    /* ---------- Según la hora ----------
       La página abre automáticamente el momento que corresponde a la hora de Lima. */
    moments: [
        {
            id: 'manana', name: 'Mañana', hours: '7:00 – 11:30', from: '00:00', to: '11:30',
            eyebrow: 'Antes del trabajo',
            title: 'Desayunos que se toman su tiempo',
            text: 'Pan recién horneado, huevos al gusto y el primer café del día preparado como debe ser. Si vienes antes de las 10, todavía huele a croissant.',
            image: 'assets/images/products/avocado-toast.jpg',
            items: [
                ['Desayuno La Terraza (café, jugo, huevos y tostada)', 24],
                ['Croissant de mantequilla', 9],
                ['Flat white', 12]
            ],
            cta: 'Quiero desayunar'
        },
        {
            id: 'mediodia', name: 'Mediodía', hours: '11:30 – 15:30', from: '11:30', to: '15:30',
            eyebrow: 'Pausa de almuerzo',
            title: 'Almuerzos ligeros, café de verdad',
            text: 'Sándwiches en pan de masa madre, bowls y tostas preparadas al momento. La combinación perfecta para una pausa sin salir del centro.',
            image: 'assets/images/products/sandwich.jpg',
            items: [
                ['Sándwich de pollo al pesto + café', 24],
                ['Bowl de temporada', 21],
                ['Limonada de la casa', 10]
            ],
            price: 24,
            priceNote: 'Combo del mediodía',
            cta: 'Reservar mi almuerzo'
        },
        {
            id: 'tarde', name: 'Tarde', hours: '15:30 – cierre', from: '15:30', to: '24:00',
            eyebrow: 'La hora dorada',
            title: 'Filtrado, postre y sobremesa',
            text: 'La luz baja, la terraza se llena y la barra huele a canela. Ven a trabajar sin prisa o a conversar hasta que cierren.',
            image: 'assets/images/products/cinnamon-roll.jpg',
            items: [
                ['Filtrado V60 del día', 13],
                ['Roll de canela', 10],
                ['Cheesecake de maracuyá', 16]
            ],
            cta: 'Separar mi mesa'
        }
    ],

    /* ---------- Los favoritos ---------- */
    favorites: [
        {
            name: 'Flat white',
            price: 12,
            description: 'Doble espresso y leche microtexturizada. El equilibrio justo.',
            photo: 'assets/images/products/flat-white.jpg',
            tag: 'El más pedido'
        },
        {
            name: 'Tostada de palta',
            price: 18,
            description: 'Pan de masa madre, palta, huevo poché y semillas tostadas.',
            photo: 'assets/images/products/avocado-toast.jpg',
            tag: 'Brunch'
        },
        {
            name: 'Roll de canela',
            price: 10,
            description: 'Recién horneado, con glaseado de la casa y un toque de cardamomo.',
            photo: 'assets/images/products/cinnamon-roll.jpg',
            tag: 'Del horno'
        }
    ],

    /* ---------- La carta ----------
       Cada categoría puede tener una foto y una nota.
       En los productos, photo y tag son opcionales. */
    categories: [
        {
            id: 'cafes', name: 'Cafés de especialidad',
            image: 'assets/images/categories/cafes.jpg',
            note: 'Espresso, leche texturizada y café de origen. También con leche de avena, almendra o deslactosada.'
        },
        {
            id: 'frias', name: 'Bebidas frías',
            image: 'assets/images/categories/frias.jpg',
            note: 'Para los días de sol arequipeño: café helado, matcha y jugos frescos preparados al momento.'
        },
        {
            id: 'desayunos', name: 'Desayunos y brunch',
            image: 'assets/images/categories/desayunos.jpg',
            note: 'Servimos desayunos hasta las 12:30 y brunch todo el día. Huevos, pan de masa madre y fruta de estación.'
        },
        {
            id: 'salados', name: 'Sándwiches y tostas',
            image: 'assets/images/categories/salados.jpg',
            note: 'Pan de masa madre horneado en casa, rellenos frescos y ensaladas para acompañar.'
        },
        {
            id: 'postres', name: 'Postres y horneados',
            image: 'assets/images/categories/postres.jpg',
            note: 'Todo se hornea aquí, cada mañana. Si algo se acaba, es porque estaba fresco.'
        },
        {
            id: 'tes', name: 'Tés e infusiones',
            image: 'assets/images/categories/tes.jpg',
            note: 'Hojas sueltas, infusiones locales y chocolate caliente para las tardes frías.'
        }
    ],
    menu: [
        /* Cafés */
        { name: 'Espresso', category: 'cafes', price: 7, description: 'Doble shot de nuestro blend de temporada. Notas a cacao, panela y naranja.', photo: 'assets/images/products/espresso.jpg', tag: 'Clásico' },
        { name: 'Cortado', category: 'cafes', price: 9, description: 'Espresso con un toque de leche texturizada. Corto, dulce e intenso.' },
        { name: 'Cappuccino', category: 'cafes', price: 11, description: 'Espresso, leche y una espuma generosa. Con cacao espolvoreado.' },
        { name: 'Flat white', category: 'cafes', price: 12, description: 'Doble espresso y leche microtexturizada. Equilibrado y sedoso.', photo: 'assets/images/products/flat-white.jpg', tag: 'Favorito' },
        { name: 'Latte de avena', category: 'cafes', price: 14, description: 'Espresso doble, leche de avena y canela. Nuestro más pedido.', photo: 'assets/images/products/latte.jpg', tag: 'De la casa' },
        { name: 'Mocha de cacao', category: 'cafes', price: 14, description: 'Espresso, chocolate al 70% y leche texturizada.' },
        { name: 'Filtrado V60', category: 'cafes', price: 13, description: 'Café de origen peruano preparado al momento. Pregunta por el origen de la semana.', tag: 'Single origin' },
        { name: 'Cold brew', category: 'cafes', price: 13, description: 'Extracción en frío de 18 horas. Suave, dulce y con cuerpo.', photo: 'assets/images/products/cold-brew.jpg' },

        /* Frías */
        { name: 'Iced latte', category: 'frias', price: 13, description: 'Espresso doble, leche fría y hielo. También con leche de avena.', photo: 'assets/images/products/iced-latte.jpg', tag: 'Refrescante' },
        { name: 'Cold brew tónica', category: 'frias', price: 15, description: 'Cold brew, agua tónica y una rodaja de naranja. Muy refrescante.' },
        { name: 'Espresso tonic', category: 'frias', price: 14, description: 'Espresso sobre hielo y tónica, con notas cítricas.' },
        { name: 'Matcha latte', category: 'frias', price: 15, description: 'Matcha ceremonial, leche o bebida vegetal y hielo.', photo: 'assets/images/products/matcha.jpg', tag: 'Veggie' },
        { name: 'Chai latte', category: 'frias', price: 14, description: 'Té negro especiado, canela, cardamomo y leche.' },
        { name: 'Limonada de la casa', category: 'frias', price: 10, description: 'Limón, hierbabuena y un toque de panela.' },
        { name: 'Jugo de naranja', category: 'frias', price: 12, description: 'Naranjas exprimidas al momento, sin azúcar añadida.', photo: 'assets/images/products/orange-juice.jpg' },
        { name: 'Smoothie de fresa', category: 'frias', price: 14, description: 'Fresa, plátano, yogur y un chorrito de miel.' },

        /* Desayunos */
        { name: 'Croissant de mantequilla', category: 'desayunos', price: 9, description: 'Horneado cada mañana. Crujiente por fuera y mantecoso por dentro.', photo: 'assets/images/products/croissant.jpg', tag: 'Recién horneado' },
        { name: 'Tostada de palta', category: 'desayunos', price: 18, description: 'Pan de masa madre, palta, huevo poché y semillas tostadas.', photo: 'assets/images/products/avocado-toast.jpg' },
        { name: 'Panqueques de la casa', category: 'desayunos', price: 20, description: 'Torre de panqueques con plátano, miel de chancaca y almendras.', photo: 'assets/images/products/pancakes.jpg' },
        { name: 'Bowl de frutas y yogur', category: 'desayunos', price: 16, description: 'Frutas de estación, yogur griego, granola y miel.' },
        { name: 'Huevos al gusto', category: 'desayunos', price: 17, description: 'Revueltos, fritos o poché, con pan de masa madre y ensalada.' },
        { name: 'Desayuno La Terraza', category: 'desayunos', price: 24, description: 'Café, jugo de naranja, huevos, tostada y mermelada de la casa.', tag: 'Completo' },
        { name: 'Tostada de tomate y albahaca', category: 'desayunos', price: 14, description: 'Pan de masa madre, tomate fresco, albahaca y aceite de oliva.' },

        /* Salados */
        { name: 'Sándwich de pollo al pesto', category: 'salados', price: 19, description: 'Pollo deshilachado, pesto de albahaca, tomate y lechuga en pan de masa madre.', photo: 'assets/images/products/sandwich.jpg', tag: 'Favorito' },
        { name: 'Croissant de jamón y queso', category: 'salados', price: 16, description: 'Croissant de mantequilla con jamón inglés, queso andino y mostaza.' },
        { name: 'Tosta caprese', category: 'salados', price: 18, description: 'Tomate, mozzarella, albahaca y pesto sobre pan tostado.' },
        { name: 'Focaccia de la casa', category: 'salados', price: 20, description: 'Focaccia recién horneada con verduras asadas y queso de cabra.' },
        { name: 'Sándwich de pavo y palta', category: 'salados', price: 19, description: 'Pavo, palta, queso crema y tomate en pan de semillas.' },
        { name: 'Ensalada de la huerta', category: 'salados', price: 21, description: 'Hojas de estación, palta, garbanzos, queso y vinagreta de limón.', tag: 'Veggie' },
        { name: 'Sopa del día', category: 'salados', price: 12, description: 'Preparada cada mañana con verduras de mercado. Consulta la opción del día.' },

        /* Postres */
        { name: 'Tiramisú casero', category: 'postres', price: 16, description: 'Mascarpone, espresso de la casa y cacao amargo.' },
        { name: 'Cheesecake de maracuyá', category: 'postres', price: 16, description: 'Base crocante y coulis de maracuyá fresco.', photo: 'assets/images/products/cheesecake.jpg' },
        { name: 'Brownie con helado', category: 'postres', price: 15, description: 'Brownie de chocolate al 70% con helado de vainilla.', photo: 'assets/images/products/brownie.jpg' },
        { name: 'Roll de canela', category: 'postres', price: 10, description: 'Recién horneado, con glaseado de la casa y un toque de cardamomo.', photo: 'assets/images/products/cinnamon-roll.jpg', tag: 'Favorito' },
        { name: 'Galletas de avena', category: 'postres', price: 6, description: 'Con chocolate y nueces. Perfectas para acompañar el café.' },
        { name: 'Tarta del día', category: 'postres', price: 14, description: 'Pregunta por la tarta recién horneada de hoy.' },

        /* Tés */
        { name: 'Té negro', category: 'tes', price: 7, description: 'Hojas sueltas de Ceilán, servido en tetera.' },
        { name: 'Té verde', category: 'tes', price: 7, description: 'Suave, vegetal y fresco. Ideal sin azúcar.' },
        { name: 'Manzanilla', category: 'tes', price: 6, description: 'Infusión de manzanilla peruana, relajante y aromática.' },
        { name: 'Chai de la casa', category: 'tes', price: 12, description: 'Té negro, jengibre, canela, cardamomo y leche.' },
        { name: 'Matcha', category: 'tes', price: 15, description: 'Matcha ceremonial batido a mano.', photo: 'assets/images/products/matcha.jpg', tag: 'Veggie' },
        { name: 'Chocolate caliente', category: 'tes', price: 12, description: 'Chocolate al 70% con leche y un toque de canela.' },
        { name: 'Infusión de hierbas', category: 'tes', price: 7, description: 'Mezcla de hierbabuena, cedrón y flores de manzanilla.' }
    ],

    /* ---------- Café en grano ---------- */
    beans: [
        {
            name: 'Blend de la casa',
            weight: '250 g',
            price: 32,
            description: 'Chocolate, panela y naranja. Molienda a elección para tu cafetera.',
            tag: 'Para casa'
        },
        {
            name: 'Blend de la casa',
            weight: '500 g',
            price: 58,
            description: 'El doble de café para compartir. Tueste medio, ideal para espresso y prensa.',
            tag: 'Ahorra S/ 6'
        },
        {
            name: 'Suscripción mensual',
            weight: '2 × 250 g',
            price: 110,
            description: 'Dos bolsas al mes, tostadas a pedido. Cancela cuando quieras.',
            tag: 'Suscripción'
        }
    ],
    beansNote: 'Tostamos cada lunes en pequeños lotes. Si quieres tu café en grano o molido, escríbenos y lo preparamos para el día siguiente.',

    /* ---------- Galería ---------- */
    gallery: [
        { image: 'assets/images/gallery/gallery-1.jpg', alt: 'Salón amplio de La Terraza Café con mesas de madera', caption: 'El salón, por la mañana' },
        { image: 'assets/images/gallery/gallery-2.jpg', alt: 'Barista preparando café filtrado en la barra', caption: 'La barra de filtrados' },
        { image: 'assets/images/gallery/gallery-5.jpg', alt: 'Dos tazas de café con leche entre plantas', caption: 'Café entre plantas' },
        { image: 'assets/images/gallery/gallery-3.jpg', alt: 'Mesa con prensa francesa junto a la ventana', caption: 'La mesa junto a la ventana' },
        { image: 'assets/images/gallery/gallery-4.jpg', alt: 'Letrero de café iluminado en el interior', caption: 'La hora dorada' },
        { image: 'assets/images/gallery/gallery-6.jpg', alt: 'Barra de café con máquina de espresso', caption: 'Nuestra barra' }
    ],

    /* ---------- Opiniones ---------- */
    testimonials: [
        { quote: 'El mejor flat white de Arequipa. El café se siente fresco y la atención, súper cálida. Ya soy cliente fijo.', name: 'María G.', detail: 'Google · hace 2 semanas' },
        { quote: 'Vine a trabajar por la tarde y me quedé hasta el cierre. Buen wifi, enchufes y el roll de canela es peligroso.', name: 'Diego R.', detail: 'Google · hace 1 mes' },
        { quote: 'El desayuno La Terraza es casero de verdad. Se nota que todo se prepara al momento. Volveré por el brunch.', name: 'Lucía F.', detail: 'Google · hace 3 semanas' }
    ],

    /* ---------- Preguntas frecuentes ---------- */
    faq: [
        { q: '¿Necesito reservar para venir?', a: 'No es obligatorio. Las mesas se asignan por orden de llegada, pero los fines de semana y para grupos de 5 a más te recomendamos reservar por WhatsApp.' },
        { q: '¿Tienen opciones veganas o sin gluten?', a: 'Sí. Tenemos leche de avena y almendra, opciones de brunch vegetarianas y postres sin gluten según el día. Avísanos al reservar y te contamos las opciones disponibles.' },
        { q: '¿Puedo trabajar o estudiar en el café?', a: 'Claro. Tenemos wifi, enchufes en varias mesas y la terraza es el lugar favorito para quedarse. Solo te pedimos mantener las llamadas en un tono bajo.' },
        { q: '¿Aceptan mascotas?', a: 'Sí, en la terraza son bienvenidas. Tenemos un bebedero y premios para perros. Dentro del salón, solo con correa y junto a tu mesa.' },
        { q: '¿Venden café en grano para llevar?', a: 'Sí. Vendemos nuestro blend de la casa en bolsas de 250 g y 500 g, en grano o molido. También puedes suscribirte para recibirlo cada mes.' },
        { q: '¿Tienen wifi y estacionamiento?', a: 'El wifi es libre y rápido. No contamos con estacionamiento propio, pero hay playas de estacionamiento a media cuadra sobre la calle San Martín.' }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera información sobre La Terraza Café.',
        reserva: 'Hola, quiero reservar una mesa en La Terraza Café.',
        plato: 'Hola, quiero consultar por: ',
        grano: 'Hola, quisiera pedir café en grano de La Terraza Café.'
    }
};
