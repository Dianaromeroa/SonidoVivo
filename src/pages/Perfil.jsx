import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { listarMisMensajes } from "../services/sonidoVivoApi.js";
import { formatearFecha } from "../utils/formato.js";

export default function Perfil() {
  const { sesion } = useAuth();
  const [mensajes, setMensajes] = useState([]);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (sesion?.rol !== "CLIENTE") return;
    listarMisMensajes().then(setMensajes).catch((error) => setAviso(error.message || "No fue posible cargar tus mensajes."));
  }, [sesion?.rol]);

  return <section className="mis-pedidos"><header className="page-heading"><p className="eyebrow">Tu cuenta</p><h1>Mi perfil</h1><p className="texto-secundario">Datos almacenados en tu cuenta Sonido Vivo.</p></header><article className="dashboard-card"><dl className="row mb-0"><dt className="col-sm-3">Nombre</dt><dd className="col-sm-9">{sesion?.nombre}</dd><dt className="col-sm-3">Correo</dt><dd className="col-sm-9">{sesion?.email || sesion?.correo}</dd><dt className="col-sm-3">Rol</dt><dd className="col-sm-9">{sesion?.rol}</dd><dt className="col-sm-3">Teléfono</dt><dd className="col-sm-9">{sesion?.telefono || "No registrado"}</dd><dt className="col-sm-3">Dirección</dt><dd className="col-sm-9">{sesion?.direccion || "No registrada"}</dd><dt className="col-sm-3">Comuna / región</dt><dd className="col-sm-9">{[sesion?.comuna, sesion?.region].filter(Boolean).join(", ") || "No registrada"}</dd></dl></article>{sesion?.rol === "CLIENTE" && <section className="dashboard-card mt-4"><div className="dashboard-card-header"><div><p className="seccion-etiqueta">Atención Sonido Vivo</p><h2>Mis mensajes y solicitudes</h2></div></div>{aviso && <p className="mensaje-operacion" role="status">{aviso}</p>}{mensajes.length ? <div className="mis-conversaciones">{mensajes.map((mensaje) => <article className="conversacion-cliente" key={`${mensaje.tipo}-${mensaje.id}`}><header className="conversacion-cliente-cabecera"><div><p className="eyebrow">{mensaje.tipo === "reparacion" ? "Solicitud de reparación" : "Mensaje de contacto"}</p><h3>{mensaje.estado}</h3></div><small>{formatearFecha(mensaje.fecha, { dateStyle: "medium", timeStyle: "short" })}</small></header><div className="burbuja-mensaje burbuja-cliente"><strong>Tú</strong><p>{mensaje.tipo === "reparacion" ? mensaje.descripcion : mensaje.mensaje}</p></div>{mensaje.respuesta ? <div className="burbuja-mensaje burbuja-sonido-vivo"><strong>Sonido Vivo</strong><p>{mensaje.respuesta}</p>{mensaje.fechaRespuesta && <small>{formatearFecha(mensaje.fechaRespuesta, { dateStyle: "medium", timeStyle: "short" })}</small>}</div> : <div className="respuesta-pendiente"><strong>Sonido Vivo</strong><p>Aún no hemos respondido esta solicitud.</p></div>}</article>)}</div> : <p className="texto-secundario mb-0">Aún no tienes mensajes ni solicitudes asociados a este correo.</p>}</section>}</section>;
}