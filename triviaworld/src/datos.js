// Datos simulados: la maqueta no usa base de datos.

export const CATEGORIAS = [
  { id: "general", nombre: "Cultura general", icono: "🌎", color: "#5B5BD6", descripcion: "Preguntas variadas sobre el mundo." },
  { id: "deportes", nombre: "Deportes", icono: "⚽", color: "#1FA37A", descripcion: "Fútbol, olimpiadas y récords." },
  { id: "geografia", nombre: "Geografía", icono: "🗺️", color: "#D6336C", descripcion: "Países, capitales, ríos y montañas." },
];

export const PREGUNTAS = {
  general: [
    { texto: "¿Qué monumento aparece en la imagen?", imagen: "🗼", alt: "Torre de hierro en París", opciones: ["Torre Eiffel", "Big Ben", "Torre de Pisa", "Space Needle"], correcta: 0 },
    { texto: "¿Cuál es el océano más grande del planeta?", imagen: "🌊", alt: "Olas del océano", opciones: ["Atlántico", "Índico", "Pacífico", "Ártico"], correcta: 2 },
    { texto: "¿Cuál es la capital de Ecuador?", imagen: "🏔️", alt: "Montañas de los Andes", opciones: ["Guayaquil", "Quito", "Cuenca", "Loja"], correcta: 1 },
  ],
  deportes: [
    { texto: "¿Cuántos jugadores tiene un equipo de fútbol en cancha?", imagen: "🥅", alt: "Arco de fútbol", opciones: ["9", "10", "11", "12"], correcta: 2 },
    { texto: "¿En qué deporte se usa una raqueta y una red?", imagen: "🎾", alt: "Pelota de tenis", opciones: ["Tenis", "Básquet", "Béisbol", "Rugby"], correcta: 0 },
    { texto: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?", imagen: "🏅", alt: "Medalla de oro", opciones: ["2", "3", "4", "5"], correcta: 2 },
  ],
  geografia: [
    { texto: "¿Cuál es el río más caudaloso del mundo?", imagen: "🌿", alt: "Selva amazónica", opciones: ["Nilo", "Amazonas", "Misisipi", "Yangtsé"], correcta: 1 },
    { texto: "¿En qué continente está Egipto?", imagen: "🏜️", alt: "Desierto con pirámides", opciones: ["Asia", "Europa", "África", "Oceanía"], correcta: 2 },
    { texto: "¿Cuál es la montaña más alta del mundo?", imagen: "🏔️", alt: "Cumbre nevada", opciones: ["K2", "Everest", "Aconcagua", "Kilimanjaro"], correcta: 1 },
  ],
};

export const PREMIOS = [
  { id: 1, nombre: "2 entradas de cine", icono: "🎟️", puntos: 300, detalle: "Válido en salas participantes por 30 días." },
  { id: 2, nombre: "Combo de comida rápida", icono: "🍔", puntos: 450, detalle: "Un combo personal. Válido por 15 días." },
  { id: 3, nombre: "Auriculares inalámbricos", icono: "🎧", puntos: 2000, detalle: "Premio mayor. Requiere umbral de puntos." },
  { id: 4, nombre: "Celular de última generación", icono: "📱", puntos: 5000, detalle: "Premio mayor. Requiere umbral de puntos." },
];

export const SORTEOS = [
  { id: 1, premio: "Entradas de cine para 4 personas", icono: "🎬", costo: 50, fecha: "15 Dic 2026 · 20:00", reglas: "Un ganador. Se publica en la app." },
  { id: 2, premio: "Combos de comida rápida x3", icono: "🍟", costo: 80, fecha: "18 Dic 2026 · 19:00", reglas: "Tres ganadores. Canje en 15 días." },
  { id: 3, premio: "Celular de última generación", icono: "📱", costo: 500, fecha: "24 Dic 2026 · 21:00", reglas: "Mínimo 1000 puntos para participar." },
];

export const GANADORES = [
  { sorteo: "Entradas de cine para 2", fecha: "01 Dic 2026", ganador: "Ma***a_92" },
  { sorteo: "Combo de comida rápida", fecha: "24 Nov 2026", ganador: "Jo***_ec" },
  { sorteo: "Auriculares inalámbricos", fecha: "15 Nov 2026", ganador: "Ca***os7" },
];

export const PAQUETES = [
  { id: 1, precio: "$1.99", puntos: 200 },
  { id: 2, precio: "$4.99", puntos: 600 },
  { id: 3, precio: "$9.99", puntos: 1500 },
];

export const NOTIFICACIONES = [
  { icono: "🎉", texto: "¡Tus puntos de la compra ya fueron acreditados!", hora: "Hace 1 h" },
  { icono: "⏰", texto: "El sorteo de entradas de cine empieza en 2 días.", hora: "Ayer" },
  { icono: "🏆", texto: "Ya están publicados los ganadores del sorteo del 1 de diciembre.", hora: "Hace 7 días" },
];
