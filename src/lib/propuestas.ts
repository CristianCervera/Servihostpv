// Shared copy for the design proposals in /propuestas. Same content, different styles.
export const nav = [
  ['Comanda', '#comanda'],
  ['Cocina', '#cocina'],
  ['Cajones', '#cajones'],
  ['Hardware', '#hardware'],
  ['Clientes', '#clientes'],
] as const;

export const hero = {
  kicker: 'Software TPV · Valencia',
  title: 'Cobra. Comanda. Controla.',
  sub: 'TPV, comanderas Android, monitor de cocina y cajones de cobro automático. Instalado y atendido por nosotros desde hace más de 15 años.',
};

export const features = [
  { tag: 'Comanda', title: 'Comanderas Android', text: 'La comanda llega a cocina antes de que el camarero vuelva a la barra.' },
  { tag: 'Cocina', title: 'Monitor de cocina', text: 'Cada pedido con su tiempo. Ámbar y rojo según espera. Adiós al papel.' },
  { tag: 'Delivery', title: 'Glovo, Uber Eats y Deliveroo', text: 'Los pedidos entran solos en el TPV, sin errores ni penalizaciones.' },
  { tag: 'Nube', title: 'Copia cada 20 segundos', text: 'Y si se cae internet, el TPV sigue cobrando.' },
  { tag: 'Gestión', title: 'Back office en la nube', text: 'Varios locales en una plataforma, desde cualquier navegador.' },
  { tag: 'Clientes', title: 'Carta digital y fidelización', text: 'El cliente pide y paga desde su móvil. Puntos y campañas por SMS.' },
];

export const stats = [
  { n: '20 s', text: 'entre copias en la nube' },
  { n: '3/s', text: 'billetes con Glory CI-5' },
  { n: '< 2 min', text: 'para cerrar la caja' },
  { n: '15+', text: 'años instalando TPV' },
];

export const cajones = {
  title: 'Cajón de cobro automático.',
  sub: 'La caja cuadra sola.',
  perks: [
    'Cambios exactos, sin descuadres.',
    'Nadie toca dinero y comida a la vez.',
    'Efectivo protegido de robos.',
    'Colas más cortas.',
  ],
  models: [
    { name: 'Cashlogy 1500', text: 'El más vendido en calidad y precio. Compatible con cualquier TPV.' },
    { name: 'Glory CI-5', text: 'El cajón más pequeño del mercado. 3 billetes por segundo.' },
  ],
  price: 'Desde 8 € al día',
};

export const hardware = [
  { name: 'SAM4S Titan 360', text: 'Elegante, fiable y con acceso fácil a sus componentes.' },
  { name: 'SAM4S Forza', text: 'Velocidad de servicio, con impresora integrada.' },
  { name: 'Impresoras SAM4S', text: 'Térmicas, triple interfaz y bonitas en la barra.' },
  { name: 'Dibal y Honeywell', text: 'Balanzas desde 1985 y lectores de referencia.' },
];

export const clients = [
  'Restaurante La Sirena', 'Las Tapas de San Lorenzo', 'Casa Jerónimo', 'Hotel Tent Granada',
  'Mamma Nostra Calpe', 'Street Food by Chema Soler', 'Friends Segorbe', 'Juguettos',
  'Ferretería El Globo', 'MadLab Zaragoza', 'Los Batanes', 'A Mi Aire Gastro Bar',
];

export const service = [
  { title: 'Servicio técnico oficial', text: 'De GLOP, BDP y Firesoft. En persona o en remoto, con respuesta en tiempo récord.' },
  { title: 'Instalación y formación', text: 'Montamos los equipos y enseñamos a tu equipo a usarlos.' },
  { title: 'Sin sorpresas', text: 'Solo lo que tu negocio necesita. Te avisamos de pagos y actualizaciones.' },
];

export const contact = {
  tecnico: ['633 748 236', 'tel:+34633748236'],
  comercial: ['633 088 505', 'tel:+34633088505'],
  email: ['info@servihostpv.com', 'mailto:info@servihostpv.com'],
};

export const styles = [
  { slug: 'aurora', name: 'Aurora Dark', ref: 'Linear, Vercel, Raycast', text: 'Fondo casi negro, brillos rojos difusos, rejilla técnica, tarjetas de cristal y etiquetas monoespaciadas. Transmite producto tecnológico premium.' },
  { slug: 'liquid', name: 'Liquid Glass', ref: 'Apple 2025–26, Arc', text: 'Claro y luminoso, paneles de cristal translúcido sobre degradados suaves, todo muy redondeado. Moderno, amable y muy "app".' },
  { slug: 'editorial', name: 'Editorial cálido', ref: 'Revistas, estudios de diseño, hostelería premium', text: 'Tipografía serif grande, papel crema, fotografía protagonista y maquetación de revista. Cercano, humano y con oficio.' },
  { slug: 'brutal', name: 'Neo-brutalista', ref: 'Gumroad, Figma, marcas D2C', text: 'Bordes negros gruesos, sombras duras, colores planos y bloques. Directo, memorable y con mucha personalidad.' },
] as const;
