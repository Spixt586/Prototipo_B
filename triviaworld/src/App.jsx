import { useState, useEffect } from "react";
import "./App.css";
import { CATEGORIAS, PREGUNTAS, PREMIOS, SORTEOS, GANADORES, PAQUETES, NOTIFICACIONES } from "./datos";

const TIEMPO_PREGUNTA = 15;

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
        <p>{modal.texto}</p>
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

  // Temporizador: si se agota, la respuesta se marca incorrecta
  useEffect(() => {
    if (seleccion !== null) return;
    if (tiempo === 0) {
      responder(-1);
      return;
    }
    const t = setTimeout(() => setTiempo(tiempo - 1), 1000);
    return () => clearTimeout(t);
  }, [tiempo, seleccion]);

  function responder(opcion) {
    if (seleccion !== null) return;
    setSeleccion(opcion);

    let nuevosAciertos = aciertos;
    let nuevaRacha = 0;
    let nuevosGanados = ganados;
    let nuevaMejor = mejorRacha;

    if (opcion === pregunta.correcta) {
      nuevosAciertos = aciertos + 1;
      nuevaRacha = racha + 1;
      // Bonus x2 con racha de 3 o más
      const puntosPregunta = nuevaRacha >= 3 ? 20 : 10;
      nuevosGanados = ganados + puntosPregunta;
      setFlotante(nuevaRacha >= 3 ? "+20  x2" : "+10");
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
  }

  const letras = ["A", "B", "C", "D"];
  const botones = [];
  for (let i = 0; i < pregunta.opciones.length; i++) {
    let clase = "opcion";
    if (seleccion !== null) {
      if (i === pregunta.correcta) clase += " correcta";
      else if (i === seleccion) clase += " incorrecta";
    }
    botones.push(
      <button key={i} className={clase} onClick={() => responder(i)}>
        <span className="letra">{letras[i]}</span>
        {pregunta.opciones[i]}
      </button>
    );
  }

  return (
    <div className="pantalla juego">
      <div className="juego-cabecera">
        <button className="btn-icono" onClick={onSalir} aria-label="Salir">✕</button>
        <span>Pregunta {indice + 1} de {preguntas.length}</span>
        <span className={tiempo <= 5 ? "reloj urgente" : "reloj"}>⏱ {tiempo}s</span>
      </div>
      <Barra porcentaje={(tiempo * 100) / TIEMPO_PREGUNTA} />

      <div className="imagen-pregunta" role="img" aria-label={pregunta.alt} style={{ background: categoria.color }}>
        <span>{pregunta.imagen}</span>
        {flotante !== "" && <div className="puntos-flotantes">{flotante}</div>}
      </div>

      <h2 className="pregunta-texto">{pregunta.texto}</h2>
      <div className="opciones">{botones}</div>
      <p className="juego-pie">Ganados en esta partida: <strong>{ganados} pts</strong> · Racha: {racha}</p>
    </div>
  );
}

/* ---------- Tarjeta de sorteo (UC-08) ---------- */

function TarjetaSorteo({ sorteo, misBoletos, onParticipar }) {
  const [cantidad, setCantidad] = useState(1);
  return (
    <div className="tarjeta sorteo">
      <div className="sorteo-icono">{sorteo.icono}</div>
      <div className="sorteo-info">
        <h3>{sorteo.premio}</h3>
        <p className="suave">Sorteo: {sorteo.fecha}</p>
        <p className="suave">{sorteo.reglas}</p>
        <p>Costo: <strong>{sorteo.costo} pts</strong> por boleto · Tus boletos: <strong>{misBoletos}</strong></p>
        <div className="selector">
          <button className="btn-icono" onClick={() => setCantidad(cantidad > 1 ? cantidad - 1 : 1)}>−</button>
          <span>{cantidad}</span>
          <button className="btn-icono" onClick={() => setCantidad(cantidad + 1)}>+</button>
          <button className="btn" onClick={() => onParticipar(sorteo, cantidad)}>Participar · {cantidad * sorteo.costo} pts</button>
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
    { fecha: "07 Dic", concepto: "Trivia Cine", monto: 60 },
    { fecha: "05 Dic", concepto: "Boletos: entradas de cine", monto: -100 },
    { fecha: "03 Dic", concepto: "Trivia Cultura general", monto: 90 },
  ]);
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [resultado, setResultado] = useState(null);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [boletos, setBoletos] = useState({});
  const [misPremios, setMisPremios] = useState([]);
  const [alias, setAlias] = useState("Josue_ec");
  const [notificar, setNotificar] = useState(true);
  const [idioma, setIdioma] = useState("Español");

  function ir(nombre) {
    setPantalla(nombre);
  }

  function mostrarToast(texto) {
    setToast(texto);
    setTimeout(() => setToast(""), 2200);
  }

  // Cada cambio de puntos queda en el ledger (RN-05)
  function mover(concepto, monto) {
    setPuntos((p) => p + monto);
    setMovimientos((m) => [{ fecha: "Hoy", concepto: concepto, monto: monto }, ...m]);
  }

  function faltanPuntos() {
    setModal({
      titulo: "Te faltan puntos",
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
        mostrarToast("¡Listo! Tienes " + cantidad + " boleto(s) nuevos");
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
        setMisPremios([{ nombre: premio.nombre, icono: premio.icono, codigo: codigo }, ...misPremios]);
        mostrarToast("Premio canjeado. Revisa «Mis premios»");
      },
    });
  }

  function comprar(paquete) {
    setModal({
      titulo: "Confirmar compra",
      texto: "Pagarás " + paquete.precio + " por " + paquete.puntos + " pts (pago simulado).",
      textoOk: "Pagar",
      onOk: () => {
        mover("Compra de puntos", paquete.puntos);
        mostrarToast("+" + paquete.puntos + " pts acreditados");
      },
    });
  }

  /* ----- Pantallas de acceso (UC-01, UC-02, UC-03) ----- */

  function Acceso() {
    const esRegistro = pantalla === "registro";
    const esRecuperar = pantalla === "recuperar";
    let titulo = "Inicia sesión";
    let boton = "Entrar";
    if (esRegistro) { titulo = "Crea tu cuenta"; boton = "Crear cuenta"; }
    if (esRecuperar) { titulo = "Recupera tu contraseña"; boton = "Enviar enlace"; }

    function enviar() {
      if (esRecuperar) {
        mostrarToast("Te enviamos un enlace al correo");
        ir("login");
      } else {
        ir("inicio");
      }
    }

    return (
      <div className="pantalla acceso">
        <div className="logo">🧠<span>Trivia<b>World</b></span></div>
        <h1>{titulo}</h1>
        {esRegistro && <input className="campo" placeholder="Nombre" />}
        <input className="campo" placeholder="Correo electrónico" type="email" />
        {!esRecuperar && <input className="campo" placeholder="Contraseña" type="password" />}
        {esRegistro && (
          <label className="check"><input type="checkbox" defaultChecked /> Acepto los Términos y la Privacidad</label>
        )}
        <button className="btn grande" onClick={enviar}>{boton}</button>

        {!esRecuperar && (
          <div className="sso">
            <button className="btn btn-claro" onClick={() => ir("inicio")}>Continuar con Google</button>
            <button className="btn btn-claro" onClick={() => ir("inicio")}>Continuar con Apple</button>
          </div>
        )}

        <div className="enlaces">
          {pantalla !== "login" && <button className="enlace" onClick={() => ir("login")}>Ya tengo cuenta</button>}
          {pantalla !== "registro" && <button className="enlace" onClick={() => ir("registro")}>Crear cuenta</button>}
          {pantalla === "login" && <button className="enlace" onClick={() => ir("recuperar")}>¿Olvidaste tu contraseña?</button>}
        </div>
      </div>
    );
  }

  /* ----- Pantallas internas ----- */

  function Inicio() {
    // Premio más cercano que aún no alcanza el usuario
    let proximo = PREMIOS[PREMIOS.length - 1];
    for (let i = 0; i < PREMIOS.length; i++) {
      if (PREMIOS[i].puntos > puntos) { proximo = PREMIOS[i]; break; }
    }

    const tarjetas = [];
    for (let i = 0; i < CATEGORIAS.length; i++) {
      const c = CATEGORIAS[i];
      tarjetas.push(
        <button key={c.id} className="categoria" style={{ background: c.color }}
          onClick={() => { setCategoria(c); ir("categoria"); }}>
          <span className="categoria-icono">{c.icono}</span>
          <span>{c.nombre}</span>
        </button>
      );
    }

    return (
      <div className="pantalla">
        <div className="cabecera">
          <div>
            <p className="suave">Hola,</p>
            <h1>{alias}</h1>
          </div>
          <div className="cabecera-acciones">
            <button className="btn-icono" onClick={() => ir("notificaciones")} aria-label="Notificaciones">🔔</button>
            <ChipPuntos puntos={puntos} onClick={() => ir("wallet")} />
          </div>
        </div>

        <div className="tarjeta progreso">
          <p>Tu próximo premio: <strong>{proximo.icono} {proximo.nombre}</strong></p>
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
        <button className="btn-icono atras" onClick={() => ir("inicio")} aria-label="Volver">←</button>
        <div className="portada" style={{ background: categoria.color }}>{categoria.icono}</div>
        <h1>{categoria.nombre}</h1>
        <p className="suave">{categoria.descripcion}</p>
        <p>3 preguntas con imagen · 15 s por pregunta · +10 pts por acierto</p>
        <button className="btn grande" onClick={() => ir("juego")}>Empezar</button>
      </div>
    );
  }

  function Resultado() {
    return (
      <div className="pantalla centrado">
        <div className="trofeo">🏆</div>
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
    const filas = [];
    for (let i = 0; i < movimientos.length; i++) {
      const m = movimientos[i];
      filas.push(
        <div key={i} className="fila">
          <div>
            <strong>{m.concepto}</strong>
            <p className="suave">{m.fecha}</p>
          </div>
          <span className={m.monto > 0 ? "monto mas" : "monto menos"}>{m.monto > 0 ? "+" : ""}{m.monto}</span>
        </div>
      );
    }
    const metas = [];
    for (let i = 0; i < PREMIOS.length; i++) {
      metas.push(
        <div key={PREMIOS[i].id} className="meta">
          <p>{PREMIOS[i].icono} {PREMIOS[i].nombre}</p>
          <Barra porcentaje={porcentaje(PREMIOS[i].puntos)} />
        </div>
      );
    }
    return (
      <div className="pantalla">
        <h1>Wallet de puntos</h1>
        <div className="saldo">
          <p>Saldo total</p>
          <p className="gran-numero">{puntos} pts</p>
          <button className="btn" onClick={() => ir("comprar")}>Comprar puntos</button>
        </div>
        <h2>Progreso hacia premios</h2>
        {metas}
        <h2>Movimientos</h2>
        <div className="tarjeta">{filas}</div>
      </div>
    );
  }

  function Comprar() {
    const items = [];
    for (let i = 0; i < PAQUETES.length; i++) {
      const p = PAQUETES[i];
      items.push(
        <button key={p.id} className="paquete" onClick={() => comprar(p)}>
          <span className="paquete-puntos">{p.puntos} pts</span>
          <span className="paquete-precio">{p.precio}</span>
        </button>
      );
    }
    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("wallet")} aria-label="Volver">←</button>
        <h1>Comprar puntos</h1>
        <p className="suave">Elige un paquete. Métodos: tarjeta, Google Pay y Apple Pay (simulado).</p>
        <div className="paquetes">{items}</div>
      </div>
    );
  }

  function Sorteos() {
    const lista = [];
    for (let i = 0; i < SORTEOS.length; i++) {
      lista.push(
        <TarjetaSorteo key={SORTEOS[i].id} sorteo={SORTEOS[i]} misBoletos={boletos[SORTEOS[i].id] || 0} onParticipar={participar} />
      );
    }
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
    const lista = [];
    for (let i = 0; i < PREMIOS.length; i++) {
      const p = PREMIOS[i];
      lista.push(
        <div key={p.id} className="tarjeta premio">
          <div className="premio-icono">{p.icono}</div>
          <div className="premio-info">
            <h3>{p.nombre}</h3>
            <p className="suave">{p.detalle}</p>
            <Barra porcentaje={porcentaje(p.puntos)} />
            <button className="btn" onClick={() => canjear(p)}>Canjear · {p.puntos} pts</button>
          </div>
        </div>
      );
    }
    const mios = [];
    for (let i = 0; i < misPremios.length; i++) {
      mios.push(
        <div key={i} className="fila">
          <span>{misPremios[i].icono} {misPremios[i].nombre}</span>
          <span className="codigo">{misPremios[i].codigo}</span>
        </div>
      );
    }
    return (
      <div className="pantalla">
        <div className="cabecera">
          <h1>Premios</h1>
          <ChipPuntos puntos={puntos} onClick={() => ir("wallet")} />
        </div>
        {lista}
        <h2>Mis premios</h2>
        <div className="tarjeta">
          {misPremios.length === 0 ? <p className="suave">Aún no has canjeado premios. Tu comprobante aparecerá aquí.</p> : mios}
        </div>
      </div>
    );
  }

  function Ganadores() {
    const lista = [];
    for (let i = 0; i < GANADORES.length; i++) {
      lista.push(
        <div key={i} className="fila">
          <div>
            <strong>{GANADORES[i].sorteo}</strong>
            <p className="suave">{GANADORES[i].fecha}</p>
          </div>
          <span className="codigo">{GANADORES[i].ganador}</span>
        </div>
      );
    }
    const mios = [];
    for (let i = 0; i < SORTEOS.length; i++) {
      const n = boletos[SORTEOS[i].id] || 0;
      if (n > 0) {
        mios.push(
          <div key={i} className="fila">
            <span>{SORTEOS[i].icono} {SORTEOS[i].premio}</span>
            <span className="codigo">{n} boleto(s)</span>
          </div>
        );
      }
    }
    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("sorteos")} aria-label="Volver">←</button>
        <h1>Ganadores</h1>
        <div className="tarjeta">{lista}</div>
        <h2>Mis participaciones</h2>
        <div className="tarjeta">
          {mios.length === 0 ? <p className="suave">Aún no participas en sorteos. Elige uno y usa tus puntos.</p> : mios}
        </div>
      </div>
    );
  }

  function Perfil() {
    return (
      <div className="pantalla">
        <h1>Perfil</h1>
        <div className="avatar">🙂</div>
        <label className="etiqueta">Alias visible en ganadores</label>
        <input className="campo" value={alias} onChange={(e) => setAlias(e.target.value)} />
        <label className="etiqueta">Idioma</label>
        <select className="campo" value={idioma} onChange={(e) => setIdioma(e.target.value)}>
          <option>Español</option>
          <option>English</option>
        </select>
        <label className="check">
          <input type="checkbox" checked={notificar} onChange={(e) => setNotificar(e.target.checked)} /> Recibir notificaciones
        </label>
        <button className="btn grande" onClick={() => mostrarToast("Cambios guardados")}>Guardar cambios</button>
        <button className="btn btn-claro grande" onClick={() => ir("login")}>Cerrar sesión</button>
      </div>
    );
  }

  function Notificaciones() {
    const lista = [];
    for (let i = 0; i < NOTIFICACIONES.length; i++) {
      lista.push(
        <div key={i} className="fila">
          <span className="notif-icono">{NOTIFICACIONES[i].icono}</span>
          <div>
            <p>{NOTIFICACIONES[i].texto}</p>
            <p className="suave">{NOTIFICACIONES[i].hora}</p>
          </div>
        </div>
      );
    }
    return (
      <div className="pantalla">
        <button className="btn-icono atras" onClick={() => ir("inicio")} aria-label="Volver">←</button>
        <h1>Notificaciones</h1>
        <div className="tarjeta">{lista}</div>
      </div>
    );
  }

  /* ----- Selección de pantalla ----- */

  let contenido = null;
  if (pantalla === "login" || pantalla === "registro" || pantalla === "recuperar") contenido = Acceso();
  else if (pantalla === "inicio") contenido = Inicio();
  else if (pantalla === "categoria") contenido = DetalleCategoria();
  else if (pantalla === "juego") contenido = <Juego key={categoria.id + Date.now()} categoria={categoria} onFin={terminarJuego} onSalir={() => ir("categoria")} />;
  else if (pantalla === "resultado") contenido = Resultado();
  else if (pantalla === "wallet") contenido = Wallet();
  else if (pantalla === "comprar") contenido = Comprar();
  else if (pantalla === "sorteos") contenido = Sorteos();
  else if (pantalla === "premios") contenido = Premios();
  else if (pantalla === "ganadores") contenido = Ganadores();
  else if (pantalla === "perfil") contenido = Perfil();
  else if (pantalla === "notificaciones") contenido = Notificaciones();

  // La barra inferior se oculta en acceso y durante la partida
  const sinBarra = pantalla === "login" || pantalla === "registro" || pantalla === "recuperar" || pantalla === "juego";

  const pestañas = [
    { id: "inicio", icono: "🏠", texto: "Inicio" },
    { id: "premios", icono: "🎁", texto: "Premios" },
    { id: "sorteos", icono: "🎟️", texto: "Sorteos" },
    { id: "wallet", icono: "👛", texto: "Wallet" },
    { id: "perfil", icono: "👤", texto: "Perfil" },
  ];
  const botonesBarra = [];
  for (let i = 0; i < pestañas.length; i++) {
    const activa = pantalla === pestañas[i].id;
    botonesBarra.push(
      <button key={pestañas[i].id} className={activa ? "tab activa" : "tab"} onClick={() => ir(pestañas[i].id)}>
        <span>{pestañas[i].icono}</span>
        {pestañas[i].texto}
      </button>
    );
  }

  return (
    <div className="telefono">
      <div className="contenido">{contenido}</div>
      {!sinBarra && <nav className="barra-inferior">{botonesBarra}</nav>}
      {toast !== "" && <div className="toast">{toast}</div>}
      <Modal modal={modal} onCerrar={() => setModal(null)} />
    </div>
  );
}
