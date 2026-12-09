import { useState, useEffect, useCallback } from "react";
import "./App.css";
import { CATEGORIAS, PREGUNTAS, PREMIOS, SORTEOS, GANADORES, NOTIFICACIONES, PAQUETES } from "./datos";

const TIEMPO_PREGUNTA = 15;

/* ---------- Iconos SVG (Sin emojis) ---------- */

function IconHome({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );
}

function IconGift({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12"></polyline>
      <rect x="2" y="7" width="20" height="5"></rect>
      <line x1="12" y1="22" x2="12" y2="7"></line>
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
    </svg>
  );
}

function IconTicket({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path>
      <path d="M13 5v2"></path>
      <path d="M13 11v2"></path>
      <path d="M13 17v2"></path>
    </svg>
  );
}

function IconWallet({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path>
      <path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path>
      <path d="M18 12a2 2 0 0 0 0 4h4v-4z"></path>
    </svg>
  );
}

function IconUser({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

function IconSettings({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  );
}

function IconBell({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  );
}

function IconGlobe({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );
}

function IconSoccer({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10"></path>
      <path d="M12 2v20"></path>
      <path d="M2 12h20"></path>
    </svg>
  );
}

function IconMap({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
      <line x1="8" y1="2" x2="8" y2="18"></line>
      <line x1="16" y1="6" x2="16" y2="22"></line>
    </svg>
  );
}

function IconTrophy({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8"></path>
      <path d="M12 17v4"></path>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z"></path>
      <path d="M5 9H2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"></path>
      <path d="M19 9h3a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-3"></path>
    </svg>
  );
}

function IconClock({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}

function IconCamera({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  );
}

function IconChevron({ className, open }) {
  return (
    <svg className={`${className} transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

function IconClose({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}

function IconArrowLeft({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );
}



function IconPalette({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5"></circle>
      <circle cx="17.5" cy="10.5" r=".5"></circle>
      <circle cx="8.5" cy="7.5" r=".5"></circle>
      <circle cx="6.5" cy="12.5" r=".5"></circle>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.504 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
    </svg>
  );
}

function IconVolume({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  );
}

/* Componente de ilustración para preguntas de trivia */
function PreguntaImagen({ tipo }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-white p-4 text-center">
      {tipo === "monumento" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-[#C0091E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Monumento Histórico</span>
        </div>
      )}
      {tipo === "oceano" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12c2.5 2 5 2 7.5 0s5-2 7.5 0 5 2 7.5 0M2 17c2.5 2 5 2 7.5 0s5-2 7.5 0 5 2 7.5 0M2 7c2.5 2 5 2 7.5 0s5-2 7.5 0 5 2 7.5 0"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Océano Global</span>
        </div>
      )}
      {tipo === "capital" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-yellow-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9v2M15 9v2M9 13v2M15 13v2"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Capital de País</span>
        </div>
      )}
      {tipo === "futbol" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10M12 2v20M2 12h20"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Fútbol Profesional</span>
        </div>
      )}
      {tipo === "tenis" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-lime-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l14.14 14.14"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Deporte de Raqueta</span>
        </div>
      )}
      {tipo === "olimpiadas" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Juegos Olímpicos</span>
        </div>
      )}
      {tipo === "rio" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 8 5 10.5 5S14 7 16.5 7s3.5-2 6-2M2 12c.6.5 1.2 1 2.5 1 2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2M2 18c.6.5 1.2 1 2.5 1 2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Río Caudaloso</span>
        </div>
      )}
      {tipo === "continente" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7l10 5 10-5-10-5z"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Continente / Región</span>
        </div>
      )}
      {tipo === "montana" && (
        <div className="flex flex-col items-center gap-2">
          <svg className="w-16 h-16 text-purple-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3l4 8 5-5 5 15H2L8 3z"/></svg>
          <span className="text-sm font-extrabold tracking-wide uppercase">Cumbre Montañosa</span>
        </div>
      )}
    </div>
  );
}

/* ---------- Componentes pequeños ---------- */

function Barra({ porcentaje }) {
  return (
    <div className="barra">
      <div className="barra-relleno" style={{ width: porcentaje + "%" }}></div>
    </div>
  );
}

function ChipPuntos({ puntos, onClick }) {
  return (
    <button className="chip-puntos" onClick={onClick}>
      <span className="moneda">●</span> {puntos} pts
    </button>
  );
}

function Modal({ modal, onCerrar }) {
  if (!modal) return null;
  return (
    <div className="modal-fondo">
      <div className="modal">
        <h3>{modal.titulo}</h3>
        <p className="suave">{modal.texto}</p>
        <div className="modal-botones">
          <button className="btn btn-claro" onClick={onCerrar}>Cancelar</button>
          <button className="btn" onClick={() => { onCerrar(); modal.onOk(); }}>{modal.textoOk}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Pantalla de juego (UC-05) ---------- */

function Juego({ categoria, onFin, onSalir }) {
  const preguntas = PREGUNTAS[categoria.id];
  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [aciertos, setAciertos] = useState(0);
  const [racha, setRacha] = useState(0);
  const [mejorRacha, setMejorRacha] = useState(0);
  const [ganados, setGanados] = useState(0);
  const [tiempo, setTiempo] = useState(TIEMPO_PREGUNTA);
  const [flotante, setFlotante] = useState("");

  const pregunta = preguntas[indice];

  const responder = useCallback((opcion) => {
    if (seleccion !== null) return;
    setSeleccion(opcion);

    let nuevosAciertos = aciertos;
    let nuevaRacha = 0;
    let nuevosGanados = ganados;
    let nuevaMejor = mejorRacha;

    if (opcion === pregunta.correcta) {
      nuevosAciertos = aciertos + 1;
      nuevaRacha = racha + 1;
      const puntosPregunta = nuevaRacha >= 3 ? 20 : 10;
      nuevosGanados = ganados + puntosPregunta;
      setFlotante(nuevaRacha >= 3 ? "+20 x2" : "+10");
      if (nuevaRacha > mejorRacha) nuevaMejor = nuevaRacha;
    }

    setAciertos(nuevosAciertos);
    setRacha(nuevaRacha);
    setGanados(nuevosGanados);
    setMejorRacha(nuevaMejor);

    setTimeout(() => {
      if (indice + 1 >= preguntas.length) {
        onFin({ ganados: nuevosGanados, aciertos: nuevosAciertos, total: preguntas.length, mejorRacha: nuevaMejor });
      } else {
        setIndice(indice + 1);
        setSeleccion(null);
        setTiempo(TIEMPO_PREGUNTA);
        setFlotante("");
      }
    }, 1300);
  }, [seleccion, aciertos, racha, ganados, mejorRacha, pregunta, indice, preguntas.length, onFin]);

  useEffect(() => {
    if (seleccion !== null) return;
    if (tiempo === 0) {
      const t = setTimeout(() => {
        responder(-1);
      }, 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTiempo(tiempo - 1), 1000);
    return () => clearTimeout(t);
  }, [tiempo, seleccion, responder]);

  const letras = ["A", "B", "C", "D"];
  const botones = pregunta.opciones.map((op, i) => {
    let clase = "opcion";
    if (seleccion !== null) {
      if (i === pregunta.correcta) clase += " correcta";
      else if (i === seleccion) clase += " incorrecta";
    }
    return (
      <button key={i} className={clase} onClick={() => responder(i)}>
        <span className="letra">{letras[i]}</span>
        {op}
      </button>
    );
  });

  return (
    <div className="pantalla juego">
      <div className="juego-cabecera">
        <button className="btn-icono" onClick={onSalir} aria-label="Salir">
          <IconClose className="w-5 h-5" />
        </button>
        <span>Pregunta {indice + 1} de {preguntas.length}</span>
        <span className={tiempo <= 5 ? "reloj urgente" : "reloj"}>
          <IconClock className="w-4 h-4 inline mr-1" /> {tiempo}s
        </span>
      </div>
      <Barra porcentaje={(tiempo * 100) / TIEMPO_PREGUNTA} />

      <div className="imagen-pregunta" role="img" aria-label={pregunta.alt}>
        <PreguntaImagen tipo={pregunta.tipoImagen} />
        {flotante !== "" && <div className="puntos-flotantes">{flotante}</div>}
      </div>

      <h2 className="pregunta-texto">{pregunta.texto}</h2>
      <div className="opciones">{botones}</div>
      <p className="juego-pie">Ganados: <strong>{ganados} pts</strong> · Racha: {racha}</p>
    </div>
  );
}

/* ---------- Tarjeta de sorteo (UC-08) ---------- */

function TarjetaSorteo({ sorteo, misBoletos, onParticipar }) {
  const [cantidad, setCantidad] = useState(1);
  return (
    <div className="tarjeta sorteo">
      <div className="sorteo-icono">
        <IconTicket className="w-10 h-10" />
      </div>
      <div className="sorteo-info">
        <h3>{sorteo.premio}</h3>
        <p className="suave">Sorteo: {sorteo.fecha}</p>
        <p className="suave">{sorteo.reglas}</p>
        <p>Costo: <strong>{sorteo.costo} pts</strong> por boleto · Tus boletos: <strong>{misBoletos}</strong></p>
        <div className="selector">
          <button className="btn-icono" onClick={() => setCantidad(cantidad > 1 ? cantidad - 1 : 1)}>−</button>
          <span>{cantidad}</span>
          <button className="btn-icono" onClick={() => setCantidad(cantidad + 1)}>+</button>
          <button className="btn" onClick={() => onParticipar(sorteo, cantidad)}>Participar ({cantidad * sorteo.costo} pts)</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- App principal ---------- */

export default function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [puntos, setPuntos] = useState(480);
  const [movimientos, setMovimientos] = useState([
    { fecha: "07 Dic 2026", concepto: "Trivia Cine", monto: 60 },
    { fecha: "05 Dic 2026", concepto: "Canje entradas", monto: -300 },
    { fecha: "03 Dic 2026", concepto: "Trivia Cultura general", monto: 90 },
  ]);
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [resultado, setResultado] = useState(null);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [boletos, setBoletos] = useState({});
  const [misPremios, setMisPremios] = useState([
    { nombre: "2 entradas de cine", puntos: 300, codigo: "TRV-4821", fechaHora: "05 Dic 2026, 18:30" }
  ]);
  const [alias, setAlias] = useState("Josue_ec");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [notificar, setNotificar] = useState(true);
  const [idioma, setIdioma] = useState("Español");
  const [darkMode, setDarkMode] = useState(false);
  const [sonido, setSonido] = useState(true);

  // Estados de configuración (drawer)
  const [settingsAbierto, setSettingsAbierto] = useState(false);
  const [menuTemaAbierto, setMenuTemaAbierto] = useState(false);
  const [menuNotifAbierto, setMenuNotifAbierto] = useState(false);

  // Estado para tarjeta de premios canjeados
  const [premiosModalAbierto, setPremiosModalAbierto] = useState(false);

  // Estado para paquete seleccionado en compra
  const [paqueteSeleccionado, setPaqueteSeleccionado] = useState(null);

  // Campos de formulario de tarjeta de crédito
  const [numTarjeta, setNumTarjeta] = useState("4532 •••• •••• 8921");
  const [nombreTitular, setNombreTitular] = useState("Josue Ecuador");
  const [fechaExp, setFechaExp] = useState("12/28");
  const [cvv, setCvv] = useState("389");
  const [cedula, setCedula] = useState("1723456789");
  const [correo, setCorreo] = useState("josue@triviaworld.com");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  function ir(nombre) {
    setPantalla(nombre);
  }

  function mostrarToast(texto) {
    setToast(texto);
    setTimeout(() => setToast(""), 2200);
  }

  function mover(concepto, monto) {
    setPuntos((p) => p + monto);
    const ahora = new Date();
    const fechaStr = ahora.toLocaleDateString("es-ES", { day: '2-digit', month: 'short', year: 'numeric' });
    setMovimientos((m) => [{ fecha: fechaStr, concepto: concepto, monto: monto }, ...m]);
  }

  function faltanPuntos() {
    setModal({
      titulo: "Puntos insuficientes",
      texto: "No alcanzas con tu saldo actual. Puedes comprar más puntos o seguir jugando.",
      textoOk: "Comprar puntos",
      onOk: () => ir("comprar"),
    });
  }

  function porcentaje(requeridos) {
    let p = Math.floor((puntos * 100) / requeridos);
    if (p > 100) p = 100;
    return p;
  }

  function terminarJuego(datos) {
    mover("Trivia " + categoria.nombre, datos.ganados);
    setResultado(datos);
    ir("resultado");
  }

  function participar(sorteo, cantidad) {
    const total = sorteo.costo * cantidad;
    if (puntos < total) {
      faltanPuntos();
      return;
    }
    setModal({
      titulo: "Confirmar participación",
      texto: "Se descontarán " + total + " pts por " + cantidad + " boleto(s).",
      textoOk: "Confirmar",
      onOk: () => {
        mover("Boletos: " + sorteo.premio, -total);
        const copia = { ...boletos };
        copia[sorteo.id] = (boletos[sorteo.id] || 0) + cantidad;
        setBoletos(copia);
        mostrarToast("Participación registrada con éxito");
      },
    });
  }

  function canjear(premio) {
    if (puntos < premio.puntos) {
      faltanPuntos();
      return;
    }
    setModal({
      titulo: "Canjear premio",
      texto: premio.nombre + " cuesta " + premio.puntos + " pts.",
      textoOk: "Canjear",
      onOk: () => {
        mover("Canje: " + premio.nombre, -premio.puntos);
        const codigo = "TRV-" + Math.floor(1000 + Math.random() * 9000);
        const ahora = new Date();
        const fechaHora = ahora.toLocaleDateString("es-ES", { day: '2-digit', month: 'short', year: 'numeric' }) + ", " + ahora.toLocaleTimeString("es-ES", { hour: '2-digit', minute: '2-digit' });
        setMisPremios([{ nombre: premio.nombre, puntos: premio.puntos, codigo: codigo, fechaHora: fechaHora }, ...misPremios]);
        mostrarToast("Premio canjeado con éxito. Revisa «Premios canjeados»");
      },
    });
  }

  function procesarPago(e) {
    e.preventDefault();
    if (!numTarjeta || !nombreTitular || !cvv || !cedula || !correo) {
      mostrarToast("Por favor completa todos los datos de pago");
      return;
    }
    mover("Compra de puntos (" + paqueteSeleccionado.puntos + " pts)", paqueteSeleccionado.puntos);
    mostrarToast("¡+" + paqueteSeleccionado.puntos + " pts acreditados con éxito!");
    ir("wallet");
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  }

  /* ----- Pantallas internas ----- */

  function Inicio() {
    let proximo = PREMIOS[PREMIOS.length - 1];
    for (let i = 0; i < PREMIOS.length; i++) {
      if (PREMIOS[i].puntos > puntos) { proximo = PREMIOS[i]; break; }
    }

    const tarjetas = CATEGORIAS.map((c) => (
      <button key={c.id} className="categoria" onClick={() => { setCategoria(c); ir("categoria"); }}>
        <div className="categoria-icono">
          {c.id === "general" && <IconGlobe className="w-8 h-8" />}
          {c.id === "deportes" && <IconSoccer className="w-8 h-8" />}
          {c.id === "geografia" && <IconMap className="w-8 h-8" />}
        </div>
        <span>{c.nombre}</span>
      </button>
    ));

    return (
      <div className="pantalla">
        <div className="cabecera">
          <div>
            <p className="suave">Bienvenido,</p>
            <h1>{alias}</h1>
          </div>
          <div className="cabecera-acciones">
            <button className="btn-icono" onClick={() => ir("notificaciones")} aria-label="Notificaciones">
              <IconBell className="w-5 h-5" />
            </button>
            <ChipPuntos puntos={puntos} onClick={() => ir("wallet")} />
          </div>
        </div>

        <div className="tarjeta progreso">
          <p>Tu próximo premio: <strong>{proximo.nombre}</strong></p>
          <Barra porcentaje={porcentaje(proximo.puntos)} />
          <p className="suave">{puntos} / {proximo.puntos} pts</p>
        </div>

        <h2>Elige una categoría</h2>
        <div className="rejilla">{tarjetas}</div>
      </div>
    );
  }

  function DetalleCategoria() {
    return (
      <div className="pantalla centrado">
        <button className="btn-icono atras" onClick={() => ir("inicio")} aria-label="Volver">
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <div className="portada">
          {categoria.id === "general" && <IconGlobe className="w-16 h-16" />}
          {categoria.id === "deportes" && <IconSoccer className="w-16 h-16" />}
          {categoria.id === "geografia" && <IconMap className="w-16 h-16" />}
        </div>
        <h1>{categoria.nombre}</h1>
        <p className="suave">{categoria.descripcion}</p>
        <p>3 preguntas ilustradas · 15 s por pregunta · +10 pts por acierto</p>
        <button className="btn grande" onClick={() => ir("juego")}>Empezar partida</button>
      </div>
    );
  }

  function Resultado() {
    return (
      <div className="pantalla centrado">
        <div className="trofeo">
          <IconTrophy className="w-20 h-20" />
        </div>
        <h1>¡Partida terminada!</h1>
        <p className="gran-numero">+{resultado.ganados} pts</p>
        <p>Aciertos: {resultado.aciertos} de {resultado.total} · Mejor racha: {resultado.mejorRacha}</p>
        <button className="btn grande" onClick={() => ir("categoria")}>Jugar de nuevo</button>
        <button className="btn btn-claro grande" onClick={() => ir("premios")}>Ir a premios</button>
        <button className="btn btn-claro grande" onClick={() => ir("sorteos")}>Ir a sorteos</button>
      </div>
    );
  }

  function Wallet() {
    const filas = movimientos.map((m, i) => (
      <div key={i} className="fila">
        <div>
          <strong>{m.concepto}</strong>
          <p className="suave">{m.fecha}</p>
        </div>
        <span className={m.monto > 0 ? "monto mas" : "monto menos"}>
          {m.monto > 0 ? "+" : ""}{m.monto}
        </span>
      </div>
    ));

    const metas = PREMIOS.map((p) => (
      <div key={p.id} className="meta">
        <p>{p.nombre} ({p.puntos} pts)</p>
        <Barra porcentaje={porcentaje(p.puntos)} />
      </div>
    ));

    return (
      <div className="pantalla">
        <h1>Wallet de puntos</h1>
        <div className="saldo">
          <p>Saldo total disponible</p>
          <p className="gran-numero">{puntos} pts</p>
          <button className="btn mt-2 bg-[#C0091E] text-white" onClick={() => ir("comprar")}>Comprar puntos</button>
        </div>
        <h2>Progreso hacia premios</h2>
        <div className="tarjeta">{metas}</div>
        <h2>Movimientos recientes</h2>
        <div className="tarjeta">{filas}</div>
      </div>
    );
  }

  function Comprar() {
    const items = PAQUETES.map((p) => (
      <button key={p.id} className="paquete flex justify-between items-center bg-white border-2 border-[var(--borde)] rounded-2xl p-4 text-left w-full hover:border-[var(--primario)] transition-all" onClick={() => { setPaqueteSeleccionado(p); ir("checkout"); }}>
        <div>
          <span className="font-extrabold text-xl text-[var(--tinta)]">{p.puntos} pts</span>
          <p className="text-sm text-[var(--suave)]">{p.descripcion}</p>
        </div>
        <span className="bg-[var(--tinta)] text-white font-extrabold px-4 py-2 rounded-xl">{p.precio}</span>
      </button>
    ));

    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("wallet")} aria-label="Volver">
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <h1>Comprar puntos</h1>
        <p className="suave">Elige un paquete de puntos para recargar tu wallet instantáneamente.</p>
        <div className="flex flex-col gap-3 mt-2">{items}</div>
      </div>
    );
  }

  function Checkout() {
    if (!paqueteSeleccionado) {
      return (
        <div className="pantalla centrado">
          <p>No se ha seleccionado ningún paquete.</p>
          <button className="btn" onClick={() => ir("comprar")}>Volver a paquetes</button>
        </div>
      );
    }

    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("comprar")} aria-label="Volver">
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <h1>Pago seguro</h1>
        <p className="suave">Estás adquiriendo <strong>{paqueteSeleccionado.puntos} pts</strong> por <strong>{paqueteSeleccionado.precio}</strong>.</p>
        
        <form onSubmit={procesarPago} className="tarjeta flex flex-col gap-3 mt-2">
          <div>
            <label className="etiqueta">Número de tarjeta</label>
            <input className="campo mt-1" value={numTarjeta} onChange={(e) => setNumTarjeta(e.target.value)} placeholder="4532 •••• •••• ••••" required />
          </div>
          <div>
            <label className="etiqueta">Nombre del titular de la tarjeta</label>
            <input className="campo mt-1" value={nombreTitular} onChange={(e) => setNombreTitular(e.target.value)} placeholder="Nombre completo" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="etiqueta">Fecha de caducidad</label>
              <input className="campo mt-1" value={fechaExp} onChange={(e) => setFechaExp(e.target.value)} placeholder="MM/AA" required />
            </div>
            <div>
              <label className="etiqueta">CVV</label>
              <input className="campo mt-1" value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" type="password" maxLength="4" required />
            </div>
          </div>
          <div>
            <label className="etiqueta">Número de cédula</label>
            <input className="campo mt-1" value={cedula} onChange={(e) => setCedula(e.target.value)} placeholder="Cédula de identidad" required />
          </div>
          <div>
            <label className="etiqueta">Correo electrónico</label>
            <input className="campo mt-1" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="correo@ejemplo.com" type="email" required />
          </div>
          <button type="submit" className="btn grande mt-3">Pagar {paqueteSeleccionado.precio}</button>
        </form>
      </div>
    );
  }

  function Sorteos() {
    const lista = SORTEOS.map((s) => (
      <TarjetaSorteo key={s.id} sorteo={s} misBoletos={boletos[s.id] || 0} onParticipar={participar} />
    ));
    return (
      <div className="pantalla">
        <div className="cabecera">
          <h1>Sorteos</h1>
          <ChipPuntos puntos={puntos} onClick={() => ir("wallet")} />
        </div>
        {lista}
        <button className="btn btn-claro grande" onClick={() => ir("ganadores")}>Ver ganadores y mis participaciones</button>
      </div>
    );
  }

  function Premios() {
    const lista = PREMIOS.map((p) => (
      <div key={p.id} className="tarjeta premio">
        <div className="premio-icono">
          <IconGift className="w-10 h-10" />
        </div>
        <div className="premio-info">
          <h3>{p.nombre}</h3>
          <p className="suave">{p.detalle}</p>
          <Barra porcentaje={porcentaje(p.puntos)} />
          <button className="btn" onClick={() => canjear(p)}>Canjear · {p.puntos} pts</button>
        </div>
      </div>
    ));

    return (
      <div className="pantalla">
        <div className="cabecera">
          <h1>Premios</h1>
          <ChipPuntos puntos={puntos} onClick={() => ir("wallet")} />
        </div>
        {lista}
        <button className="btn btn-claro grande" onClick={() => setPremiosModalAbierto(true)}>Ver premios canjeados</button>
      </div>
    );
  }

  function Ganadores() {
    const lista = GANADORES.map((g, i) => (
      <div key={i} className="fila">
        <div>
          <strong>{g.sorteo}</strong>
          <p className="suave">{g.fecha}</p>
        </div>
        <span className="codigo">{g.ganador}</span>
      </div>
    ));

    const mios = SORTEOS.map((s, i) => {
      const n = boletos[s.id] || 0;
      if (n > 0) {
        return (
          <div key={i} className="fila">
            <span>{s.premio}</span>
            <span className="codigo">{n} boleto(s)</span>
          </div>
        );
      }
      return null;
    }).filter(Boolean);

    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("sorteos")} aria-label="Volver">
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <h1>Ganadores recientes</h1>
        <div className="tarjeta">{lista}</div>
        <h2>Mis participaciones</h2>
        <div className="tarjeta">
          {mios.length === 0 ? <p className="suave">Aún no participas en sorteos.</p> : mios}
        </div>
      </div>
    );
  }

  function Perfil() {
    return (
      <div className="pantalla flex-1 flex flex-col justify-between h-full">
        <div className="flex flex-col gap-4">
          <div className="cabecera">
            <h1>Perfil de usuario</h1>
            <button className="btn-icono" onClick={() => setSettingsAbierto(true)} aria-label="Configuración">
              <IconSettings className="w-5 h-5" />
            </button>
          </div>

          <div className="avatar-contenedor my-1">
            <div className="avatar">
              {avatarUrl ? <img src={avatarUrl} alt="Avatar" /> : <IconUser className="w-12 h-12" />}
            </div>
          </div>

          <div className="tarjeta flex flex-col gap-4">
            <div>
              <p className="etiqueta">Alias de usuario</p>
              <p className="font-bold text-lg">{alias}</p>
            </div>
            <div>
              <p className="etiqueta">Idioma actual</p>
              <p className="font-semibold">{idioma}</p>
            </div>
            <div>
              <p className="etiqueta">Tema</p>
              <p className="font-semibold">{darkMode ? "Oscuro" : "Claro"}</p>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4 pb-2">
          <button className="btn grande bg-[var(--primario)] text-white" onClick={() => setPremiosModalAbierto(true)}>
            Premios canjeados
          </button>
        </div>
      </div>
    );
  }

  function Notificaciones() {
    const lista = NOTIFICACIONES.map((n, i) => (
      <div key={i} className="fila">
        <div>
          <p className="font-semibold">{n.texto}</p>
          <p className="suave">{n.hora}</p>
        </div>
      </div>
    ));
    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("inicio")} aria-label="Volver">
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <h1>Notificaciones</h1>
        <div className="tarjeta">{lista}</div>
      </div>
    );
  }

  /* ----- Selección de pantalla ----- */

  let contenido = null;
  if (pantalla === "inicio") contenido = Inicio();
  else if (pantalla === "categoria") contenido = DetalleCategoria();
  else if (pantalla === "juego") contenido = <Juego key={categoria.id} categoria={categoria} onFin={terminarJuego} onSalir={() => ir("categoria")} />;
  else if (pantalla === "resultado") contenido = Resultado();
  else if (pantalla === "wallet") contenido = Wallet();
  else if (pantalla === "comprar") contenido = Comprar();
  else if (pantalla === "checkout") contenido = Checkout();
  else if (pantalla === "sorteos") contenido = Sorteos();
  else if (pantalla === "premios") contenido = Premios();
  else if (pantalla === "ganadores") contenido = Ganadores();
  else if (pantalla === "perfil") contenido = Perfil();
  else if (pantalla === "notificaciones") contenido = Notificaciones();

  const sinBarra = pantalla === "juego";

  const pestañas = [
    { id: "inicio", icono: <IconHome className="w-5 h-5" />, texto: "Inicio" },
    { id: "premios", icono: <IconGift className="w-5 h-5" />, texto: "Premios" },
    { id: "sorteos", icono: <IconTicket className="w-5 h-5" />, texto: "Sorteos" },
    { id: "wallet", icono: <IconWallet className="w-5 h-5" />, texto: "Wallet" },
    { id: "perfil", icono: <IconUser className="w-5 h-5" />, texto: "Perfil" },
  ];

  const botonesBarra = pestañas.map((p) => {
    const activa = pantalla === p.id;
    return (
      <button key={p.id} className={activa ? "tab activa" : "tab"} onClick={() => ir(p.id)}>
        {p.icono}
        <span>{p.texto}</span>
      </button>
    );
  });

  return (
    <div className="telefono">
      <div className="contenido">{contenido}</div>
      {!sinBarra && <nav className="barra-inferior">{botonesBarra}</nav>}
      {toast !== "" && <div className="toast">{toast}</div>}
      <Modal modal={modal} onCerrar={() => setModal(null)} />

      {/* Modal de Premios Canjeados */}
      {premiosModalAbierto && (
        <div className="modal-fondo" onClick={() => setPremiosModalAbierto(false)}>
          <div className="modal max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="m-0 text-xl font-bold">Premios canjeados</h3>
              <button className="btn-icono" onClick={() => setPremiosModalAbierto(false)}>
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
              {misPremios.length === 0 ? (
                <p className="suave text-center py-4">Aún no has canjeado ningún premio.</p>
              ) : (
                misPremios.map((mp, i) => (
                  <div key={i} className="fila flex justify-between items-center bg-gray-50 dark:bg-[#2b2b2b] p-3 rounded-xl border">
                    <div>
                      <strong className="block">{mp.nombre}</strong>
                      <p className="suave text-xs">{mp.fechaHora}</p>
                    </div>
                    <span className="codigo">{mp.codigo}</span>
                  </div>
                ))
              )}
            </div>
            <button className="btn grande mt-2" onClick={() => setPremiosModalAbierto(false)}>Cerrar</button>
          </div>
        </div>
      )}

      {/* Tarjeta emergente de Configuración */}
      {settingsAbierto && (
        <div className="modal-fondo" onClick={() => setSettingsAbierto(false)}>
          <div className="modal max-w-md max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="m-0 text-xl font-bold">Configuración</h3>
              <button className="btn-icono" onClick={() => setSettingsAbierto(false)}>
                <IconClose className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Editar alias */}
              <div>
                <label className="etiqueta">Nombre de usuario (Alias)</label>
                <input className="campo mt-1" value={alias} onChange={(e) => setAlias(e.target.value)} />
              </div>

              {/* Subir foto de perfil */}
              <div>
                <label className="etiqueta">Foto de perfil</label>
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 border border-gray-400 flex items-center justify-center shrink-0">
                    {avatarUrl ? <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" /> : <IconUser className="w-6 h-6" />}
                  </div>
                  <label className="btn btn-claro text-xs cursor-pointer">
                    <IconCamera className="w-4 h-4 inline mr-1" /> Subir imagen
                    <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Idioma */}
              <div>
                <label className="etiqueta">Idioma</label>
                <select className="campo mt-1" value={idioma} onChange={(e) => setIdioma(e.target.value)}>
                  <option value="Español">Español</option>
                  <option value="English">English</option>
                </select>
              </div>

              {/* Menú desplegable 1: Tema */}
              <div className="menu-desplegable">
                <button className="menu-cabecera-btn" onClick={() => setMenuTemaAbierto(!menuTemaAbierto)}>
                  <span className="flex items-center gap-2"><IconPalette className="w-4 h-4" /> Tema de la app</span>
                  <IconChevron className="w-4 h-4" open={menuTemaAbierto} />
                </button>
                {menuTemaAbierto && (
                  <div className="menu-contenido">
                    <label className="flex items-center gap-2 cursor-pointer font-medium">
                      <input type="radio" name="tema" checked={!darkMode} onChange={() => setDarkMode(false)} />
                      Modo Claro
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer font-medium">
                      <input type="radio" name="tema" checked={darkMode} onChange={() => setDarkMode(true)} />
                      Modo Oscuro
                    </label>
                  </div>
                )}
              </div>

              {/* Menú desplegable 2: Sonido y Notificaciones */}
              <div className="menu-desplegable">
                <button className="menu-cabecera-btn" onClick={() => setMenuNotifAbierto(!menuNotifAbierto)}>
                  <span className="flex items-center gap-2"><IconVolume className="w-4 h-4" /> Sonido y Notificaciones</span>
                  <IconChevron className="w-4 h-4" open={menuNotifAbierto} />
                </button>
                {menuNotifAbierto && (
                  <div className="menu-contenido">
                    <label className="check">
                      <input type="checkbox" checked={notificar} onChange={(e) => setNotificar(e.target.checked)} />
                      Recibir notificaciones push
                    </label>
                    <label className="check">
                      <input type="checkbox" checked={sonido} onChange={(e) => setSonido(e.target.checked)} />
                      Efectos de sonido activos
                    </label>
                  </div>
                )}
              </div>

              {/* Botones de acción */}
              <div className="flex flex-col gap-2 mt-2">
                <button className="btn" onClick={() => { setSettingsAbierto(false); mostrarToast("Cambios guardados correctamente"); }}>
                  Guardar cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
