// Catálogo de árboles de interior. Para publicar un precio, cambia `precio`
// de null al monto en balboas (ej. 450). Con precio en null la pieza muestra
// "Consultar" y solo se puede pedir por WhatsApp.
// Cuando una pieza se venda, ponle `vendido: true`: pasa a la sección
// "Ya encontraron su hogar", sin botón de compra.
// Con `nuevo: true` la pieza muestra la etiqueta "New" sobre la foto.
// Con `recorte` (foto sin fondo en public/tienda/recortes/) el árbol aparece en
// "Prueba el árbol en tu espacio" y su tarjeta muestra el botón para probarlo.

export const WHATSAPP = '50764943951';

// Dominio público de la página (para Google y redes sociales).
export const SITIO = 'https://homeandgardenpa.com';

// Datos para pago por transferencia ACH. Mientras `cuenta` esté vacía, la
// tienda pide al cliente escribir por WhatsApp para recibir los datos.
export const ACH = {
  banco: '',
  tipo: 'Cuenta corriente',
  cuenta: '',
  titular: '',
};

// Costo de entrega por árbol, en balboas. No se cobra en línea: se confirma
// y paga al coordinar la entrega. No incluye instalación en pote de lujo.
// Todos los árboles: B/. 25. Solo los pequeños de ENTREGA_PEQUENOS: B/. 15.
export const ENTREGA = 25;
export const ENTREGA_ECONOMICA = 15;
const ENTREGA_PEQUENOS = ['arbusto-japones', 'ficus-145']; // Arbusto japonés, Ficus moclame
export function entregaPara(arbolId: string): number {
  return ENTREGA_PEQUENOS.includes(arbolId) ? ENTREGA_ECONOMICA : ENTREGA;
}
export const NOTA_ENTREGA = 'No incluye instalación en pote de lujo.';
// Ubicación del vivero para el pie de página. Si `direccion` u `horario`
// están vacíos, no se muestran. Los botones abren Google Maps y Waze.
export const UBICACION = {
  nombre: 'Home & Garden | Vivero',
  direccion: 'El Carrizal, Arraiján, Panamá Oeste',
  horario: 'Sábados de 9:00 a.m. a 3:00 p.m., abierto al público. Otros días con cita.',
  googleMaps: 'https://www.google.com/maps?cid=9452225721907630437',
  waze: 'https://waze.com/ul?q=' + encodeURIComponent('Home & Garden Vivero, El Carrizal, Arraiján') + '&navigate=yes',
};

// Garantía de entrega: cubre solo daños del transporte, no el cuidado en casa.
export const GARANTIA = {
  titulo: 'Garantía de entrega',
  resumen: 'Tu árbol o planta llega en buen estado. Si algo le pasa en el camino, lo resolvemos.',
  pasos: [
    'Revísalo con nosotros en el momento de la entrega.',
    'Si notas un daño del transporte (ramas u hojas quebradas, pote roto o una plaga visible), mándanos fotos por WhatsApp dentro de las primeras 24 horas.',
    'Lo reparamos o lo cambiamos por una pieza de valor similar.',
  ],
  noCubre:
    'No cubre falta o exceso de riego, poca luz, cambio de pote o trasplante, mascotas, ni la caída normal de algunas hojas en las primeras 2 a 4 semanas mientras se adapta a su nuevo hogar. Si lo recoges en el vivero, la garantía termina al recibirlo.',
};
export const DIAS_ENTREGA = 'Entregamos únicamente jueves o viernes. Te avisamos antes de la visita.';

export type Arbol = {
  id: string;
  nombre: string;
  latin?: string;
  altura: string;
  etiqueta: string;
  descripcion: string;
  riego: string;
  /** Luz que necesita; si falta, la tarjeta dice "Muy luminosa, luz natural abundante". */
  luz?: string;
  precio: number | null;
  vendido?: boolean;
  nuevo?: boolean;
  foto?: string;
  /** Video corto (siempre sin sonido) que se ve como segunda vista de la tarjeta. */
  video?: string;
  /** Foto del árbol sin fondo (PNG/WebP transparente) para "Prueba el árbol en tu espacio". */
  recorte?: string;
  /** Nota extra que se muestra en la tarjeta. */
  nota?: string;
};

const listaArboles: Arbol[] = [
  {
    id: 'olivo-negro-210',
    nuevo: true,
    foto: '/tienda/olivo-negro-210.jpg',
    recorte: '/tienda/recortes/olivo-negro-210.webp',
    video: '/tienda/videos/olivo-negro-210.mp4',
    nombre: 'Olivo negro',
    altura: '2.10',
    etiqueta: 'Hoja menuda',
    descripcion:
      'Una pieza escultural que llena de textura salas y recibidores luminosos.',
    nota: 'Viene con su amarre de tutoreo: un hilo que guía el tronco para que siga creciendo derecho y fuerte.',
    riego: 'Constante',
    precio: 450,
  },
  {
    id: 'ficus-lyrata-260',
    nuevo: true,
    vendido: true,
    foto: '/tienda/ficus-lyrata-260.jpg',
    recorte: '/tienda/recortes/ficus-lyrata-260.webp',
    video: '/tienda/videos/ficus-lyrata-260.mp4',
    nombre: 'Ficus lyrata',
    latin: 'Ficus lyrata',
    altura: '2.60',
    etiqueta: 'Hoja grande',
    descripcion:
      'El ficus más buscado en decoración, protagonista en salas y lobbies.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 285,
  },
  {
    id: 'helecho-245',
    nuevo: true,
    foto: '/tienda/helecho-245.jpg',
    recorte: '/tienda/recortes/helecho-245.webp',
    nombre: 'Helecho japonés',
    altura: '2.45',
    etiqueta: 'Pote de 55 cm',
    descripcion:
      'Copa amplia de hojas finas como plumas sobre tallos esbeltos. Viene en un pote color terracota de 55 cm de diámetro.',
    riego: 'Frecuente, manteniendo la tierra ligeramente húmeda',
    precio: 265,
  },
  {
    id: 'terminalia-170',
    nuevo: true,
    foto: '/tienda/terminalia-170.jpg',
    recorte: '/tienda/recortes/terminalia-170.webp',
    video: '/tienda/videos/terminalia-170.mp4',
    nombre: 'Terminalia mantaly',
    latin: 'Terminalia mantaly',
    altura: '1.70',
    etiqueta: 'Copa en pisos',
    descripcion:
      'Tronco recto y ramas que crecen en niveles, como una pagoda. Silueta limpia y moderna para espacios muy luminosos.',
    riego: 'Moderado, sin encharcar',
    precio: 250,
  },
  {
    id: 'schefflera-hoja-gigante',
    nuevo: true,
    foto: '/tienda/schefflera-hoja-gigante.jpg',
    recorte: '/tienda/recortes/schefflera-hoja-gigante.webp',
    video: '/tienda/videos/schefflera-hoja-gigante.mp4',
    nombre: 'Schefflera hoja gigante',
    altura: '2.60',
    etiqueta: 'Hoja grande',
    descripcion:
      'Hojas grandes en forma de sombrilla sobre un tronco alto y esbelto. Tropical y llamativa para techos altos.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 230,
  },
  {
    id: 'ficus-audrey',
    nuevo: true,
    foto: '/tienda/ficus-audrey.jpg',
    recorte: '/tienda/recortes/ficus-audrey.webp',
    video: '/tienda/videos/ficus-audrey.mp4',
    nombre: 'Ficus Audrey',
    latin: 'Ficus benghalensis',
    altura: '1.80',
    etiqueta: 'Hoja aterciopelada',
    descripcion:
      'Hojas ovaladas de nervaduras claras sobre un tronco claro. Un ficus moderno y resistente para salas luminosas.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 185,
  },
  {
    id: 'ficus-triangularis',
    nuevo: true,
    vendido: true,
    foto: '/tienda/ficus-triangularis.jpg',
    recorte: '/tienda/recortes/ficus-triangularis.webp',
    video: '/tienda/videos/ficus-triangularis.mp4',
    nombre: 'Ficus triangularis',
    latin: 'Ficus triangularis',
    altura: '3.00',
    etiqueta: 'Hoja triangular',
    descripcion:
      'Tronco alto y ligero con hojas en forma de triángulo. Tres metros de verde fresco para dobles alturas.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 185,
  },
  {
    id: 'alii-210',
    nuevo: true,
    foto: '/tienda/alii-210.jpg',
    recorte: '/tienda/recortes/alii-210.webp',
    video: '/tienda/videos/alii-210.mp4',
    nombre: 'Ficus Alii',
    latin: 'Ficus maclellandii',
    altura: '2.10',
    etiqueta: 'Hoja alargada',
    descripcion:
      'Hojas largas y finas que caen con elegancia. Uno de los ficus más agradecidos en interior, ideal para esquinas altas.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 185,
  },
  {
    id: 'helecho-200',
    nuevo: true,
    foto: '/tienda/helecho-200.jpg',
    recorte: '/tienda/recortes/helecho-200.webp',
    video: '/tienda/videos/helecho-200.mp4',
    nombre: 'Helecho japonés',
    altura: '2.00',
    etiqueta: 'Follaje fino',
    descripcion:
      'Tronco esbelto y follaje fino como plumas. Ligero y fresco, suaviza cualquier rincón luminoso.',
    riego: 'Frecuente, manteniendo la tierra ligeramente húmeda',
    precio: 185,
  },
  {
    id: 'pittosporum-185',
    nuevo: true,
    foto: '/tienda/pittosporum-185.jpg',
    recorte: '/tienda/recortes/pittosporum-185.webp',
    video: '/tienda/videos/pittosporum-185.mp4',
    nombre: 'Pittosporum tobira',
    latin: 'Pittosporum tobira',
    altura: '1.85',
    etiqueta: 'Copa abierta',
    descripcion:
      'Ramas abiertas en forma de copa y hojas brillantes en rosetas.',
    riego: 'Moderado, sin encharcar',
    precio: 180,
  },
  {
    id: 'pittosporum-180',
    nuevo: true,
    vendido: true,
    foto: '/tienda/pittosporum-180.jpg',
    recorte: '/tienda/recortes/pittosporum-180.webp',
    video: '/tienda/videos/pittosporum-180.mp4',
    nombre: 'Pittosporum tobira',
    latin: 'Pittosporum tobira',
    altura: '1.80',
    etiqueta: 'Hoja perenne',
    descripcion:
      'Varias ramas que suben desde la base, con hojas brillantes en rosetas.',
    riego: 'Moderado, sin encharcar',
    precio: 180,
  },
  {
    id: 'pittosporum-180-b',
    nuevo: true,
    vendido: true,
    foto: '/tienda/pittosporum-180-b.jpg',
    video: '/tienda/videos/pittosporum-180-b.mp4',
    nombre: 'Pittosporum tobira',
    latin: 'Pittosporum tobira',
    altura: '1.80',
    etiqueta: 'Hoja perenne',
    descripcion:
      'Copa alta y una rama que se abre hacia un lado, con hojas brillantes en rosetas. Para espacios muy luminosos.',
    riego: 'Moderado, sin encharcar',
    precio: 180,
  },
  {
    id: 'ficus-lyrata-bambino',
    nuevo: true,
    foto: '/tienda/ficus-lyrata-bambino.jpg',
    recorte: '/tienda/recortes/ficus-lyrata-bambino.webp',
    video: '/tienda/videos/ficus-lyrata-bambino.mp4',
    nombre: 'Ficus lyrata bambino',
    latin: 'Ficus lyrata ‘Bambino’',
    altura: '1.65',
    etiqueta: 'Compacto',
    descripcion:
      'La versión compacta del ficus lyrata, con hojas más pequeñas sobre un tronco ramificado. Elegante y fácil de ubicar.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 145,
  },
  {
    id: 'mexicali-150',
    nuevo: true,
    foto: '/tienda/mexicali-150.jpg',
    recorte: '/tienda/recortes/mexicali-150.webp',
    video: '/tienda/videos/mexicali-150.mp4',
    nombre: 'Ficus Mexicali',
    altura: '1.50',
    etiqueta: 'Copa densa',
    descripcion:
      'Copa amplia y frondosa de hoja alargada y brillante. Llena de verde un rincón luminoso.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 165,
  },
  {
    id: 'ficus-145',
    nuevo: true,
    foto: '/tienda/ficus-145.jpg',
    recorte: '/tienda/recortes/ficus-145.webp',
    video: '/tienda/videos/ficus-145.mp4',
    nombre: 'Ficus moclame',
    latin: 'Ficus microcarpa ‘Moclame’',
    altura: '1.45',
    etiqueta: 'Ficus de copa',
    descripcion:
      'Tronco recto y copa redonda tipo topiario, con brotes claros. Pequeño y ordenado, perfecto para entradas y balcones.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 68,
  },
  {
    id: 'jabuticaba',
    foto: '/tienda/jabuticaba.jpg',
    recorte: '/tienda/recortes/jabuticaba.webp',
    nombre: 'Jabuticaba',
    latin: 'Plinia cauliflora',
    altura: '1.70',
    etiqueta: 'Hoja menuda',
    descripcion:
      'Varios troncos finos y una copa amplia de hoja pequeña y clara. Ligera y luminosa, llena de textura un rincón con buena luz natural.',
    riego: 'Frecuente, manteniendo la tierra ligeramente húmeda',
    precio: 285,
  },
  {
    id: 'benjamina',
    foto: '/tienda/ficus-benjamina-variegado.jpg',
    recorte: '/tienda/recortes/benjamina.webp',
    nombre: 'Ficus benjamina variegado',
    latin: 'Ficus benjamina',
    altura: '1.70',
    etiqueta: 'Look de bonsái',
    descripcion:
      'Follaje variegado verde y crema, con tronco formado que le da el aspecto de un bonsái de gran tamaño. Una pieza escultural para salas y recibidores.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 165,
  },
  {
    id: 'alii',
    vendido: true,
    foto: '/tienda/ficus-alii.jpg',
    nombre: 'Ficus Alii',
    latin: 'Ficus maclellandii',
    altura: '2.30',
    etiqueta: 'Hoja alargada',
    descripcion:
      'Hojas largas y finas que caen con elegancia. Uno de los ficus más agradecidos en interior, ideal para esquinas altas y lobbies.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 230,
  },
  {
    id: 'helecho',
    vendido: true,
    foto: '/tienda/helecho-japones.jpg',
    nombre: 'Helecho japonés',
    altura: '2.00',
    etiqueta: 'Follaje fino',
    descripcion:
      'Silueta vertical de follaje fino y abundante que suaviza cualquier espacio. Aporta textura y verde intenso.',
    riego: 'Frecuente, manteniendo la tierra ligeramente húmeda',
    precio: 185,
  },
  {
    id: 'reina',
    vendido: true,
    foto: '/tienda/reina-isabel.jpg',
    nombre: 'Reina Isabel',
    altura: '2.50',
    etiqueta: 'Gran formato',
    descripcion:
      'Follaje ligero y abundante con presencia imponente. Para techos altos, dobles alturas y áreas sociales.',
    riego: 'Moderado, según la luz del espacio',
    precio: 185,
  },
  {
    id: 'reina-3m',
    foto: '/tienda/reina-isabel-3m.jpg',
    recorte: '/tienda/recortes/reina-3m.webp',
    nombre: 'Reina Isabel',
    altura: '3.00',
    etiqueta: 'Gran formato',
    descripcion:
      'Tres metros de follaje ligero y elegante. Para techos altos, dobles alturas y lobbies que piden una pieza protagonista.',
    riego: 'Moderado, según la luz del espacio',
    precio: 230,
  },
  {
    id: 'reina-2',
    foto: '/tienda/reina-isabel-2.jpg',
    nombre: 'Reina Isabel',
    altura: '2.50',
    etiqueta: 'Copa abierta',
    descripcion:
      'Copa amplia y frondosa sobre un tronco firme. Llena de verde una esquina o un área social con presencia natural.',
    riego: 'Moderado, según la luz del espacio',
    precio: 250,
  },
  {
    id: 'olivo-negro',
    vendido: true,
    foto: '/tienda/olivo-negro-2.jpg',
    nombre: 'Olivo negro',
    altura: '2.20',
    etiqueta: 'Hoja menuda',
    descripcion:
      'Ramas en pisos y hoja pequeña y brillante. Un árbol de líneas finas que se lee como escultura en salas y terrazas.',
    riego: 'Constante',
    precio: 250,
  },
  {
    id: 'terminalia',
    foto: '/tienda/terminalia-mantaly.jpg',
    recorte: '/tienda/recortes/terminalia.webp',
    nombre: 'Terminalia mantaly',
    latin: 'Terminalia mantaly',
    altura: '2.50',
    etiqueta: 'Copa en pisos',
    descripcion:
      'Tronco esbelto y copa ligera que crece en niveles. Silueta limpia y moderna para espacios abiertos y muy luminosos.',
    riego: 'Moderado, sin encharcar',
    precio: 230,
  },
  {
    id: 'acacia-rosada',
    foto: '/tienda/acacia-rosada.jpg',
    nombre: 'Acacia rosada',
    altura: '2.30',
    etiqueta: 'Tronco esbelto',
    descripcion:
      'Tronco alto y copa ligera de hoja fina. Aporta altura y movimiento sin ocupar demasiado espacio.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 230,
  },
  {
    id: 'pittosporum-2',
    vendido: true,
    foto: '/tienda/pittosporum-tobira-2b.jpg',
    nombre: 'Pittosporum tobira',
    latin: 'Pittosporum tobira',
    altura: '1.80',
    etiqueta: 'Hoja perenne',
    descripcion:
      'Hojas brillantes en rosetas y ramas abiertas.',
    riego: 'Moderado, sin encharcar',
    precio: 185,
  },
  {
    id: 'pittosporum-variegado',
    foto: '/tienda/pittosporum-variegado.jpg',
    recorte: '/tienda/recortes/pittosporum-variegado.webp',
    nombre: 'Pittosporum variegado',
    latin: 'Pittosporum tobira ‘Variegata’',
    altura: '1.70',
    etiqueta: 'Follaje variegado',
    descripcion:
      'Copa redonda de hojas verde grisáceo con borde crema. Luminoso y delicado, ideal para balcones y espacios claros.',
    riego: 'Moderado, sin encharcar',
    precio: 185,
  },
  {
    id: 'pithecellobium',
    foto: '/tienda/pithecellobium-dulce.jpg',
    nombre: 'Pithecellobium dulce',
    latin: 'Pithecellobium dulce',
    altura: '2.50',
    etiqueta: 'Copa en sombrilla',
    descripcion:
      'Tronco largo y copa abierta de hoja pequeña, como una sombrilla. Una silueta gráfica y ligera para espacios amplios.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 165,
  },
  {
    id: 'lorito',
    foto: '/tienda/arbol-lorito.jpg',
    recorte: '/tienda/recortes/lorito.webp',
    nombre: 'Árbol lorito',
    altura: '2.00',
    etiqueta: 'Hoja de pluma',
    descripcion:
      'Follaje fino en forma de pluma sobre un tronco recto. Fresco y liviano, suaviza cualquier rincón luminoso.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 145,
  },
  {
    id: 'mexicali',
    vendido: true,
    foto: '/tienda/ficus-mexicali.jpg',
    nombre: 'Ficus Mexicali',
    altura: '2.00',
    etiqueta: 'Copa densa',
    descripcion:
      'Copa frondosa de hoja brillante. Un árbol clásico que da estructura y frescura a salas, oficinas y terrazas techadas.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 185,
  },
  {
    id: 'pittosporum',
    vendido: true,
    foto: '/tienda/pittosporum-tobira.jpg',
    nombre: 'Pittosporum tobira',
    latin: 'Pittosporum tobira',
    altura: '1.70',
    etiqueta: 'Hoja perenne',
    descripcion:
      'Hojas brillantes en rosetas y forma compacta.',
    riego: 'Moderado, sin encharcar',
    precio: 185,
  },
];

const alfabetico = (x: Arbol, y: Arbol) => x.nombre.localeCompare(y.nombre, 'es', { sensitivity: 'base' }) || Number(x.altura) - Number(y.altura);

/** Primero los árboles nuevos ("New") en orden alfabético; los anteriores quedan abajo, en el orden de la lista. */
export const arboles: Arbol[] = [...listaArboles.filter((a) => a.nuevo).sort(alfabetico), ...listaArboles.filter((a) => !a.nuevo)];

// Sección "Piezas únicas · Plantas de interior" (palmas y plantas que no son
// árboles). Mismos campos que un árbol; salen en su propia sección de la portada.
export const plantas: Arbol[] = [
  {
    id: 'palma-raphis-180',
    nuevo: true,
    foto: '/tienda/palma-raphis-180.jpg',
    recorte: '/tienda/recortes/palma-raphis-180.webp',
    nombre: 'Palma raphis',
    latin: 'Rhapis excelsa',
    altura: '1.80',
    etiqueta: 'Pote de 45 cm',
    descripcion:
      'Varios tallos que sostienen hojas en abanico de un verde intenso. Frondosa y elegante, se adapta a casi cualquier rincón, con mucha o muy poca luz.',
    luz: 'Se adapta a todo: desde mucha luz hasta muy poca iluminación',
    riego: 'Moderado, cuando el sustrato esté seco',
    precio: 185,
  },
  {
    id: 'arbusto-japones',
    nuevo: true,
    foto: '/tienda/arbusto-japones.jpg',
    recorte: '/tienda/recortes/arbusto-japones.webp',
    video: '/tienda/videos/arbusto-japones.mp4',
    nombre: 'Arbusto japonés',
    altura: '1.70',
    etiqueta: 'Hoja menuda',
    descripcion:
      'Ramas finas cubiertas de hojitas redondeadas y flores amarillas muy sutiles. Ligero y delicado, ideal para balcones y rincones con buena luz.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 85,
  },
  {
    id: 'dracaena-reflexa',
    nuevo: true,
    foto: '/tienda/dracaena-reflexa.jpg',
    recorte: '/tienda/recortes/dracaena-reflexa.webp',
    nombre: 'Dracaena reflexa verde',
    latin: 'Dracaena reflexa',
    altura: '2.50',
    etiqueta: 'Varios tallos',
    descripcion:
      'También llamada plomel. Tallos múltiples cubiertos de hojas finas en espiral: frondosa, tropical y con mucha presencia.',
    riego: 'Moderado, cuando la superficie de la tierra esté seca',
    precio: 260,
  },
];

// Todo lo que se puede comprar en línea (árboles + plantas).
export const todasLasPiezas: Arbol[] = [...arboles, ...plantas];

/** Los 3 árboles que se ven en la portada (por id), en este orden. */
export const DESTACADOS = ['olivo-negro-210', 'terminalia-170', 'pittosporum-185'];

export function formatoBalboas(monto: number): string {
  return `B/. ${monto.toLocaleString('es-PA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Regalos de Navidad / Secret Santa: plantas pequeñas para regalar.
// Para agregar una, copia un bloque y cambia los datos. Para la foto, sube
// la imagen a `public/tienda/regalos/` y pon su ruta en `foto`
// (ej. '/tienda/regalos/poto.jpg'), o usa la dirección de la foto en Cuanto. Sin foto se muestra "Foto pronto".
// Si la planta está en Cuanto, pon el enlace del producto en `cuanto`: el
// botón "Comprar" lleva ahí. Sin enlace, el botón abre WhatsApp.
// Con `agotado: true` la planta se muestra como agotada, sin botón de compra.
export type Regalo = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  foto?: string;
  cuanto?: string;
  agotado?: boolean;
};

export const regalos: Regalo[] = [
  {
    id: 'potho-variegado',
    nombre: 'Potho variegado',
    descripcion: 'Pequeño y fácil: aguanta luz baja o alta. Perfecto para el escritorio.',
    precio: 5.95,
    foto: 'https://images.cuanto.app/?url=https://cuanto-products.nyc3.digitaloceanspaces.com/208040c6-a072-4b3e-8515-b0f4475404aa&w=800&h=800&output=jpg',
    cuanto: 'https://cuanto.app/homeandgarden/p/80eb11',
  },
  {
    id: 'sigonio-rosado',
    nombre: 'Sigonio rosado',
    descripcion: 'Hojas en tonos rosados. Va bien con poca o mucha luz, dentro o fuera de casa.',
    precio: 10,
    foto: 'https://images.cuanto.app/?url=https://cuanto-products.nyc3.digitaloceanspaces.com/19f1e788-081d-4a2c-b147-03f2c6d8f41f&w=800&h=800&output=jpg',
    cuanto: 'https://cuanto.app/homeandgarden/p/ea2c01',
  },
  {
    id: 'aglaonema-silver-bay',
    nombre: 'Aglaonema Silver Bay',
    descripcion: 'Hojas verdes con plateado. Elegante y muy resistente en interior, con luz baja a media.',
    precio: 25,
    foto: 'https://images.cuanto.app/?url=https://cuanto-products.nyc3.digitaloceanspaces.com/1add0a54-4509-4781-8cb9-e6afed6b52f7&w=800&h=800&output=jpg',
    cuanto: 'https://cuanto.app/homeandgarden/p/35aa01',
  },
  {
    id: 'philodendron-congo-rojo',
    nombre: 'Philodendron Congo Rojo',
    descripcion: 'Hojas grandes con tonos rojizos: un toque de color para cualquier espacio.',
    precio: 25,
    foto: 'https://images.cuanto.app/?url=https://cuanto-products.nyc3.digitaloceanspaces.com/2926d66c-9045-4702-82b2-0208072ad1d0&w=800&h=800&output=jpg',
    cuanto: 'https://cuanto.app/homeandgarden/p/8761fe',
  },
];

// Banner "10% por dejar tu correo": el cliente deja su correo y recibe este código
// para su primera compra. Cámbialo aquí si quieres otro código o porcentaje.
export const DESCUENTO_BIENVENIDA = { codigo: 'BIENVENIDA10', porcentaje: 10 };
