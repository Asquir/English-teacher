// ============================================================
// KTUIN ENGLISH TEACHER — App Data
// ============================================================

const APP_DATA = {

  // ── LEVELS ──────────────────────────────────────────────
  levels: [
    { id: 1, name: "Básico",      emoji: "🌱", xpRequired: 0,    color: "#4ade80" },
    { id: 2, name: "Elemental",   emoji: "📗", xpRequired: 200,  color: "#60a5fa" },
    { id: 3, name: "Intermedio",  emoji: "⚡", xpRequired: 500,  color: "#f59e0b" },
    { id: 4, name: "Avanzado",    emoji: "🔥", xpRequired: 900,  color: "#f97316" },
    { id: 5, name: "Experto",     emoji: "🏆", xpRequired: 1400, color: "#e94560" },
  ],

  // ══════════════════════════════════════════════════════════
  // LEVEL 1 — BÁSICO
  // ══════════════════════════════════════════════════════════
  level1: {

    vocabulary: [
      // Saludos
      { en: "Hello",          es: "Hola",                    emoji: "👋", category: "Saludos" },
      { en: "Hi",             es: "Hola (informal)",         emoji: "😊", category: "Saludos" },
      { en: "Good morning",   es: "Buenos días",             emoji: "🌅", category: "Saludos" },
      { en: "Good afternoon", es: "Buenas tardes",           emoji: "☀️", category: "Saludos" },
      { en: "Good evening",   es: "Buenas tardes/noches",    emoji: "🌆", category: "Saludos" },
      { en: "Goodbye",        es: "Adiós",                   emoji: "👋", category: "Saludos" },
      { en: "See you later",  es: "Hasta luego",             emoji: "🙂", category: "Saludos" },
      { en: "Thank you",      es: "Gracias",                 emoji: "🙏", category: "Saludos" },
      { en: "You're welcome", es: "De nada",                 emoji: "😄", category: "Saludos" },
      { en: "Please",         es: "Por favor",               emoji: "🤝", category: "Saludos" },
      { en: "Excuse me",      es: "Perdona / Disculpe",      emoji: "🙋", category: "Saludos" },
      { en: "Sorry",          es: "Lo siento",               emoji: "😔", category: "Saludos" },

      // Números
      { en: "One — 1",        es: "Uno",    emoji: "1️⃣", category: "Números" },
      { en: "Two — 2",        es: "Dos",    emoji: "2️⃣", category: "Números" },
      { en: "Three — 3",      es: "Tres",   emoji: "3️⃣", category: "Números" },
      { en: "Four — 4",       es: "Cuatro", emoji: "4️⃣", category: "Números" },
      { en: "Five — 5",       es: "Cinco",  emoji: "5️⃣", category: "Números" },
      { en: "Six — 6",        es: "Seis",   emoji: "6️⃣", category: "Números" },
      { en: "Seven — 7",      es: "Siete",  emoji: "7️⃣", category: "Números" },
      { en: "Eight — 8",      es: "Ocho",   emoji: "8️⃣", category: "Números" },
      { en: "Nine — 9",       es: "Nueve",  emoji: "9️⃣", category: "Números" },
      { en: "Ten — 10",       es: "Diez",   emoji: "🔟", category: "Números" },
      { en: "Twenty — 20",    es: "Veinte",   emoji: "💲", category: "Números" },
      { en: "Thirty — 30",    es: "Treinta",  emoji: "💲", category: "Números" },
      { en: "Forty — 40",     es: "Cuarenta", emoji: "💲", category: "Números" },
      { en: "Fifty — 50",     es: "Cincuenta",emoji: "💲", category: "Números" },
      { en: "Sixty — 60",     es: "Sesenta",  emoji: "💲", category: "Números" },
      { en: "Seventy — 70",   es: "Setenta",  emoji: "💲", category: "Números" },
      { en: "Eighty — 80",    es: "Ochenta",  emoji: "💲", category: "Números" },
      { en: "Ninety — 90",    es: "Noventa",  emoji: "💲", category: "Números" },
      { en: "One hundred — 100", es: "Cien", emoji: "💯", category: "Números" },

      // Colores
      { en: "Black",   es: "Negro",      emoji: "⬛", category: "Colores" },
      { en: "White",   es: "Blanco",     emoji: "⬜", category: "Colores" },
      { en: "Silver",  es: "Plateado",   emoji: "🔘", category: "Colores" },
      { en: "Gold",    es: "Dorado",     emoji: "🟡", category: "Colores" },
      { en: "Blue",    es: "Azul",       emoji: "🔵", category: "Colores" },
      { en: "Red",     es: "Rojo",       emoji: "🔴", category: "Colores" },
      { en: "Green",   es: "Verde",      emoji: "🟢", category: "Colores" },
      { en: "Grey",    es: "Gris",       emoji: "🩶", category: "Colores" },
      { en: "Rose gold", es: "Oro rosado", emoji: "🌸", category: "Colores" },
      { en: "Space grey", es: "Gris espacial", emoji: "🌌", category: "Colores" },

      // Tallas / Tamaños
      { en: "Small",    es: "Pequeño/a",    emoji: "🤏", category: "Tamaños" },
      { en: "Medium",   es: "Mediano/a",    emoji: "✋", category: "Tamaños" },
      { en: "Large",    es: "Grande",       emoji: "🙌", category: "Tamaños" },
      { en: "Extra large", es: "Extra grande", emoji: "👐", category: "Tamaños" },
      { en: "Slim",     es: "Delgado/fino", emoji: "📏", category: "Tamaños" },
    ],

    phrases: [
      { en: "Can I help you?",               es: "¿Puedo ayudarte?",                    tip: "Frase clave para saludar a un cliente" },
      { en: "How much is this?",             es: "¿Cuánto cuesta esto?",                tip: "Pregunta de precio básica" },
      { en: "Do you have...?",               es: "¿Tenéis...? / ¿Tienen...?",           tip: "Para preguntar por disponibilidad" },
      { en: "I'm looking for...",            es: "Estoy buscando...",                   tip: "Frase que usa mucho el cliente" },
      { en: "Here you go.",                  es: "Aquí tienes.",                        tip: "Al entregar algo al cliente" },
      { en: "This way, please.",             es: "Por aquí, por favor.",                tip: "Para guiar al cliente" },
      { en: "Just a moment, please.",        es: "Un momento, por favor.",              tip: "Cuando necesitas tiempo" },
      { en: "Of course!",                    es: "¡Por supuesto!",                      tip: "Muestra disposición" },
      { en: "No problem.",                   es: "No hay problema.",                    tip: "Respuesta tranquilizadora" },
      { en: "Have a nice day!",              es: "¡Que tengas un buen día!",            tip: "Despedida amigable" },
      { en: "Is there anything else?",       es: "¿Necesitas algo más?",               tip: "Para ofrecer más ayuda" },
      { en: "Let me check for you.",         es: "Déjame comprobarlo.",                 tip: "Cuando buscas información" },
    ],

    grammar: [
      {
        title: "Preguntas con Do / Does",
        explanation: "En inglés usamos 'Do' para hacer preguntas con I/You/We/They y 'Does' para He/She/It.",
        examples: [
          { en: "Do you have this in black?",    es: "¿Tienes esto en negro?" },
          { en: "Does it come with a charger?",  es: "¿Viene con cargador?" },
          { en: "Do you accept cards?",          es: "¿Aceptáis tarjetas?" },
        ],
        rule: "Do/Does + sujeto + verbo infinitivo"
      },
      {
        title: "El artículo 'the' vs 'a/an'",
        explanation: "'The' es para cosas específicas. 'A/An' es para cosas en general (a = consonante, an = vocal).",
        examples: [
          { en: "Do you have a charger?",        es: "¿Tienes un cargador? (cualquiera)" },
          { en: "The charger is over here.",     es: "El cargador está aquí. (uno concreto)" },
          { en: "I need an adapter.",            es: "Necesito un adaptador." },
        ],
        rule: "a/an = cualquier cosa | the = algo específico"
      },
      {
        title: "Presente Simple para el trabajo",
        explanation: "Usamos el presente simple para describir lo que hacemos normalmente en la tienda.",
        examples: [
          { en: "We sell phones and laptops.",   es: "Vendemos teléfonos y portátiles." },
          { en: "The store opens at 9.",         es: "La tienda abre a las 9." },
          { en: "I work at Ktuin.",              es: "Trabajo en Ktuin." },
        ],
        rule: "Sujeto + verbo (+ s en 3ª persona singular)"
      },
    ],

    quiz: [
      { question: "¿Cómo se dice 'Buenos días' en inglés?",     options: ["Good afternoon", "Good morning", "Good evening", "Hello"], answer: 1 },
      { question: "¿Qué significa 'Can I help you?'",            options: ["¿Cuánto cuesta?", "¿Tienes esto?", "¿Puedo ayudarte?", "¡Hasta luego!"], answer: 2 },
      { question: "¿Cómo se dice 'Negro' en inglés?",           options: ["White", "Grey", "Silver", "Black"], answer: 3 },
      { question: "¿Qué número es 'Fifty'?",                    options: ["15", "40", "50", "60"], answer: 2 },
      { question: "¿Cómo se dice 'De nada' en inglés?",         options: ["Thank you", "Please", "You're welcome", "Sorry"], answer: 2 },
      { question: "¿Qué significa 'I'm looking for...'?",       options: ["Estoy comprando...", "Estoy buscando...", "Necesito...", "¿Tienes...?"], answer: 1 },
      { question: "¿Cómo se dice 'Plateado' en inglés?",        options: ["Gold", "Grey", "Silver", "White"], answer: 2 },
      { question: "¿Qué significa 'Have a nice day'?",          options: ["Buenos días", "Buenas noches", "¡Que tengas un buen día!", "Hasta mañana"], answer: 2 },
      { question: "'Do you have...?' se usa para...",            options: ["Preguntar el precio", "Preguntar disponibilidad", "Pedir ayuda", "Despedirse"], answer: 1 },
      { question: "¿Cómo se dice 'Pequeño' en inglés?",        options: ["Large", "Medium", "Slim", "Small"], answer: 3 },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2 — ELEMENTAL
  // ══════════════════════════════════════════════════════════
  level2: {

    vocabulary: [
      // Productos tech
      { en: "Phone / Smartphone",   es: "Teléfono / Smartphone",   emoji: "📱", category: "Productos" },
      { en: "Laptop",               es: "Portátil",                emoji: "💻", category: "Productos" },
      { en: "Tablet",               es: "Tableta",                 emoji: "📲", category: "Productos" },
      { en: "Smartwatch",           es: "Reloj inteligente",       emoji: "⌚", category: "Productos" },
      { en: "Headphones",           es: "Auriculares (con cable)",  emoji: "🎧", category: "Productos" },
      { en: "Earbuds / AirPods",    es: "Auriculares inalámbricos",emoji: "🎵", category: "Productos" },
      { en: "Charger",              es: "Cargador",                emoji: "🔌", category: "Productos" },
      { en: "Cable",                es: "Cable",                   emoji: "🔗", category: "Productos" },
      { en: "Case / Cover",         es: "Funda",                   emoji: "📦", category: "Productos" },
      { en: "Screen protector",     es: "Protector de pantalla",   emoji: "🛡️", category: "Productos" },
      { en: "Power bank",           es: "Batería externa",         emoji: "🔋", category: "Productos" },
      { en: "Keyboard",             es: "Teclado",                 emoji: "⌨️", category: "Productos" },
      { en: "Mouse",                es: "Ratón",                   emoji: "🖱️", category: "Productos" },
      { en: "Speaker",              es: "Altavoz",                 emoji: "🔊", category: "Productos" },
      { en: "Gaming console",       es: "Consola de videojuegos",  emoji: "🎮", category: "Productos" },
      { en: "Controller",           es: "Mando",                   emoji: "🕹️", category: "Productos" },
      { en: "Adapter",              es: "Adaptador",               emoji: "🔄", category: "Productos" },
      { en: "Memory card",          es: "Tarjeta de memoria",      emoji: "💾", category: "Productos" },
      { en: "USB drive / Pendrive", es: "Lápiz USB / Pendrive",    emoji: "💿", category: "Productos" },
      { en: "Monitor",              es: "Monitor / Pantalla",      emoji: "🖥️", category: "Productos" },
      { en: "Printer",              es: "Impresora",               emoji: "🖨️", category: "Productos" },
      { en: "Router / Wi-Fi",       es: "Router / Wi-Fi",          emoji: "📡", category: "Productos" },
      { en: "SIM card",             es: "Tarjeta SIM",             emoji: "📶", category: "Productos" },
      { en: "Tripod",               es: "Trípode",                 emoji: "📸", category: "Productos" },
      { en: "Webcam",               es: "Cámara web",              emoji: "📹", category: "Productos" },

      // Pago y precios
      { en: "Price",       es: "Precio",               emoji: "🏷️", category: "Precios & Pago" },
      { en: "Discount",    es: "Descuento",            emoji: "💸", category: "Precios & Pago" },
      { en: "Receipt",     es: "Recibo / Ticket",      emoji: "🧾", category: "Precios & Pago" },
      { en: "Invoice",     es: "Factura",              emoji: "📄", category: "Precios & Pago" },
      { en: "Cash",        es: "Efectivo",             emoji: "💵", category: "Precios & Pago" },
      { en: "Card",        es: "Tarjeta",              emoji: "💳", category: "Precios & Pago" },
      { en: "Change",      es: "Cambio / Vuelta",      emoji: "🪙", category: "Precios & Pago" },
      { en: "Refund",      es: "Reembolso",            emoji: "↩️", category: "Precios & Pago" },
      { en: "Offer / Deal",es: "Oferta",               emoji: "🎯", category: "Precios & Pago" },
      { en: "Sale",        es: "Rebajas / Venta",      emoji: "🛍️", category: "Precios & Pago" },
    ],

    phrases: [
      { en: "How much does it cost?",        es: "¿Cuánto cuesta?",                         tip: "Pregunta de precio directa" },
      { en: "Do you accept cards?",          es: "¿Aceptáis tarjetas?",                     tip: "Muy común de clientes" },
      { en: "Cash or card?",                 es: "¿Efectivo o tarjeta?",                    tip: "Tú lo preguntas al cobrar" },
      { en: "Do you have a receipt?",        es: "¿Tienes el recibo?",                      tip: "Para devoluciones" },
      { en: "Let me check.",                 es: "Déjame comprobar.",                       tip: "Ganar tiempo para buscar info" },
      { en: "One moment, please.",           es: "Un momento, por favor.",                  tip: "Muy educado y profesional" },
      { en: "I'll be right back.",           es: "Ahora mismo vuelvo.",                     tip: "Cuando vas a buscar algo" },
      { en: "We have it in stock.",          es: "Lo tenemos en stock.",                    tip: "Confirmación de disponibilidad" },
      { en: "We're out of stock.",           es: "No tenemos stock.",                       tip: "Cuando no queda producto" },
      { en: "We can order it for you.",      es: "Podemos pedirlo para ti.",                tip: "Solución alternativa" },
      { en: "It's on sale.",                 es: "Está de oferta / en rebajas.",            tip: "Para destacar una oferta" },
      { en: "That comes to... euros.",       es: "Eso son... euros en total.",              tip: "Al dar el precio final" },
      { en: "Your change is... euros.",      es: "Tu cambio son... euros.",                 tip: "Al devolver el cambio" },
      { en: "Would you like a bag?",         es: "¿Quieres una bolsa?",                    tip: "Al finalizar la compra" },
      { en: "Here is your receipt.",         es: "Aquí tienes tu recibo.",                  tip: "Al acabar la transacción" },
    ],

    grammar: [
      {
        title: "Have got / Have — Tener",
        explanation: "'Have got' y 'have' significan lo mismo en presente. En inglés americano se usa 'have', en inglés británico 'have got'. Ambos son correctos.",
        examples: [
          { en: "We have got this in black.",    es: "Tenemos esto en negro." },
          { en: "Do you have a charger?",        es: "¿Tienes un cargador?" },
          { en: "I haven't got the receipt.",    es: "No tengo el recibo." },
        ],
        rule: "Have/Have got + sustantivo"
      },
      {
        title: "There is / There are — Hay",
        explanation: "'There is' se usa con singular, 'there are' con plural. Muy útil para hablar del stock.",
        examples: [
          { en: "There is one left.",            es: "Queda uno." },
          { en: "There are three models.",       es: "Hay tres modelos." },
          { en: "There isn't any stock.",        es: "No hay stock." },
        ],
        rule: "There is + singular | There are + plural"
      },
      {
        title: "Can — Poder (peticiones)",
        explanation: "'Can' expresa capacidad o petición educada. Es muy útil en atención al cliente.",
        examples: [
          { en: "Can I help you?",               es: "¿Puedo ayudarte?" },
          { en: "Can you show me...?",           es: "¿Puedes enseñarme...?" },
          { en: "We can order it for you.",      es: "Podemos pedirlo para ti." },
        ],
        rule: "Can + sujeto + verbo infinitivo"
      },
    ],

    quiz: [
      { question: "¿Cómo se dice 'Auriculares' en inglés?",         options: ["Speaker", "Headphones", "Earbuds", "Cable"], answer: 1 },
      { question: "¿Qué significa 'We're out of stock'?",           options: ["Tenemos mucho stock", "No tenemos stock", "Lo pedimos", "Está de oferta"], answer: 1 },
      { question: "¿Cómo se dice 'Batería externa'?",               options: ["Charger", "Battery", "Power bank", "Cable"], answer: 2 },
      { question: "¿Qué significa 'Cash or card?'",                 options: ["¿Efectivo o tarjeta?", "¿Precio o descuento?", "¿Recibo o factura?", "¿Grande o pequeño?"], answer: 0 },
      { question: "¿Cómo se dice 'Descuento' en inglés?",           options: ["Refund", "Sale", "Offer", "Discount"], answer: 3 },
      { question: "'I'll be right back' significa...",              options: ["Ahora mismo vuelvo", "Un momento", "Déjame comprobar", "No hay problema"], answer: 0 },
      { question: "¿Cómo se dice 'Protector de pantalla'?",        options: ["Screen saver", "Screen protector", "Screen cover", "Glass cover"], answer: 1 },
      { question: "¿Qué significa 'Here is your receipt'?",         options: ["Aquí está tu factura", "Aquí tienes tu recibo", "Aquí está el cambio", "¿Tienes recibo?"], answer: 1 },
      { question: "Para decir 'Hay tres modelos' usamos...",        options: ["There is three models", "There are three models", "There have three models", "Has three models"], answer: 1 },
      { question: "¿Cómo se dice 'Teclado'?",                      options: ["Mouse", "Monitor", "Keyboard", "Speaker"], answer: 2 },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 3 — INTERMEDIO
  // ══════════════════════════════════════════════════════════
  level3: {

    vocabulary: [
      { en: "Warranty",           es: "Garantía",                  emoji: "📋", category: "Garantía & Devoluciones" },
      { en: "Manufacturer warranty", es: "Garantía del fabricante", emoji: "🏭", category: "Garantía & Devoluciones" },
      { en: "Extended warranty",  es: "Garantía extendida",        emoji: "➕", category: "Garantía & Devoluciones" },
      { en: "Return",             es: "Devolución",                emoji: "↩️", category: "Garantía & Devoluciones" },
      { en: "Exchange",           es: "Cambio (de producto)",      emoji: "🔄", category: "Garantía & Devoluciones" },
      { en: "Repair",             es: "Reparación",                emoji: "🔧", category: "Garantía & Devoluciones" },
      { en: "Defective",          es: "Defectuoso",                emoji: "❌", category: "Garantía & Devoluciones" },
      { en: "Damaged",            es: "Dañado",                    emoji: "💔", category: "Garantía & Devoluciones" },
      { en: "Faulty",             es: "Averiado / Con fallo",      emoji: "⚠️", category: "Garantía & Devoluciones" },
      { en: "Policy",             es: "Política (de tienda)",      emoji: "📜", category: "Garantía & Devoluciones" },

      // Especificaciones técnicas
      { en: "Storage",            es: "Almacenamiento",            emoji: "💾", category: "Especificaciones" },
      { en: "RAM",                es: "Memoria RAM",               emoji: "🧠", category: "Especificaciones" },
      { en: "Processor / CPU",    es: "Procesador",                emoji: "⚙️", category: "Especificaciones" },
      { en: "Battery life",       es: "Duración de batería",       emoji: "🔋", category: "Especificaciones" },
      { en: "Screen size",        es: "Tamaño de pantalla",        emoji: "📐", category: "Especificaciones" },
      { en: "Resolution",         es: "Resolución",                emoji: "🔍", category: "Especificaciones" },
      { en: "Camera",             es: "Cámara",                    emoji: "📷", category: "Especificaciones" },
      { en: "Megapixels",         es: "Megapíxeles",               emoji: "📸", category: "Especificaciones" },
      { en: "Bluetooth",          es: "Bluetooth",                 emoji: "🔷", category: "Especificaciones" },
      { en: "Wi-Fi",              es: "Wi-Fi",                     emoji: "📶", category: "Especificaciones" },
      { en: "5G",                 es: "5G",                        emoji: "📡", category: "Especificaciones" },
      { en: "Waterproof",         es: "Resistente al agua",        emoji: "💧", category: "Especificaciones" },
      { en: "Wireless",           es: "Inalámbrico",               emoji: "📳", category: "Especificaciones" },
      { en: "Compatible",         es: "Compatible",                emoji: "✅", category: "Especificaciones" },
      { en: "Latest model",       es: "Último modelo",             emoji: "🆕", category: "Especificaciones" },
      { en: "Previous model",     es: "Modelo anterior",           emoji: "⏮️", category: "Especificaciones" },
      { en: "Upgraded",           es: "Mejorado / Actualizado",    emoji: "⬆️", category: "Especificaciones" },
      { en: "Lightweight",        es: "Ligero",                    emoji: "🪶", category: "Especificaciones" },
      { en: "Durable",            es: "Duradero / Resistente",     emoji: "💪", category: "Especificaciones" },
      { en: "Refurbished",        es: "Reacondicionado",           emoji: "♻️", category: "Especificaciones" },
    ],

    phrases: [
      { en: "This model has a 48MP camera.",           es: "Este modelo tiene una cámara de 48MP.",      tip: "Describir especificaciones" },
      { en: "The battery lasts up to 12 hours.",       es: "La batería dura hasta 12 horas.",            tip: "Duración de batería" },
      { en: "It's compatible with iOS and Android.",   es: "Es compatible con iOS y Android.",           tip: "Compatibilidad" },
      { en: "It comes with a 2-year warranty.",        es: "Viene con 2 años de garantía.",              tip: "Información de garantía" },
      { en: "What's the difference between these two?",es: "¿Cuál es la diferencia entre estos dos?",   tip: "Pregunta de comparación" },
      { en: "Which one do you recommend?",             es: "¿Cuál recomiendas?",                        tip: "El cliente pide consejo" },
      { en: "Is this the latest model?",               es: "¿Es el último modelo?",                    tip: "Pregunta sobre novedad" },
      { en: "I'd like to return this.",                es: "Me gustaría devolver esto.",                 tip: "Inicio de devolución" },
      { en: "It's not working properly.",              es: "No funciona bien.",                         tip: "Queja de producto" },
      { en: "Can I exchange it?",                      es: "¿Puedo cambiarlo?",                        tip: "Cambio de producto" },
      { en: "The screen is cracked.",                  es: "La pantalla está rota.",                    tip: "Describir daño" },
      { en: "It stopped charging.",                    es: "Ha dejado de cargar.",                      tip: "Problema técnico" },
      { en: "This model is better value for money.",   es: "Este modelo tiene mejor relación calidad-precio.", tip: "Comparación de valor" },
      { en: "The main difference is the storage.",     es: "La diferencia principal es el almacenamiento.", tip: "Explicar diferencias" },
      { en: "Both models are very similar.",           es: "Ambos modelos son muy similares.",           tip: "Comparación de modelos" },
    ],

    grammar: [
      {
        title: "Comparativos — Comparar productos",
        explanation: "Para comparar dos cosas usamos: adjetivo corto + '-er' + than, o 'more' + adjetivo largo + 'than'.",
        examples: [
          { en: "This phone is cheaper than that one.",    es: "Este móvil es más barato que ese." },
          { en: "The battery is longer on this model.",    es: "La batería dura más en este modelo." },
          { en: "This laptop is more powerful than the other.", es: "Este portátil es más potente que el otro." },
        ],
        rule: "Adjetivo corto + -er + than | more + adjetivo largo + than"
      },
      {
        title: "Would like — Desear algo (educado)",
        explanation: "'Would like' es la forma educada de 'want'. Se usa mucho en atención al cliente.",
        examples: [
          { en: "I would like to return this.",     es: "Me gustaría devolver esto." },
          { en: "Would you like a bag?",            es: "¿Le gustaría una bolsa?" },
          { en: "I'd like to see the laptop.",      es: "Me gustaría ver el portátil." },
        ],
        rule: "I'd like + to + infinitivo | Would you like + sustantivo?"
      },
      {
        title: "Present Perfect — Experiencia reciente",
        explanation: "Usamos el Present Perfect para hablar de acciones que empezaron en el pasado y tienen efecto ahora. Muy útil para quejas.",
        examples: [
          { en: "It has stopped working.",          es: "Ha dejado de funcionar." },
          { en: "I have already checked.",          es: "Ya lo he comprobado." },
          { en: "The screen has cracked.",          es: "La pantalla se ha roto." },
        ],
        rule: "Have/Has + participio pasado (-ed o irregular)"
      },
    ],

    quiz: [
      { question: "¿Cómo se dice 'Garantía' en inglés?",                options: ["Warranty", "Policy", "Return", "Insurance"], answer: 0 },
      { question: "¿Qué significa 'It's not working properly'?",        options: ["Es el último modelo", "No funciona bien", "No está disponible", "Es defectuoso"], answer: 1 },
      { question: "'I'd like to return this' significa...",             options: ["Me gustaría cambiarlo", "Me gustaría devolverlo", "Me gustaría repararlo", "Me gustaría comprarlo"], answer: 1 },
      { question: "Para comparar dos teléfonos usamos...",              options: ["more cheap than", "cheaper than", "most cheap", "cheap that"], answer: 1 },
      { question: "¿Cómo se dice 'Reacondicionado'?",                  options: ["Refurbished", "Repaired", "Renewed", "Recycled"], answer: 0 },
      { question: "'The battery lasts up to 12 hours' significa...",    options: ["La batería tarda 12 horas", "La batería dura hasta 12 horas", "La batería tiene 12 horas", "La batería carga en 12 horas"], answer: 1 },
      { question: "¿Cómo se dice 'Almacenamiento'?",                   options: ["Memory", "RAM", "Storage", "Processor"], answer: 2 },
      { question: "'Have/Has + participio' es el...",                   options: ["Pasado simple", "Present Perfect", "Futuro", "Condicional"], answer: 1 },
      { question: "¿Qué significa 'Which one do you recommend?'",       options: ["¿Cuál cuesta más?", "¿Cuál es el último?", "¿Cuál recomiendas?", "¿Cuántos hay?"], answer: 2 },
      { question: "¿Cómo se dice 'Resistente al agua'?",               options: ["Wireless", "Durable", "Waterproof", "Lightweight"], answer: 2 },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4 — AVANZADO
  // ══════════════════════════════════════════════════════════
  level4: {

    vocabulary: [
      { en: "Upsell",              es: "Venta adicional / Upselling",  emoji: "📈", category: "Ventas avanzadas" },
      { en: "Accessory",           es: "Accesorio",                    emoji: "🎁", category: "Ventas avanzadas" },
      { en: "Bundle",              es: "Pack / Conjunto",              emoji: "📦", category: "Ventas avanzadas" },
      { en: "Promotion",           es: "Promoción",                    emoji: "🎉", category: "Ventas avanzadas" },
      { en: "Loyalty program",     es: "Programa de fidelidad",        emoji: "⭐", category: "Ventas avanzadas" },
      { en: "Trade-in",            es: "Canjear / Dar el viejo a cuenta", emoji: "♻️", category: "Ventas avanzadas" },
      { en: "Instalment / Finance",es: "Pago a plazos / Financiación", emoji: "💰", category: "Ventas avanzadas" },
      { en: "Best-seller",         es: "El más vendido",               emoji: "🥇", category: "Ventas avanzadas" },
      { en: "Popular choice",      es: "Opción popular",               emoji: "👍", category: "Ventas avanzadas" },
      { en: "Customer review",     es: "Opinión de cliente",           emoji: "⭐", category: "Ventas avanzadas" },

      // Reparaciones
      { en: "Technical support",   es: "Soporte técnico",             emoji: "🛠️", category: "Reparaciones" },
      { en: "Diagnosis",           es: "Diagnóstico",                 emoji: "🔬", category: "Reparaciones" },
      { en: "Spare parts",         es: "Piezas de repuesto",          emoji: "⚙️", category: "Reparaciones" },
      { en: "Estimate",            es: "Presupuesto",                 emoji: "📊", category: "Reparaciones" },
      { en: "Lead time",           es: "Tiempo de entrega / espera",  emoji: "⏱️", category: "Reparaciones" },
      { en: "Drop off",            es: "Dejar el dispositivo",        emoji: "📥", category: "Reparaciones" },
      { en: "Pick up",             es: "Recoger el dispositivo",      emoji: "📤", category: "Reparaciones" },
      { en: "Software issue",      es: "Problema de software",        emoji: "💻", category: "Reparaciones" },
      { en: "Hardware issue",      es: "Problema de hardware",        emoji: "🔩", category: "Reparaciones" },
      { en: "Factory reset",       es: "Restablecimiento de fábrica", emoji: "🔄", category: "Reparaciones" },

      // Vocabulario técnico avanzado
      { en: "Operating system",    es: "Sistema operativo",           emoji: "⚙️", category: "Técnico avanzado" },
      { en: "Update / Upgrade",    es: "Actualización",               emoji: "⬆️", category: "Técnico avanzado" },
      { en: "Backup",              es: "Copia de seguridad",          emoji: "☁️", category: "Técnico avanzado" },
      { en: "Cloud storage",       es: "Almacenamiento en la nube",   emoji: "🌥️", category: "Técnico avanzado" },
      { en: "Sync",                es: "Sincronizar",                 emoji: "🔁", category: "Técnico avanzado" },
      { en: "Data transfer",       es: "Transferencia de datos",      emoji: "📡", category: "Técnico avanzado" },
      { en: "Firewall",            es: "Cortafuegos",                 emoji: "🔒", category: "Técnico avanzado" },
      { en: "Antivirus",           es: "Antivirus",                   emoji: "🛡️", category: "Técnico avanzado" },
      { en: "App",                 es: "Aplicación",                  emoji: "📱", category: "Técnico avanzado" },
      { en: "Bandwidth",           es: "Ancho de banda",              emoji: "📶", category: "Técnico avanzado" },
    ],

    phrases: [
      { en: "We also have a great case to go with that.",    es: "También tenemos una funda genial para eso.",      tip: "Upselling de accesorios" },
      { en: "You might also like...",                        es: "También podría interesarte...",                   tip: "Sugerencia adicional" },
      { en: "This accessory goes perfectly with that phone.",es: "Este accesorio va perfecto con ese teléfono.",    tip: "Combinar productos" },
      { en: "This is covered under warranty.",               es: "Esto está cubierto por garantía.",               tip: "Confirmar garantía" },
      { en: "I'm afraid this is not covered by warranty.",   es: "Me temo que esto no está cubierto por garantía.",tip: "Dar mala noticia con educación" },
      { en: "We can repair it. It will take about 3 days.",  es: "Podemos repararlo. Tardará unos 3 días.",         tip: "Información de reparación" },
      { en: "Let me give you a free estimate first.",        es: "Primero déjame darte un presupuesto gratuito.",   tip: "Presupuesto previo" },
      { en: "Our most popular option is...",                 es: "Nuestra opción más popular es...",               tip: "Recomendar el best-seller" },
      { en: "A lot of our customers choose...",              es: "Muchos de nuestros clientes eligen...",          tip: "Prueba social" },
      { en: "Would you like to trade in your old device?",   es: "¿Te gustaría dar tu dispositivo viejo a cuenta?",tip: "Proponer trade-in" },
      { en: "We offer 0% finance over 12 months.",           es: "Ofrecemos financiación al 0% en 12 meses.",      tip: "Presentar financiación" },
      { en: "I completely understand your frustration.",     es: "Entiendo perfectamente tu frustración.",         tip: "Empatía con el cliente" },
      { en: "I'm going to do everything I can to help you.", es: "Voy a hacer todo lo posible para ayudarte.",     tip: "Mostrar compromiso" },
      { en: "Let me speak with my manager.",                 es: "Déjame hablar con mi responsable.",              tip: "Escalar un problema" },
      { en: "As a gesture of goodwill, we can offer...",     es: "Como gesto de buena voluntad, podemos ofrecer...",tip: "Compensación al cliente" },
    ],

    grammar: [
      {
        title: "Condicional — If sentences",
        explanation: "El primer condicional (real) usa 'if + present, will + infinitivo'. Muy útil para hacer ofertas y explicar condiciones.",
        examples: [
          { en: "If you buy this case, you'll get a discount.", es: "Si compras esta funda, tendrás un descuento." },
          { en: "If we have it in stock, I'll call you.",       es: "Si lo tenemos en stock, te llamaré." },
          { en: "If it's under warranty, we'll fix it for free.", es: "Si está en garantía, lo repararemos gratis." },
        ],
        rule: "If + presente simple → will + infinitivo"
      },
      {
        title: "Modales de obligación — Must / Should / Have to",
        explanation: "Estas palabras expresan obligación o recomendación. Útiles para explicar políticas y dar consejos.",
        examples: [
          { en: "You must have a receipt for a refund.",   es: "Debes tener recibo para el reembolso." },
          { en: "You should back up your data first.",    es: "Deberías hacer una copia de seguridad antes." },
          { en: "I have to check with the manager.",      es: "Tengo que consultarlo con el encargado." },
        ],
        rule: "Must (obligación fuerte) | Should (consejo) | Have to (necesidad)"
      },
      {
        title: "Voz pasiva — Passive Voice",
        explanation: "La voz pasiva se usa mucho en contextos formales y técnicos. Se forma con 'to be + participio'.",
        examples: [
          { en: "This phone is covered by warranty.",      es: "Este teléfono está cubierto por garantía." },
          { en: "The device will be repaired in 3 days.",  es: "El dispositivo será reparado en 3 días." },
          { en: "This model is made in South Korea.",      es: "Este modelo está fabricado en Corea del Sur." },
        ],
        rule: "To be (conjugado) + participio pasado"
      },
    ],

    quiz: [
      { question: "¿Cómo se dice 'Pago a plazos'?",                     options: ["Finance / Instalment", "Discount", "Trade-in", "Bundle"], answer: 0 },
      { question: "'You might also like...' se usa para...",             options: ["Dar malas noticias", "Hacer upselling", "Explicar garantía", "Aceptar devolución"], answer: 1 },
      { question: "¿Cómo se dice 'Copia de seguridad'?",                options: ["Cloud", "Update", "Backup", "Sync"], answer: 2 },
      { question: "El primer condicional usa...",                        options: ["If + pasado, would + inf.", "If + presente, will + inf.", "If + present perfect, would", "If + futuro, will"], answer: 1 },
      { question: "'This is covered under warranty' significa...",       options: ["La garantía ha vencido", "Esto está cubierto por garantía", "Esto no tiene garantía", "La garantía cubre partes"], answer: 1 },
      { question: "¿Cómo se dice 'Presupuesto' (estimación de precio)?",options: ["Invoice", "Receipt", "Estimate", "Quote list"], answer: 2 },
      { question: "Para dar un consejo educado usamos...",               options: ["Must", "Should", "Have to", "Need"], answer: 1 },
      { question: "¿Qué significa 'Trade-in'?",                         options: ["Comprar nuevo", "Dar el viejo a cuenta", "Hacer una devolución", "Pedir un descuento"], answer: 1 },
      { question: "La voz pasiva se forma con...",                       options: ["To be + infinitivo", "To have + participio", "To be + participio", "Will + infinitivo"], answer: 2 },
      { question: "¿Cómo se dice 'El más vendido'?",                    options: ["Top rated", "Best-seller", "Most popular", "Number one"], answer: 1 },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 — EXPERTO
  // ══════════════════════════════════════════════════════════
  level5: {

    vocabulary: [
      { en: "Escalate",             es: "Escalar (un problema)",           emoji: "⬆️", category: "Atención al cliente experta" },
      { en: "Resolution",           es: "Resolución / Solución",           emoji: "✅", category: "Atención al cliente experta" },
      { en: "Compensation",         es: "Compensación",                    emoji: "🎁", category: "Atención al cliente experta" },
      { en: "Complaint",            es: "Queja / Reclamación",             emoji: "😤", category: "Atención al cliente experta" },
      { en: "Feedback",             es: "Opinión / Retroalimentación",     emoji: "💬", category: "Atención al cliente experta" },
      { en: "Empathy",              es: "Empatía",                         emoji: "🤝", category: "Atención al cliente experta" },
      { en: "Professionalism",      es: "Profesionalismo",                 emoji: "💼", category: "Atención al cliente experta" },
      { en: "Inconvenience",        es: "Inconveniente / Molestia",        emoji: "😕", category: "Atención al cliente experta" },
      { en: "Satisfaction",         es: "Satisfacción",                    emoji: "😊", category: "Atención al cliente experta" },
      { en: "Follow up",            es: "Hacer seguimiento",               emoji: "📞", category: "Atención al cliente experta" },

      // Vocabulario técnico experto
      { en: "Benchmark",            es: "Prueba de rendimiento",           emoji: "📊", category: "Técnico experto" },
      { en: "Thermal throttling",   es: "Reducción térmica de rendimiento",emoji: "🌡️", category: "Técnico experto" },
      { en: "Refresh rate",         es: "Tasa de refresco",                emoji: "🖥️", category: "Técnico experto" },
      { en: "HDR",                  es: "Alto rango dinámico",             emoji: "🌈", category: "Técnico experto" },
      { en: "Noise cancelling",     es: "Cancelación de ruido",            emoji: "🔇", category: "Técnico experto" },
      { en: "Latency",              es: "Latencia",                        emoji: "⚡", category: "Técnico experto" },
      { en: "Encryption",           es: "Cifrado",                         emoji: "🔐", category: "Técnico experto" },
      { en: "Ecosystem",            es: "Ecosistema (Apple, Android...)",  emoji: "🌐", category: "Técnico experto" },
      { en: "Flagship",             es: "Modelo estrella / Gama alta",     emoji: "👑", category: "Técnico experto" },
      { en: "Mid-range",            es: "Gama media",                      emoji: "🔶", category: "Técnico experto" },
    ],

    phrases: [
      { en: "I sincerely apologize for the inconvenience.",          es: "Pido disculpas sinceras por las molestias.",         tip: "Disculpa formal" },
      { en: "I understand how frustrating this must be for you.",    es: "Entiendo lo frustrante que debe ser esto para ti.",  tip: "Máxima empatía" },
      { en: "Rest assured, we will resolve this for you.",           es: "Ten por seguro que resolveremos esto.",             tip: "Garantizar solución" },
      { en: "I'd like to offer you a full refund.",                  es: "Me gustaría ofrecerte un reembolso completo.",      tip: "Ofrecer reembolso" },
      { en: "As a token of our apology, we'd like to offer you...", es: "Como muestra de disculpa, nos gustaría ofrecerte...",tip: "Compensación" },
      { en: "Could I take your contact details?",                    es: "¿Podría tomar tus datos de contacto?",             tip: "Para hacer seguimiento" },
      { en: "We'll contact you as soon as it's ready.",              es: "Te contactaremos en cuanto esté listo.",            tip: "Promesa de seguimiento" },
      { en: "Is there anything else I can do for you today?",        es: "¿Hay algo más que pueda hacer por ti hoy?",        tip: "Cierre profesional" },
      { en: "It has been a pleasure assisting you.",                 es: "Ha sido un placer atenderte.",                     tip: "Despedida formal" },
      { en: "We value your loyalty to Ktuin.",                       es: "Valoramos tu fidelidad a Ktuin.",                  tip: "Reforzar fidelidad" },
      { en: "Our technicians will run a full diagnostic.",           es: "Nuestros técnicos harán un diagnóstico completo.",  tip: "Explicar proceso técnico" },
      { en: "The repair is estimated to take 5 working days.",       es: "La reparación tardará unos 5 días laborables.",    tip: "Dar tiempo estimado" },
      { en: "This model is part of our flagship range.",             es: "Este modelo es parte de nuestra gama alta.",       tip: "Describir gama de producto" },
      { en: "Given the circumstances, we are happy to make an exception.", es: "Dadas las circunstancias, estamos dispuestos a hacer una excepción.", tip: "Flexibilidad con el cliente" },
      { en: "I'll personally make sure this is taken care of.",      es: "Me aseguraré personalmente de que esto se solucione.", tip: "Compromiso personal" },
    ],

    grammar: [
      {
        title: "Condicional 2 — Situaciones hipotéticas",
        explanation: "El segundo condicional habla de situaciones hipotéticas o poco probables. Muy educado y formal.",
        examples: [
          { en: "If I were you, I'd take the extended warranty.",  es: "Si fuera tú, cogería la garantía extendida." },
          { en: "If we had more stock, I would order it for you.", es: "Si tuviéramos más stock, te lo pediría." },
          { en: "Would you consider the trade-in option?",        es: "¿Considerarías la opción de trade-in?" },
        ],
        rule: "If + pasado simple → would + infinitivo"
      },
      {
        title: "Phrasal Verbs en la tienda",
        explanation: "Los 'phrasal verbs' son verbos con preposición que tienen significado propio. Son muy comunes en inglés cotidiano.",
        examples: [
          { en: "Can you drop off the device tomorrow?",     es: "¿Puedes traer/dejar el dispositivo mañana?" },
          { en: "I'll look into this right away.",           es: "Lo investigaré ahora mismo." },
          { en: "We'll set up the phone for you.",           es: "Te configuraremos el teléfono." },
        ],
        rule: "verbo + preposición = nuevo significado"
      },
      {
        title: "Reported Speech — Hablar de lo que dijo alguien",
        explanation: "Cuando transmites lo que dijo un cliente o compañero usas el 'reported speech'. Los tiempos verbales retroceden un paso.",
        examples: [
          { en: "The customer said the phone wasn't working.", es: "El cliente dijo que el teléfono no funcionaba." },
          { en: "She asked if we had a charger.",              es: "Ella preguntó si teníamos un cargador." },
          { en: "He told me he'd already paid.",               es: "Me dijo que ya había pagado." },
        ],
        rule: "say/tell/ask + that + oración (tiempos retroceden)"
      },
    ],

    quiz: [
      { question: "¿Cómo se dice 'Cancelación de ruido'?",                    options: ["Sound block", "Noise cancelling", "Audio mute", "Silent mode"], answer: 1 },
      { question: "'I sincerely apologize' significa...",                      options: ["Acepto el reembolso", "Ofrezco un descuento", "Pido disculpas sinceras", "Entiendo el problema"], answer: 2 },
      { question: "El segundo condicional usa...",                             options: ["If + presente, will", "If + pasado, would", "If + futuro, would", "If + present perfect"], answer: 1 },
      { question: "¿Qué significa 'Flagship'?",                              options: ["Gama media", "Modelo reacondicionado", "Modelo estrella/gama alta", "Edición limitada"], answer: 2 },
      { question: "'We'll follow up with you' significa...",                   options: ["Te llamaremos", "Haremos seguimiento contigo", "Te contactaremos", "Ambas b y c"], answer: 3 },
      { question: "¿Cómo se dice 'Tasa de refresco' de pantalla?",           options: ["Frame rate", "Refresh rate", "Screen speed", "Display rate"], answer: 1 },
      { question: "En reported speech, el presente simple cambia a...",       options: ["Pasado continuo", "Pasado simple", "Present perfect", "Futuro"], answer: 1 },
      { question: "¿Qué significa 'drop off' en el contexto de la tienda?",  options: ["Recoger el dispositivo", "Dejar/traer el dispositivo", "Enviar por correo", "Reparar"], answer: 1 },
      { question: "¿Cómo se dice 'Escalar un problema'?",                    options: ["Solve it", "Escalate it", "Handle it", "Forward it"], answer: 1 },
      { question: "'As a token of our apology' es una frase para...",         options: ["Explicar garantía", "Ofrecer compensación", "Preguntar el problema", "Dar el presupuesto"], answer: 1 },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // KTUIN SCENARIOS — Role-play dialogues
  // ══════════════════════════════════════════════════════════
  scenarios: [
    {
      id: 1,
      title: "Comprar un nuevo móvil",
      emoji: "📱",
      description: "Un cliente quiere comprar un teléfono nuevo y compara dos modelos.",
      difficulty: "Elemental",
      xpReward: 50,
      turns: [
        { role: "customer", text: "Hi! Good morning. I'm looking for a new smartphone.", translation: "¡Hola! Buenos días. Estoy buscando un smartphone nuevo." },
        { role: "staff",    text: "Good morning! Of course, I'd be happy to help. What's your budget?", translation: "¡Buenos días! Por supuesto, con mucho gusto te ayudo. ¿Cuál es tu presupuesto?", tip: "Siempre pregunta el presupuesto primero." },
        { role: "customer", text: "Around 400 to 500 euros. I use it mainly for photos and social media.", translation: "Unos 400-500 euros. Lo uso principalmente para fotos y redes sociales." },
        { role: "staff",    text: "Great! I'd recommend these two models. This one has a 50MP camera and 128GB storage. The other has a 108MP camera but costs 480 euros.", translation: "¡Genial! Te recomendaría estos dos modelos. Este tiene cámara de 50MP y 128GB. El otro tiene cámara de 108MP pero cuesta 480 euros.", tip: "Siempre compara dos opciones concretas." },
        { role: "customer", text: "What's the difference between them?", translation: "¿Cuál es la diferencia entre ellos?" },
        { role: "staff",    text: "The main difference is the camera. The 108MP model takes much better photos, especially in low light. The battery also lasts longer — up to 18 hours.", translation: "La diferencia principal es la cámara. El de 108MP saca fotos mucho mejores, especialmente con poca luz. La batería también dura más — hasta 18 horas.", tip: "Explica los beneficios, no solo las especificaciones." },
        { role: "customer", text: "Is it compatible with my AirPods?", translation: "¿Es compatible con mis AirPods?" },
        { role: "staff",    text: "Yes, it's Bluetooth 5.0 so it works with any Bluetooth device, including AirPods.", translation: "Sí, tiene Bluetooth 5.0 así que funciona con cualquier dispositivo Bluetooth, incluyendo los AirPods.", tip: "Sé directo y tranquilizador." },
        { role: "customer", text: "I'll take the 108MP one. Can I pay by card?", translation: "Me quedo con el de 108MP. ¿Puedo pagar con tarjeta?" },
        { role: "staff",    text: "Absolutely! And would you like a screen protector or case with that? We have a great bundle offer today.", translation: "¡Por supuesto! ¿Y quieres un protector de pantalla o funda? Hoy tenemos una oferta de pack genial.", tip: "Siempre intenta hacer upselling de accesorios." },
        { role: "customer", text: "Sure, what's included in the bundle?", translation: "Claro, ¿qué incluye el pack?" },
        { role: "staff",    text: "The bundle includes a case, a screen protector and a fast charger — all for just 30 euros extra. It's great value!", translation: "El pack incluye una funda, un protector de pantalla y un cargador rápido — todo por solo 30 euros más. ¡Es muy buena oferta!", tip: "Justifica el valor del pack." },
        { role: "customer", text: "Perfect! I'll take it.", translation: "¡Perfecto! Me lo llevo." },
        { role: "staff",    text: "Excellent! Here's your receipt. Enjoy your new phone and have a great day!", translation: "¡Excelente! Aquí tienes tu recibo. ¡Disfruta tu nuevo teléfono y que tengas un buen día!", tip: "Cierra siempre con energía positiva." },
      ]
    },
    {
      id: 2,
      title: "Devolver un cargador roto",
      emoji: "🔌",
      description: "Un cliente quiere devolver un cargador que ha dejado de funcionar.",
      difficulty: "Intermedio",
      xpReward: 60,
      turns: [
        { role: "customer", text: "Excuse me, I bought this charger here last week and it's already stopped working.", translation: "Disculpe, compré este cargador aquí la semana pasada y ya ha dejado de funcionar." },
        { role: "staff",    text: "Oh, I'm sorry to hear that. Do you have your receipt with you?", translation: "Vaya, lo siento mucho. ¿Tienes el recibo?", tip: "Muestra empatía inmediatamente." },
        { role: "customer", text: "Yes, here it is.", translation: "Sí, aquí lo tienes." },
        { role: "staff",    text: "Thank you. Let me just check the date... Yes, this is within our 30-day return policy. Can you describe the problem?", translation: "Gracias. Déjame comprobar la fecha... Sí, esto está dentro de nuestra política de devolución de 30 días. ¿Puedes describir el problema?", tip: "Verifica siempre el recibo y la fecha." },
        { role: "customer", text: "It just stopped charging my phone completely. I tried it with different phones and nothing.", translation: "Simplemente dejó de cargar mi teléfono por completo. Lo probé con diferentes teléfonos y nada." },
        { role: "staff",    text: "I understand. It sounds like it could be a faulty unit. Would you prefer a full refund or an exchange for a new one?", translation: "Entiendo. Parece que podría ser una unidad defectuosa. ¿Prefieres un reembolso completo o un cambio por uno nuevo?", tip: "Da siempre opciones al cliente." },
        { role: "customer", text: "I'd like a replacement please.", translation: "Me gustaría un recambio, por favor." },
        { role: "staff",    text: "Of course! Let me get you a new one. We also have a better quality charger at just 10 euros more — it's much more durable.", translation: "¡Por supuesto! Déjame traerte uno nuevo. También tenemos un cargador de mejor calidad por solo 10 euros más — es mucho más duradero.", tip: "Aprovecha para mejorar la venta aunque haya habido un problema." },
        { role: "customer", text: "No thanks, the same one is fine.", translation: "No gracias, el mismo está bien." },
        { role: "staff",    text: "No problem at all! Here's your replacement charger. I'm sorry again for the inconvenience.", translation: "¡Sin ningún problema! Aquí tienes tu cargador de recambio. De nuevo, lo siento por las molestias.", tip: "Acepta la decisión del cliente sin presión." },
        { role: "customer", text: "Thank you very much.", translation: "Muchas gracias." },
        { role: "staff",    text: "You're very welcome! If you have any more problems, please don't hesitate to come back.", translation: "¡De nada! Si tienes algún problema más, no dudes en volver.", tip: "Invita al cliente a volver. Fidelización." },
      ]
    },
    {
      id: 3,
      title: "Regalo de cumpleaños gaming",
      emoji: "🎮",
      description: "Una madre busca un regalo de cumpleaños para su hijo adolescente (gaming).",
      difficulty: "Intermedio",
      xpReward: 65,
      turns: [
        { role: "customer", text: "Hello! I'm looking for a birthday present for my son. He's 15 and loves gaming.", translation: "¡Hola! Estoy buscando un regalo de cumpleaños para mi hijo. Tiene 15 años y le encanta el gaming." },
        { role: "staff",    text: "How exciting! Happy birthday to him. What's your approximate budget?", translation: "¡Qué emocionante! Feliz cumpleaños de su parte. ¿Cuál es su presupuesto aproximado?", tip: "Celebra el momento del cliente." },
        { role: "customer", text: "I was thinking about 150 to 200 euros.", translation: "Estaba pensando en unos 150-200 euros." },
        { role: "staff",    text: "Perfect budget! Does he already have a console? A PlayStation or Xbox?", translation: "¡Presupuesto perfecto! ¿Ya tiene consola? ¿Una PlayStation o Xbox?", tip: "Identifica qué tiene ya el cliente." },
        { role: "customer", text: "Yes, he has a PlayStation 5.", translation: "Sí, tiene una PlayStation 5." },
        { role: "staff",    text: "Great! Then I'd suggest a new DualSense controller — they come in really cool colours. Or we have gaming headphones with noise cancelling, perfect for online gaming.", translation: "¡Genial! Entonces te sugiero un nuevo mando DualSense — vienen en colores muy chulos. O tenemos auriculares gaming con cancelación de ruido, perfectos para jugar online.", tip: "Haz sugerencias específicas basadas en lo que ya tiene." },
        { role: "customer", text: "Oh, the headphones sound great! Does it work with PS5?", translation: "¡Vaya, los auriculares suenan genial! ¿Funcionan con PS5?" },
        { role: "staff",    text: "Yes, they're fully compatible with PS5 via USB. They have surround sound and the noise cancelling is excellent — perfect for immersive gaming!", translation: "Sí, son totalmente compatibles con PS5 vía USB. Tienen sonido envolvente y la cancelación de ruido es excelente — ¡perfectos para una experiencia gaming inmersiva!", tip: "Habla de los beneficios que le importan al usuario final." },
        { role: "customer", text: "How much are they?", translation: "¿Cuánto cuestan?" },
        { role: "staff",    text: "They're 129 euros. And we could add a 10 euro PlayStation Store gift card — that way he can download a new game too!", translation: "Son 129 euros. ¡Y podríamos añadir una tarjeta regalo de PlayStation Store de 10 euros — así también puede descargarse un juego nuevo!", tip: "Bundle pequeño que no eleva mucho el precio pero añade valor." },
        { role: "customer", text: "That's a lovely idea! I'll take both.", translation: "¡Qué buena idea! Me quedo con los dos." },
        { role: "staff",    text: "Wonderful! Shall I gift wrap them for you? It's a free service.", translation: "¡Estupendo! ¿Quieres que te los envuelva para regalo? Es un servicio gratuito.", tip: "El regalo envuelto es un detalle que el cliente valora mucho." },
        { role: "customer", text: "Yes please! That would be perfect.", translation: "¡Sí, por favor! Eso sería perfecto." },
        { role: "staff",    text: "Great! I hope he loves it. Happy birthday to him!", translation: "¡Genial! Espero que le encante. ¡Feliz cumpleaños de nuestra parte!", tip: "Cierre personal y memorable." },
      ]
    },
    {
      id: 4,
      title: "Buscar un modelo de portátil específico",
      emoji: "💻",
      description: "Un cliente busca un portátil concreto que ha visto anunciado.",
      difficulty: "Avanzado",
      xpReward: 70,
      turns: [
        { role: "customer", text: "Hi, I'm looking for the MacBook Air M3. Do you have it in stock?", translation: "Hola, estoy buscando el MacBook Air M3. ¿Lo tenéis en stock?" },
        { role: "staff",    text: "Hi there! Let me check for you right away.", translation: "¡Hola! Déjame comprobarlo ahora mismo.", tip: "Responde rápido y con seguridad." },
        { role: "customer", text: "I need it for university. I do a lot of video editing.", translation: "Lo necesito para la universidad. Hago mucha edición de vídeo." },
        { role: "staff",    text: "Perfect use case! We do have the MacBook Air M3 in stock — we have it in silver and midnight. For video editing, I'd recommend the 16GB RAM version.", translation: "¡Caso de uso perfecto! Sí tenemos el MacBook Air M3 en stock — lo tenemos en plateado y midnight. Para edición de vídeo, recomendaría la versión de 16GB de RAM.", tip: "Cuando conoces el uso, da la recomendación más adecuada." },
        { role: "customer", text: "What's the difference between 8GB and 16GB?", translation: "¿Cuál es la diferencia entre 8GB y 16GB?" },
        { role: "staff",    text: "With 8GB, it's great for everyday tasks, but with video editing — especially 4K — 16GB makes a big difference. The timeline rendering will be much smoother.", translation: "Con 8GB va genial para tareas cotidianas, pero con edición de vídeo — especialmente 4K — 16GB marca una gran diferencia. El renderizado de la línea de tiempo será mucho más fluido.", tip: "Explica la diferencia en términos prácticos para el usuario." },
        { role: "customer", text: "That makes sense. How much is the 16GB version?", translation: "Tiene sentido. ¿Cuánto cuesta la versión de 16GB?" },
        { role: "staff",    text: "The 16GB model is 1,499 euros. We also offer 0% finance over 12 months, so that would be about 125 euros per month.", translation: "El modelo de 16GB son 1.499 euros. También ofrecemos financiación al 0% en 12 meses, así que serían unos 125 euros al mes.", tip: "Siempre presenta la opción de financiación para importes altos." },
        { role: "customer", text: "Does it come with any software?", translation: "¿Viene con algún software?" },
        { role: "staff",    text: "Yes! It comes with macOS Sonoma pre-installed and all Apple apps. For video editing, iMovie is already there. Many students also get Final Cut Pro separately.", translation: "¡Sí! Viene con macOS Sonoma preinstalado y todas las apps de Apple. Para edición de vídeo, iMovie ya está incluido. Muchos estudiantes también compran Final Cut Pro por separado.", tip: "Anticipa las preguntas del cliente según su perfil." },
        { role: "customer", text: "Is there a student discount?", translation: "¿Hay descuento para estudiantes?" },
        { role: "staff",    text: "We don't offer a direct student discount, but Apple's Education Store does if you buy directly from them. Here at Ktuin, we have our standard price, but I can throw in a free laptop sleeve!", translation: "No ofrecemos descuento estudiantil directamente, pero la Apple Education Store sí si compras directo con ellos. Aquí en Ktuin tenemos el precio estándar, ¡pero puedo añadir una funda para portátil gratis!", tip: "Si no puedes dar descuento, ofrece algo de valor alternativo." },
        { role: "customer", text: "That's great, thank you! I'll take the 16GB silver one.", translation: "¡Genial, gracias! Me quedo con el de 16GB en plateado." },
        { role: "staff",    text: "Excellent choice! I'll set it up and transfer the data from your old computer if you need. Or we can show you how to do it yourself with the Migration Assistant.", translation: "¡Excelente elección! Lo configuramos y transferimos los datos de tu ordenador antiguo si necesitas. O te mostramos cómo hacerlo tú mismo con el Asistente de Migración.", tip: "El servicio postventa marca la diferencia." },
      ]
    },
    {
      id: 5,
      title: "Queja por producto defectuoso",
      emoji: "😤",
      description: "Un cliente enfadado se queja de que su tablet nueva no funciona.",
      difficulty: "Avanzado",
      xpReward: 80,
      turns: [
        { role: "customer", text: "I need to speak to someone right now. I bought this tablet 3 days ago and the screen is already flickering and freezing!", translation: "Necesito hablar con alguien ahora mismo. Compré esta tablet hace 3 días y la pantalla ya parpadea y se congela." },
        { role: "staff",    text: "I'm so sorry to hear that. I completely understand your frustration. Let me have a look at it straight away.", translation: "Lo siento muchísimo. Entiendo perfectamente tu frustración. Déjame echarle un vistazo ahora mismo.", tip: "Ante un cliente enfadado: calma, empatía, acción rápida." },
        { role: "customer", text: "I paid nearly 600 euros for this! It should work perfectly!", translation: "¡Pagué casi 600 euros por esto! ¡Debería funcionar perfectamente!" },
        { role: "staff",    text: "Absolutely, you're completely right. At that price point, it should be flawless. I can see the screen issue — this is clearly a defective unit.", translation: "Absolutamente, tienes toda la razón. A ese precio debería ser impecable. Puedo ver el problema de pantalla — claramente es una unidad defectuosa.", tip: "Valida los sentimientos del cliente, dale la razón cuando la tiene." },
        { role: "customer", text: "What are you going to do about it?", translation: "¿Qué vais a hacer al respecto?" },
        { role: "staff",    text: "Since you've only had it 3 days, you're well within our 14-day exchange policy. I can replace it with a brand new unit right now, or if you'd prefer, I can process a full refund.", translation: "Como solo llevas 3 días con ella, estás bien dentro de nuestra política de cambio de 14 días. Puedo reemplazarla con una unidad nueva ahora mismo, o si lo prefieres, puedo procesar un reembolso completo.", tip: "Presenta soluciones concretas con rapidez." },
        { role: "customer", text: "I want a replacement. But how do I know this one won't have the same problem?", translation: "Quiero un reemplazo. Pero ¿cómo sé que esta no tendrá el mismo problema?" },
        { role: "staff",    text: "That's a very valid concern. I'll personally test the replacement unit in front of you before you leave the store. We'll power it on, run through the display settings and make sure everything is perfect.", translation: "Es una preocupación muy válida. Probaré personalmente la unidad de reemplazo delante de ti antes de que salgas de la tienda. La encenderemos, revisaremos la configuración de pantalla y nos aseguraremos de que todo sea perfecto.", tip: "Demuestra con hechos, no solo con palabras." },
        { role: "customer", text: "Alright. Also, I lost all my data. Can I get it back?", translation: "De acuerdo. Además, perdí todos mis datos. ¿Puedo recuperarlos?" },
        { role: "staff",    text: "I understand that's really frustrating. Was the tablet backed up to iCloud or Google Drive? If so, all your data can be restored in minutes.", translation: "Entiendo que es muy frustrante. ¿Estaba la tablet sincronizada con iCloud o Google Drive? Si es así, todos tus datos se pueden restaurar en minutos.", tip: "Siempre busca solución, incluso para problemas secundarios." },
        { role: "customer", text: "Oh yes, I have Google Drive. I didn't think of that!", translation: "Ah sí, tengo Google Drive. ¡No lo había pensado!" },
        { role: "staff",    text: "Perfect! Once we set up the new tablet, we'll sign in to Google Drive and everything will come back automatically. As a gesture of goodwill, I'd also like to offer you a free screen protector.", translation: "¡Perfecto! Una vez configuremos la nueva tablet, iniciamos sesión en Google Drive y todo volverá automáticamente. Como gesto de buena voluntad, también me gustaría ofrecerte un protector de pantalla gratuito.", tip: "Un pequeño gesto de compensación mejora enormemente la percepción." },
        { role: "customer", text: "Thank you, that's very kind. I appreciate it.", translation: "Gracias, es muy amable. Lo aprecio." },
        { role: "staff",    text: "You're very welcome. I'm truly sorry for the trouble. We want you to leave here happy today. Give me just a few minutes to get your new tablet ready.", translation: "De nada. Lamento de verdad el problema. Queremos que te vayas contento/a hoy. Dame solo unos minutos para preparar tu nueva tablet.", tip: "Cierra siempre reafirmando el compromiso con la satisfacción del cliente." },
      ]
    },
    {
      id: 6,
      title: "Consulta sobre garantía",
      emoji: "📋",
      description: "Un cliente pregunta sobre la garantía de un producto y quiere repararla.",
      difficulty: "Experto",
      xpReward: 90,
      turns: [
        { role: "customer", text: "Hi, I bought a laptop here about a year ago and it's started having some issues. I think it might still be under warranty.", translation: "Hola, compré un portátil aquí hace aproximadamente un año y ha empezado a tener problemas. Creo que podría estar todavía en garantía." },
        { role: "staff",    text: "Of course, let's check! Do you have your original receipt or can you give me your name? We keep purchase records.", translation: "¡Por supuesto, comprobemos! ¿Tienes el recibo original o puedes darme tu nombre? Guardamos registros de compra.", tip: "Muestra que tenéis sistemas, genera confianza." },
        { role: "customer", text: "My name is James Carter. I don't have the receipt but I paid by card.", translation: "Me llamo James Carter. No tengo el recibo pero pagué con tarjeta." },
        { role: "staff",    text: "No problem at all, James. We can verify it with your name. Most laptops come with a 2-year manufacturer warranty, so you should be well within that. What issues are you experiencing?", translation: "Sin ningún problema, James. Podemos verificarlo con tu nombre. La mayoría de portátiles vienen con 2 años de garantía del fabricante, así que deberías estar dentro de ese plazo. ¿Qué problemas estás teniendo?", tip: "Usa el nombre del cliente. Personaliza la atención." },
        { role: "customer", text: "The battery drains really fast — about 2 hours from full charge. And sometimes it overheats.", translation: "La batería se agota muy rápido — unas 2 horas desde carga completa. Y a veces se sobrecalienta." },
        { role: "staff",    text: "I see. Those symptoms could be related — an ageing battery can sometimes cause the processor to work harder, leading to overheating. Our technicians will run a full diagnostic to confirm.", translation: "Entiendo. Esos síntomas podrían estar relacionados — una batería que envejece puede hacer que el procesador trabaje más, causando sobrecalentamiento. Nuestros técnicos harán un diagnóstico completo para confirmarlo.", tip: "Demuestra conocimiento técnico. Genera confianza." },
        { role: "customer", text: "If it is a battery issue, is that covered by warranty?", translation: "Si es un problema de batería, ¿eso está cubierto por garantía?" },
        { role: "staff",    text: "Battery degradation from normal use isn't typically covered after the first year. However, if the battery has a manufacturing defect — which would show in the diagnostic — that is covered. Let's find out first.", translation: "La degradación de batería por uso normal no suele estar cubierta después del primer año. Sin embargo, si la batería tiene un defecto de fabricación — lo que mostraría el diagnóstico — eso sí está cubierto. Primero averigüémoslo.", tip: "Sé honesto sobre los límites de la garantía, pero enfócate en lo que sí puede cubrirse." },
        { role: "customer", text: "How long will the diagnostic take?", translation: "¿Cuánto tarda el diagnóstico?" },
        { role: "staff",    text: "The diagnostic itself takes about an hour. We can do it while you wait, or you can drop it off and we'll call you when it's ready. Which do you prefer?", translation: "El diagnóstico en sí tarda aproximadamente una hora. Podemos hacerlo mientras esperas, o puedes dejarlo y te llamamos cuando esté listo. ¿Cuál prefieres?", tip: "Da opciones según la comodidad del cliente." },
        { role: "customer", text: "I'll wait, if that's okay. And if it's not covered, how much would a battery replacement cost?", translation: "Esperaré, si no hay problema. Y si no está cubierto, ¿cuánto costaría reemplazar la batería?" },
        { role: "staff",    text: "A battery replacement for your model would be around 89 euros, including labour. If you decide to go ahead outside of warranty, the repair would take 2 to 3 working days.", translation: "El reemplazo de batería para tu modelo sería alrededor de 89 euros, incluida la mano de obra. Si decides proceder fuera de garantía, la reparación tardaría 2 o 3 días laborables.", tip: "Da siempre el precio estimado antes de que el cliente pregunte." },
        { role: "customer", text: "That seems reasonable. Let's do the diagnostic first.", translation: "Parece razonable. Hagamos primero el diagnóstico." },
        { role: "staff",    text: "Perfect. I'll take your contact details, fill in the service form, and our technician will start shortly. You're in good hands, James.", translation: "Perfecto. Tomaré tus datos de contacto, rellenaremos el formulario de servicio y nuestro técnico empezará en breve. Estás en buenas manos, James.", tip: "El cierre debe ser tranquilizador y profesional." },
      ]
    },
  ],

};
