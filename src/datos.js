// Datos simulados: sin emojis, textos claros.

export const CATEGORIAS = [
  { id: "general", nombre: "Cultura general", color: "#C0091E", descripcion: "Preguntas variadas sobre el mundo." },
  { id: "deportes", nombre: "Deportes", color: "#453831", descripcion: "Fútbol, olimpiadas y récords." },
  { id: "geografia", nombre: "Geografía", color: "#75685F", descripcion: "Países, capitales, ríos y montañas." },
];

export const PREGUNTAS = {
  general: [
    { texto: "¿Qué monumento aparece en la imagen?", alt: "Torre de hierro en París", opciones: ["Torre Eiffel", "Big Ben", "Torre de Pisa", "Space Needle"], correcta: 0 },
    { texto: "¿Cuál es el océano más grande del planeta?", alt: "Olas del océano", opciones: ["Atlántico", "Índico", "Pacífico", "Ártico"], correcta: 2 },
    { texto: "¿Cuál es la capital de Ecuador?", alt: "Montañas de los Andes", opciones: ["Guayaquil", "Quito", "Cuenca", "Loja"], correcta: 1 },
  ],
  deportes: [
    { texto: "¿Cuántos jugadores tiene un equipo de fútbol en cancha?", alt: "Arco de fútbol", opciones: ["9", "10", "11", "12"], correcta: 2 },
    { texto: "¿En qué deporte se usa una raqueta y una red?", alt: "Pelota de tenis", opciones: ["Tenis", "Básquet", "Béisbol", "Rugby"], correcta: 0 },
    { texto: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?", alt: "Medalla de oro", opciones: ["2", "3", "4", "5"], correcta: 2 },
  ],
  geografia: [
    { texto: "¿Cuál es el río más caudaloso del mundo?", alt: "Selva amazónica", opciones: ["Nilo", "Amazonas", "Misisipi", "Yangtsé"], correcta: 1 },
    { texto: "¿En qué continente está Egipto?", alt: "Desierto con pirámides", opciones: ["Asia", "Europa", "África", "Oceanía"], correcta: 2 },
    { texto: "¿Cuál es la montaña más alta del mundo?", alt: "Cumbre nevada", opciones: ["K2", "Everest", "Aconcagua", "Kilimanjaro"], correcta: 1 },
  ],
};

export const PREMIOS = [
  { id: 1, nombre: "2 entradas de cine", puntos: 300, detalle: "Válido en salas participantes por 30 días." },
  { id: 2, nombre: "Combo de comida rápida", puntos: 450, detalle: "Un combo personal. Válido por 15 días." },
  { id: 3, nombre: "Auriculares inalámbricos", puntos: 2000, detalle: "Premio mayor. Requiere umbral de puntos." },
  { id: 4, nombre: "Celular de última generación", puntos: 5000, detalle: "Premio mayor. Requiere umbral de puntos." },
];

export const SORTEOS = [
  { id: 1, premio: "Entradas de cine para 4 personas", costo: 50, fecha: "15 Dic 2026 · 20:00", reglas: "Un ganador. Se publica en la app." },
  { id: 2, premio: "Combos de comida rápida x3", costo: 80, fecha: "18 Dic 2026 · 19:00", reglas: "Tres ganadores. Canje en 15 días." },
  { id: 3, premio: "Celular de última generación", costo: 500, fecha: "24 Dic 2026 · 21:00", reglas: "Mínimo 1000 puntos para participar." },
];

export const GANADORES = [
  { sorteo: "Entradas de cine para 2", fecha: "01 Dic 2026", ganador: "Ma***a_92" },
  { sorteo: "Combo de comida rápida", fecha: "24 Nov 2026", ganador: "Jo***_ec" },
  { sorteo: "Auriculares inalámbricos", fecha: "15 Nov 2026", ganador: "Ca***os7" },
];

export const NOTIFICACIONES = [
  { texto: "¡Tus puntos de la partida ya fueron acreditados!", hora: "Hace 1 h" },
  { texto: "El sorteo de entradas de cine empieza en 2 días.", hora: "Ayer" },
  { texto: "Ya están publicados los ganadores del sorteo del 1 de diciembre.", hora: "Hace 7 días" },
];
