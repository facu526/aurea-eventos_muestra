export const experienceYears = 15;
export const instagramHandle = "@aurea.eventos.muestra";

export const environmentImages = [
  {
    src: "/images/aurea-intro-main.webp",
    alt: "Pabellón contemporáneo de Áurea Eventos integrado al parque",
    caption: "Arquitectura abierta al paisaje",
  },
  {
    src: "/images/entorno-lago.webp",
    alt: "Lago rodeado de árboles y un puente de madera",
    caption: "Un entorno que cambia con cada hora",
  },
  {
    src: "/images/entorno-atardecer.webp",
    alt: "Salón vidriado visto desde el jardín al atardecer",
    caption: "Atardeceres para recordar",
  },
  {
    src: "/images/entorno-luces.webp",
    alt: "Mesas preparadas al aire libre bajo una pérgola",
    caption: "Celebraciones al aire libre",
  },
  {
    src: "/images/aurea-intro-detail.webp",
    alt: "Mesa elegante preparada con flores blancas",
    caption: "Cada detalle, pensado",
  },
] as const;

export const salons = [
  {
    id: "salon-aurea",
    number: "01",
    name: "Salón Áurea",
    capacity: "100 a 400 invitados",
    description:
      "Un salón amplio, luminoso y versátil para celebraciones que necesitan escala sin perder calidez. Su apertura al parque permite integrar recepción, ceremonia y fiesta en una misma experiencia.",
    idealFor: "Casamientos, fiestas de 15 y encuentros corporativos de gran formato.",
    features: [
      "Pista de baile y escenario",
      "Recepción independiente",
      "Galería y expansión exterior",
      "Cocina profesional",
      "Climatización integral",
      "Accesibilidad sin desniveles",
    ],
    image: "/images/salon-aurea.webp",
    imageAlt: "Interior amplio del Salón Áurea preparado para una celebración nocturna",
    href: "/salones/aurea",
  },
  {
    id: "salon-jardin",
    number: "02",
    name: "Salón Jardín",
    capacity: "40 a 150 invitados",
    description:
      "Una propuesta íntima y conectada con el verde. La galería cubierta y las visuales abiertas acompañan encuentros relajados, almuerzos largos y celebraciones de escala cercana.",
    idealFor: "Cumpleaños, civiles, aniversarios y reuniones corporativas cuidadas.",
    features: [
      "Vista abierta al parque",
      "Galería semicubierta",
      "Ambientación flexible",
      "Sector para ceremonia",
      "Cocina de apoyo exclusiva",
      "Acceso independiente",
    ],
    image: "/images/salon-jardin.webp",
    imageAlt: "Interior cálido del Salón Jardín abierto hacia el parque",
    href: "/salones/jardin",
  },
] as const;

export const services = [
  "Coordinación integral del evento",
  "Gastronomía adaptable a cada propuesta",
  "Mobiliario y armado base",
  "Iluminación ambiental y sonido",
  "Estacionamiento privado",
  "Seguridad, limpieza y grupo electrógeno",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Nos contás tu idea",
    text: "Completás la consulta con fecha, cantidad de invitados y el estilo de evento que imaginás.",
  },
  {
    number: "02",
    title: "Visitamos los espacios",
    text: "Coordinamos un recorrido para conocer los salones, el parque y las posibilidades de armado.",
  },
  {
    number: "03",
    title: "Diseñamos la propuesta",
    text: "Armamos una cotización clara y ajustada a tus prioridades, sin paquetes rígidos.",
  },
  {
    number: "04",
    title: "Reservás tu fecha",
    text: "Confirmamos el salón y empezamos a trabajar juntos en cada decisión del evento.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Nos acompañaron con una calma increíble. El día del casamiento pudimos estar presentes y disfrutar porque el equipo ya tenía todo resuelto.",
    author: "Martina y Joaquín",
    event: "Casamiento · Salón Áurea",
  },
  {
    quote:
      "El parque fue parte de la fiesta desde la recepción hasta la noche. Sentimos que cada espacio tenía un momento propio.",
    author: "Familia Benítez",
    event: "Fiesta de 15 · Salón Jardín",
  },
  {
    quote:
      "Necesitábamos una jornada profesional pero cálida. La logística fue impecable y el entorno hizo que el encuentro se sintiera distinto.",
    author: "Equipo Nexo",
    event: "Encuentro corporativo",
  },
] as const;

export const faqs = [
  {
    question: "¿Con cuánto tiempo conviene reservar?",
    answer:
      "Para casamientos y fiestas de 15 recomendamos consultar entre 10 y 18 meses antes. Para eventos corporativos o encuentros más pequeños, podemos trabajar con plazos más cortos según disponibilidad.",
  },
  {
    question: "¿Los salones funcionan si llueve?",
    answer:
      "Sí. Ambos cuentan con espacios interiores y semicubiertos para adaptar el armado sin perder comodidad. El plan alternativo se define con anticipación junto al equipo de coordinación.",
  },
  {
    question: "¿Se puede personalizar la propuesta gastronómica?",
    answer:
      "Sí. La propuesta se ajusta al horario, estilo del evento, preferencias y necesidades alimentarias informadas previamente.",
  },
  {
    question: "¿Cuentan con estacionamiento?",
    answer:
      "Sí, disponemos de estacionamiento privado dentro del predio y personal para ordenar el ingreso y egreso de invitados.",
  },
  {
    question: "¿Podemos realizar la ceremonia en el parque?",
    answer:
      "Sí. Hay distintos sectores exteriores posibles y definimos la ubicación según la época del año, la cantidad de personas y el estilo de ceremonia.",
  },
  {
    question: "¿Trabajan con proveedores externos?",
    answer:
      "Podemos integrar proveedores elegidos por ustedes siempre que cumplan las pautas técnicas y de seguridad del espacio. También contamos con una red de equipos habituales para recomendar.",
  },
] as const;
