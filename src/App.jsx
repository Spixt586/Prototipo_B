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

function IconEdit({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  );
}

function IconPlus({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function IconTrash({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  );
}

function IconChart({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  );
}

function IconShield({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );
}

function IconUsers({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  );
}

/* Componente para mostrar la imagen real de la pregunta */
function PreguntaImagen({ pregunta }) {
  return (
    <div className="w-full h-full relative overflow-hidden">
      {pregunta.imagenUrl ? (
        <img src={pregunta.imagenUrl} alt={pregunta.alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-[#2B211C] flex items-center justify-center text-white font-bold">
          {pregunta.alt}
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
        <PreguntaImagen pregunta={pregunta} />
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
  const [pantalla, setPantalla] = useState("login");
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

  // Estados de autenticación (Login / Registro con TyC)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [aceptaTycLogin, setAceptaTycLogin] = useState(true);

  const [regUsuario, setRegUsuario] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [aceptaTycReg, setAceptaTycReg] = useState(false);

  // Rol de usuario actual ('user' o 'admin')
  const [rol, setRol] = useState("user");

  // Estados de configuración (drawer / modal)
  const [settingsAbierto, setSettingsAbierto] = useState(false);
  const [menuTemaAbierto, setMenuTemaAbierto] = useState(false);
  const [menuNotifAbierto, setMenuNotifAbierto] = useState(false);
  const [premiosModalAbierto, setPremiosModalAbierto] = useState(false);

  // Estado para paquete seleccionado en compra de puntos
  const [paqueteSeleccionado, setPaqueteSeleccionado] = useState(null);

  // Campos de formulario de tarjeta de crédito
  const [numTarjeta, setNumTarjeta] = useState("4532 •••• •••• 8921");
  const [nombreTitular, setNombreTitular] = useState("Josue Ecuador");
  const [fechaExp, setFechaExp] = useState("12/28");
  const [cvv, setCvv] = useState("389");
  const [cedula, setCedula] = useState("1723456789");
  const [correo, setCorreo] = useState("josue@triviaworld.com");

  // Estado de administración (Admin Console)
  const [adminTab, setAdminTab] = useState("usuarios"); // 'usuarios' | 'premios' | 'sorteos' | 'reportes' | 'auditoria'
  const [listaUsuarios, setListaUsuarios] = useState([
    { id: 1, nombre: "Josue_ec", email: "josue@triviaworld.com", puntos: 480, rol: "Usuario" },
    { id: 2, nombre: "Admin Master", email: "admin@triviaworld.com", puntos: 9999, rol: "Administrador" },
    { id: 3, nombre: "Maria_92", email: "maria@triviaworld.com", puntos: 350, rol: "Usuario" },
  ]);
  const [listaPremiosAdmin, setListaPremiosAdmin] = useState(PREMIOS);
  const [listaSorteosAdmin, setListaSorteosAdmin] = useState(SORTEOS);
  const [reporteFiltro, setReporteFiltro] = useState("historico");
  const [auditoriaLogs, setAuditoriaLogs] = useState([
    { id: "AUD-101", entidad: "Premios", accion: "Canje de premio", detalle: "Usuario Josue_ec canjeó '2 entradas de cine' (-300 pts)", fechaHora: "08 Dic 2026, 18:30", admin: "Josue_ec (Cliente)" },
    { id: "AUD-102", entidad: "Wallet", accion: "Compra de puntos", detalle: "Usuario Josue_ec compró paquete 600 pts (+600 pts, Tarjeta terminada en 8921)", fechaHora: "07 Dic 2026, 14:10", admin: "Josue_ec (Cliente)" },
    { id: "AUD-103", entidad: "Wallet", accion: "Modificación de saldo", detalle: "Saldo de Josue_ec modificado de 400 pts a 480 pts (+80 pts por Trivia Cultura General)", fechaHora: "07 Dic 2026, 12:00", admin: "admin@triviaworld.com" },
    { id: "AUD-104", entidad: "Catálogo", accion: "Actualización de stock", detalle: "Modificación de detalles en premio 'Combo de comida rápida'", fechaHora: "06 Dic 2026, 09:15", admin: "admin@triviaworld.com" },
    { id: "AUD-105", entidad: "Usuario", accion: "Cambio de rol", detalle: "Asignación de rol Administrador a Admin Master", fechaHora: "01 Dic 2026, 08:00", admin: "admin@triviaworld.com" }
  ]);

  const [editandoPremio, setEditandoPremio] = useState(null);
  const [editandoSorteo, setEditandoSorteo] = useState(null);
  const [editandoUsuario, setEditandoUsuario] = useState(null);

  function registrarAuditoria(entidad, accion, detalle) {
    const ahora = new Date();
    const fechaHora = ahora.toLocaleDateString("es-ES", { day: '2-digit', month: 'short', year: 'numeric' }) + ", " + ahora.toLocaleTimeString("es-ES", { hour: '2-digit', minute: '2-digit' });
    const nuevoLog = {
      id: "AUD-" + Math.floor(1000 + Math.random() * 9000),
      entidad,
      accion,
      detalle,
      fechaHora,
      admin: alias || "admin@triviaworld.com"
    };
    setAuditoriaLogs((logs) => [nuevoLog, ...logs]);
  }

  // Modales de confirmación para Admin (Editar / Eliminar con Aceptar y Cancelar)
  const [confirmModal, setConfirmModal] = useState(null); // { titulo, texto, onAceptar }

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

  function manejarLogin(e) {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      mostrarToast("Ingresa correo y contraseña");
      return;
    }
    if (!aceptaTycLogin) {
      mostrarToast("Debes aceptar los términos y condiciones");
      return;
    }

    if (loginEmail.toLowerCase() === "admin@triviaworld.com" || loginPassword === "admin123") {
      setRol("admin");
      setAlias("Administrador");
      ir("inicio");
      mostrarToast("Sesión iniciada como Administrador");
    } else {
      setRol("user");
      setAlias(loginEmail.split("@")[0]);
      ir("inicio");
      mostrarToast("Sesión iniciada correctamente");
    }
  }

  function manejarRegistro(e) {
    e.preventDefault();
    if (!regUsuario || !regEmail || !regPassword) {
      mostrarToast("Completa todos los campos de registro");
      return;
    }
    if (!aceptaTycReg) {
      mostrarToast("Debes aceptar los términos y condiciones");
      return;
    }
    setRol("user");
    setAlias(regUsuario);
    setPuntos(200); // Bono bienvenida
    mostrarToast("¡Cuenta creada con éxito! +200 pts de bienvenida");
    ir("inicio");
  }

  /* ----- Pantallas de acceso ----- */

  function Acceso() {
    const esRegistro = pantalla === "registro";
    const esRecuperar = pantalla === "recuperar";
    let titulo = "Inicia sesión";
    if (esRegistro) titulo = "Crea tu cuenta";
    if (esRecuperar) titulo = "Recupera tu contraseña";

    return (
      <div className="pantalla acceso justify-center items-center">
        <div className="w-full max-w-md tarjeta flex flex-col gap-4 p-6 shadow-xl">
          <div className="logo justify-center mb-2">
            <IconGlobe className="w-10 h-10" />
            <span>Trivia<b>World</b></span>
          </div>
          <h1 className="text-center">{titulo}</h1>

          {esRegistro ? (
            <form onSubmit={manejarRegistro} className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Nombre de usuario</label>
                <input className="campo mt-1" placeholder="Ej. Josue_ec" value={regUsuario} onChange={(e) => setRegUsuario(e.target.value)} required />
              </div>
              <div>
                <label className="etiqueta">Correo electrónico</label>
                <input className="campo mt-1" placeholder="correo@ejemplo.com" type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required />
              </div>
              <div>
                <label className="etiqueta">Contraseña</label>
                <input className="campo mt-1" placeholder="••••••••" type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required />
              </div>
              <label className="check mt-1">
                <input type="checkbox" checked={aceptaTycReg} onChange={(e) => setAceptaTycReg(e.target.checked)} required />
                Acepto los Términos y Condiciones y Políticas de Privacidad
              </label>
              <button type="submit" className="btn grande mt-2">Registrarse</button>
            </form>
          ) : esRecuperar ? (
            <div className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Correo electrónico</label>
                <input className="campo mt-1" placeholder="correo@ejemplo.com" type="email" />
              </div>
              <button className="btn grande mt-2" onClick={() => { mostrarToast("Enlace de recuperación enviado"); ir("login"); }}>Enviar enlace</button>
            </div>
          ) : (
            <form onSubmit={manejarLogin} className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Correo electrónico</label>
                <input className="campo mt-1" placeholder="usuario@triviaworld.com o admin@triviaworld.com" type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
              </div>
              <div>
                <label className="etiqueta">Contraseña</label>
                <input className="campo mt-1" placeholder="••••••••" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
              </div>
              <label className="check mt-1">
                <input type="checkbox" checked={aceptaTycLogin} onChange={(e) => setAceptaTycLogin(e.target.checked)} required />
                Acepto los Términos y Condiciones y Políticas de Privacidad
              </label>
              <button type="submit" className="btn grande mt-2">Iniciar sesión</button>
              
              <div className="flex gap-2 mt-2">
                <button type="button" className="btn btn-claro flex-1 text-xs" onClick={() => { setLoginEmail("josue@triviaworld.com"); setLoginPassword("123456"); }}>
                  Demo Usuario
                </button>
                <button type="button" className="btn btn-claro flex-1 text-xs" onClick={() => { setLoginEmail("admin@triviaworld.com"); setLoginPassword("admin123"); }}>
                  Demo Admin
                </button>
              </div>
            </form>
          )}

          <div className="enlaces mt-2">
            {pantalla !== "login" && <button className="enlace" onClick={() => ir("login")}>Ya tengo cuenta</button>}
            {pantalla !== "registro" && <button className="enlace" onClick={() => ir("registro")}>Crear cuenta nueva</button>}
            {pantalla === "login" && <button className="enlace" onClick={() => ir("recuperar")}>¿Olvidaste tu contraseña?</button>}
          </div>
        </div>
      </div>
    );
  }

  /* ----- Pantallas internas de Usuario ----- */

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

  /* ----- Pantalla de Panel de Administrador ----- */

  function AdminDashboard() {
    return (
      <div className="pantalla">
        <div className="sticky top-0 z-20 bg-[var(--fondo)] pt-1 pb-3 flex flex-col gap-3 border-b">
          <div className="cabecera">
            <div>
              <h1 className="text-2xl font-extrabold">Panel de Administración</h1>
              <p className="suave">Gestión general del sistema (Premios, Sorteos, Usuarios, Reportes y Auditoría)</p>
            </div>
            <button className="btn btn-claro text-xs shrink-0" onClick={() => { setRol("user"); ir("login"); }}>
              Cerrar sesión admin
            </button>
          </div>

          {/* Pestañas de Admin */}
          <div className="flex gap-2 overflow-x-auto py-1 shrink-0">
            <button className={`btn text-xs shrink-0 ${adminTab === 'usuarios' ? '' : 'btn-claro'}`} onClick={() => setAdminTab('usuarios')}>
              <IconUsers className="w-4 h-4 inline mr-1" /> Usuarios y Wallets
            </button>
            <button className={`btn text-xs shrink-0 ${adminTab === 'premios' ? '' : 'btn-claro'}`} onClick={() => setAdminTab('premios')}>
              <IconGift className="w-4 h-4 inline mr-1" /> Catálogo Premios
            </button>
            <button className={`btn text-xs shrink-0 ${adminTab === 'sorteos' ? '' : 'btn-claro'}`} onClick={() => setAdminTab('sorteos')}>
              <IconTicket className="w-4 h-4 inline mr-1" /> Sorteos
            </button>
            <button className={`btn text-xs shrink-0 ${adminTab === 'reportes' ? '' : 'btn-claro'}`} onClick={() => setAdminTab('reportes')}>
              <IconChart className="w-4 h-4 inline mr-1" /> Reportes
            </button>
            <button className={`btn text-xs shrink-0 ${adminTab === 'auditoria' ? '' : 'btn-claro'}`} onClick={() => setAdminTab('auditoria')}>
              <IconShield className="w-4 h-4 inline mr-1" /> Auditoría
            </button>
          </div>
        </div>

        {/* Contenido según pestaña */}
        {adminTab === 'usuarios' && (
          <div className="tarjeta flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Gestión de Usuarios y Wallets</h3>
              <button className="btn text-xs py-1.5 px-3 flex items-center gap-1" onClick={() => mostrarToast("Función de añadir usuario simulada")}>
                <IconPlus className="w-4 h-4" /> Nuevo usuario
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {listaUsuarios.map((u) => (
                <div key={u.id} className="fila flex justify-between items-center bg-gray-50 dark:bg-[#2b2b2b] p-3 rounded-xl border">
                  <div>
                    <strong>{u.nombre}</strong> ({u.email})
                    <p className="suave text-xs">Rol: {u.rol} · Saldo: <strong>{u.puntos} pts</strong></p>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-icono !w-9 !h-9" title="Editar" onClick={() => setEditandoUsuario({ ...u })}>
                      <IconEdit className="w-4 h-4" />
                    </button>
                    <button className="btn-icono !w-9 !h-9 text-red-600 border-red-300" title="Eliminar" onClick={() => setConfirmModal({
                      titulo: "Eliminar Usuario",
                      texto: "¿Está seguro de eliminar al usuario " + u.nombre + "?",
                      onAceptar: () => {
                        setListaUsuarios(listaUsuarios.filter(x => x.id !== u.id));
                        mostrarToast("Usuario eliminado correctamente");
                      }
                    })}>
                      <IconTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === 'premios' && (
          <div className="tarjeta flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Catálogo de Premios (Visible a Usuarios)</h3>
              <button className="btn text-xs py-1.5 px-3 flex items-center gap-1" onClick={() => setConfirmModal({
                titulo: "Añadir Premio",
                texto: "¿Desea añadir un nuevo premio al catálogo?",
                onAceptar: () => {
                  setListaPremiosAdmin([...listaPremiosAdmin, { id: Date.now(), nombre: "Nuevo Premio Exclusivo", puntos: 800, detalle: "Premio añadido por administrador." }]);
                  mostrarToast("Premio añadido con éxito");
                }
              })}>
                <IconPlus className="w-4 h-4" /> Añadir premio
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {listaPremiosAdmin.map((p) => (
                <div key={p.id} className="fila flex justify-between items-center bg-gray-50 dark:bg-[#2b2b2b] p-3 rounded-xl border">
                  <div>
                    <strong>{p.nombre}</strong> ({p.puntos} pts)
                    <p className="suave text-xs">{p.detalle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-icono !w-9 !h-9" title="Editar" onClick={() => setEditandoPremio({ ...p })}>
                      <IconEdit className="w-4 h-4" />
                    </button>
                    <button className="btn-icono !w-9 !h-9 text-red-600 border-red-300" title="Eliminar" onClick={() => setConfirmModal({
                      titulo: "Eliminar Premio",
                      texto: "¿Está seguro de eliminar el premio " + p.nombre + "?",
                      onAceptar: () => {
                        setListaPremiosAdmin(listaPremiosAdmin.filter(x => x.id !== p.id));
                        mostrarToast("Premio eliminado correctamente");
                      }
                    })}>
                      <IconTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === 'sorteos' && (
          <div className="tarjeta flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Gestión de Sorteos</h3>
              <button className="btn text-xs py-1.5 px-3 flex items-center gap-1" onClick={() => setConfirmModal({
                titulo: "Añadir Sorteo",
                texto: "¿Desea crear un nuevo sorteo?",
                onAceptar: () => {
                  setListaSorteosAdmin([...listaSorteosAdmin, { id: Date.now(), premio: "Sorteo Especial Navideño", costo: 100, fecha: "31 Dic 2026 · 23:00", reglas: "Gran sorteo final." }]);
                  mostrarToast("Sorteo creado con éxito");
                }
              })}>
                <IconPlus className="w-4 h-4" /> Nuevo sorteo
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {listaSorteosAdmin.map((s) => (
                <div key={s.id} className="fila flex justify-between items-center bg-gray-50 dark:bg-[#2b2b2b] p-3 rounded-xl border">
                  <div>
                    <strong>{s.premio}</strong> (Costo: {s.costo} pts)
                    <p className="suave text-xs">Fecha: {s.fecha} · {s.reglas}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-icono !w-9 !h-9" title="Editar" onClick={() => setEditandoSorteo({ ...s })}>
                      <IconEdit className="w-4 h-4" />
                    </button>
                    <button className="btn-icono !w-9 !h-9 text-red-600 border-red-300" title="Eliminar" onClick={() => setConfirmModal({
                      titulo: "Eliminar Sorteo",
                      texto: "¿Está seguro de eliminar el sorteo " + s.premio + "?",
                      onAceptar: () => {
                        setListaSorteosAdmin(listaSorteosAdmin.filter(x => x.id !== s.id));
                        mostrarToast("Sorteo eliminado correctamente");
                      }
                    })}>
                      <IconTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === 'reportes' && (
          <div className="tarjeta flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Reportes del Sistema</h3>
              <select className="campo text-xs py-1 px-2 w-auto" value={reporteFiltro} onChange={(e) => setReporteFiltro(e.target.value)}>
                <option value="7d">Últimos 7 días</option>
                <option value="30d">Últimos 30 días</option>
                <option value="historico">Histórico total acumulado</option>
              </select>
            </div>
            <p className="suave text-xs">Mostrando métricas para: {reporteFiltro === '7d' ? 'Últimos 7 días' : reporteFiltro === '30d' ? 'Últimos 30 días' : 'Histórico total acumulado'}</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Usuarios Registrados</p>
                <p className="text-2xl font-extrabold">{listaUsuarios.length}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Puntos en Circulación</p>
                <p className="text-2xl font-extrabold">{listaUsuarios.reduce((acc, u) => acc + u.puntos, 0)} pts</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Premios Canjeados</p>
                <p className="text-2xl font-extrabold">{misPremios.length + 12}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Sorteos Activos</p>
                <p className="text-2xl font-extrabold">{listaSorteosAdmin.length}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Puntos Comprados (USD)</p>
                <p className="text-2xl font-extrabold">$14.95</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#2b2b2b] p-4 rounded-xl border text-center">
                <p className="suave text-xs">Boletos Sorteos Vendidos</p>
                <p className="text-2xl font-extrabold">24</p>
              </div>
            </div>
          </div>
        )}

        {adminTab === 'auditoria' && (
          <div className="tarjeta flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Registro de Auditoría y Eventos</h3>
              <span className="codigo text-xs">Trazabilidad completa</span>
            </div>
            <div className="flex flex-col gap-2">
              {auditoriaLogs.map((log) => (
                <div key={log.id} className="fila flex justify-between items-start bg-gray-50 dark:bg-[#2b2b2b] p-3 rounded-xl border">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="codigo text-xs bg-[var(--primario)] text-white px-2 py-0.5 rounded">{log.entidad}</span>
                      <strong>{log.accion}</strong>
                      <span className="suave text-xs">({log.id})</span>
                    </div>
                    <p className="text-sm font-medium">{log.detalle}</p>
                    <p className="suave text-xs mt-1">Responsable: {log.admin} · {log.fechaHora}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ----- Selección de pantalla ----- */

  let contenido = null;
  if (pantalla === "login" || pantalla === "registro" || pantalla === "recuperar") contenido = Acceso();
  else if (rol === "admin") contenido = AdminDashboard();
  else if (pantalla === "inicio") contenido = Inicio();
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

  const sinBarra = pantalla === "login" || pantalla === "registro" || pantalla === "recuperar" || pantalla === "juego" || rol === "admin";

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

      {/* Modal de confirmación para Admin (Aceptar / Cancelar) */}
      {confirmModal && (
        <div className="modal-fondo">
          <div className="modal">
            <h3>{confirmModal.titulo}</h3>
            <p className="suave">{confirmModal.texto}</p>
            <div className="modal-botones">
              <button className="btn btn-claro" onClick={() => setConfirmModal(null)}>Cancelar</button>
              <button className="btn bg-[#C0091E] text-white" onClick={() => {
                const fn = confirmModal.onAceptar;
                setConfirmModal(null);
                if (fn) fn();
              }}>Aceptar</button>
            </div>
          </div>
        </div>
      )}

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
                <button className="btn btn-claro text-[var(--primario)] border-[var(--primario)]" onClick={() => { setSettingsAbierto(false); setRol("user"); ir("login"); }}>
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tarjeta emergente para editar premio */}
      {editandoPremio && (
        <div className="modal-fondo" onClick={() => setEditandoPremio(null)}>
          <div className="modal max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="m-0 text-xl font-bold">Editar Premio</h3>
              <button className="btn-icono" onClick={() => setEditandoPremio(null)}>
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Nombre del premio</label>
                <input className="campo mt-1" value={editandoPremio.nombre} onChange={(e) => setEditandoPremio({ ...editandoPremio, nombre: e.target.value })} />
              </div>
              <div>
                <label className="etiqueta">Costo de puntaje (pts)</label>
                <input className="campo mt-1" type="number" value={editandoPremio.puntos} onChange={(e) => setEditandoPremio({ ...editandoPremio, puntos: Number(e.target.value) })} />
              </div>
              <div>
                <label className="etiqueta">Validez / Detalles</label>
                <input className="campo mt-1" value={editandoPremio.detalle} onChange={(e) => setEditandoPremio({ ...editandoPremio, detalle: e.target.value })} />
              </div>
            </div>
            <div className="modal-botones mt-2">
              <button className="btn btn-claro" onClick={() => setEditandoPremio(null)}>Cancelar</button>
              <button className="btn" onClick={() => {
                const itemModificado = editandoPremio;
                setEditandoPremio(null);
                setConfirmModal({
                  titulo: "Confirmar edición",
                  texto: "¿Está seguro de guardar los cambios en el premio " + itemModificado.nombre + "?",
                  onAceptar: () => {
                    const original = listaPremiosAdmin.find(x => x.id === itemModificado.id);
                    setListaPremiosAdmin(listaPremiosAdmin.map(x => x.id === itemModificado.id ? itemModificado : x));
                    registrarAuditoria("Catálogo", "Edición de premio", `Premio '${itemModificado.nombre}' actualizado (Costo: ${original?.puntos} -> ${itemModificado.puntos} pts)`);
                    mostrarToast("Premio actualizado correctamente");
                  }
                });
              }}>Guardar cambios</button>
            </div>
          </div>
        </div>
      )}

      {/* Tarjeta emergente para editar sorteo */}
      {editandoSorteo && (
        <div className="modal-fondo" onClick={() => setEditandoSorteo(null)}>
          <div className="modal max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="m-0 text-xl font-bold">Editar Sorteo</h3>
              <button className="btn-icono" onClick={() => setEditandoSorteo(null)}>
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Premio del sorteo</label>
                <input className="campo mt-1" value={editandoSorteo.premio} onChange={(e) => setEditandoSorteo({ ...editandoSorteo, premio: e.target.value })} />
              </div>
              <div>
                <label className="etiqueta">Costo por boleto (pts)</label>
                <input className="campo mt-1" type="number" value={editandoSorteo.costo} onChange={(e) => setEditandoSorteo({ ...editandoSorteo, costo: Number(e.target.value) })} />
              </div>
              <div>
                <label className="etiqueta">Fecha y hora</label>
                <input className="campo mt-1" value={editandoSorteo.fecha} onChange={(e) => setEditandoSorteo({ ...editandoSorteo, fecha: e.target.value })} />
              </div>
              <div>
                <label className="etiqueta">Reglas / Validez</label>
                <input className="campo mt-1" value={editandoSorteo.reglas} onChange={(e) => setEditandoSorteo({ ...editandoSorteo, reglas: e.target.value })} />
              </div>
            </div>
            <div className="modal-botones mt-2">
              <button className="btn btn-claro" onClick={() => setEditandoSorteo(null)}>Cancelar</button>
              <button className="btn" onClick={() => {
                const itemModificado = editandoSorteo;
                setEditandoSorteo(null);
                setConfirmModal({
                  titulo: "Confirmar edición",
                  texto: "¿Está seguro de guardar los cambios para el sorteo " + itemModificado.premio + "?",
                  onAceptar: () => {
                    const original = listaSorteosAdmin.find(x => x.id === itemModificado.id);
                    setListaSorteosAdmin(listaSorteosAdmin.map(x => x.id === itemModificado.id ? itemModificado : x));
                    registrarAuditoria("Sorteos", "Edición de sorteo", `Sorteo '${itemModificado.premio}' actualizado (Costo: ${original?.costo} -> ${itemModificado.costo} pts)`);
                    mostrarToast("Sorteo actualizado correctamente");
                  }
                });
              }}>Guardar cambios</button>
            </div>
          </div>
        </div>
      )}

      {/* Tarjeta emergente para editar usuario */}
      {editandoUsuario && (
        <div className="modal-fondo" onClick={() => setEditandoUsuario(null)}>
          <div className="modal max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="m-0 text-xl font-bold">Editar Usuario</h3>
              <button className="btn-icono" onClick={() => setEditandoUsuario(null)}>
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="etiqueta">Nombre de usuario</label>
                <input className="campo mt-1" value={editandoUsuario.nombre} onChange={(e) => setEditandoUsuario({ ...editandoUsuario, nombre: e.target.value })} />
              </div>
              <div>
                <label className="etiqueta">Correo electrónico</label>
                <input className="campo mt-1" type="email" value={editandoUsuario.email} onChange={(e) => setEditandoUsuario({ ...editandoUsuario, email: e.target.value })} />
              </div>
              <div>
                <label className="etiqueta">Puntos / Saldo (pts)</label>
                <input className="campo mt-1" type="number" value={editandoUsuario.puntos} onChange={(e) => setEditandoUsuario({ ...editandoUsuario, puntos: Number(e.target.value) })} />
              </div>
              <div>
                <label className="etiqueta">Rol</label>
                <select className="campo mt-1" value={editandoUsuario.rol} onChange={(e) => setEditandoUsuario({ ...editandoUsuario, rol: e.target.value })}>
                  <option value="Usuario">Usuario</option>
                  <option value="Administrador">Administrador</option>
                </select>
              </div>
            </div>
            <div className="modal-botones mt-2">
              <button className="btn btn-claro" onClick={() => setEditandoUsuario(null)}>Cancelar</button>
              <button className="btn" onClick={() => {
                const itemModificado = editandoUsuario;
                setEditandoUsuario(null);
                setConfirmModal({
                  titulo: "Confirmar edición",
                  texto: "¿Está seguro de guardar los cambios para el usuario " + itemModificado.nombre + "?",
                  onAceptar: () => {
                    const original = listaUsuarios.find(x => x.id === itemModificado.id);
                    setListaUsuarios(listaUsuarios.map(x => x.id === itemModificado.id ? itemModificado : x));
                    registrarAuditoria("Usuario", "Edición de usuario", `Usuario '${itemModificado.nombre}' actualizado (Saldo: ${original?.puntos} -> ${itemModificado.puntos} pts, Rol: ${itemModificado.rol})`);
                    mostrarToast("Usuario actualizado correctamente");
                  }
                });
              }}>Guardar cambios</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
