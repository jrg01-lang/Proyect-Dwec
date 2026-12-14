import { useEffect, useState } from 'react';
import { perfilProfesional } from '../datos/datosPortafoli';
import {
  guardarEnLocalStorage,
  leerDeLocalStorage,
} from '../utilidades/almacenamiento';

const CLAVE_MENSAJES = 'digitalevolution_mensajes_contacto';

/**
 * Página de contacto sencilla con validación y guardado en localStorage.
 */
export function Contacto({ idioma, textos }) {
  const [mensajesGuardados, setMensajesGuardados] = useState(() =>
    leerDeLocalStorage(CLAVE_MENSAJES, []),
  );

  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    empresa: '',
    indiceAsunto: 0,
    mensaje: '',
    aceptaPrivacidad: false,
  });

  const [errores, setErrores] = useState({});
  const [enviadoConExito, setEnviadoConExito] = useState(false);

  useEffect(() => {
    guardarEnLocalStorage(CLAVE_MENSAJES, mensajesGuardados);
  }, [mensajesGuardados]);

  const validarFormulario = () => {
    const nuevosErrores = {};
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formulario.nombre.trim().length < 2) {
      nuevosErrores.nombre = textos.errores.nombre;
    }
    if (!patronEmail.test(formulario.email.trim())) {
      nuevosErrores.email = textos.errores.email;
    }
    if (formulario.mensaje.trim().length < 10) {
      nuevosErrores.mensaje = textos.errores.mensaje;
    }
    if (!formulario.aceptaPrivacidad) {
      nuevosErrores.aceptaPrivacidad = textos.errores.privacidad;
    }

    return nuevosErrores;
  };

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name === 'indiceAsunto' ? Number(value) : value,
    }));

    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    const erroresDetectados = validarFormulario();

    if (Object.keys(erroresDetectados).length > 0) {
      setErrores(erroresDetectados);
      setEnviadoConExito(false);
      return;
    }

    const nuevoMensaje = {
      id: Date.now(),
      nombre: formulario.nombre.trim(),
      email: formulario.email.trim(),
      empresa: formulario.empresa.trim(),
      asunto: textos.opcionesAsunto[formulario.indiceAsunto] || textos.opcionesAsunto[0],
      mensaje: formulario.mensaje.trim(),
      fecha: new Date().toLocaleString(idioma === 'ca' ? 'ca-ES' : 'es-ES'),
    };

    setMensajesGuardados((prev) => [nuevoMensaje, ...prev]);
    setEnviadoConExito(true);
    setErrores({});
    setFormulario({
      nombre: '',
      email: '',
      empresa: '',
      indiceAsunto: 0,
      mensaje: '',
      aceptaPrivacidad: false,
    });
  };

  const eliminarMensaje = (id) => {
    setMensajesGuardados((prev) => prev.filter((m) => m.id !== id));
  };

  const limpiarHistorial = () => {
    setMensajesGuardados([]);
  };

  return (
    <div>
      <h1>{textos.titulo}</h1>
      <p className="texto-suave">{textos.subtitulo}</p>

      <div className="caja">
        <h3>{textos.infoTitulo}</h3>
        <ul style={{ margin: 0, paddingLeft: '18px' }}>
          <li>
            <strong>{textos.etiquetaCorreo}:</strong> {perfilProfesional.correo}
          </li>
          <li>
            <strong>{textos.etiquetaTelefono}:</strong> {perfilProfesional.telefono}
          </li>
          <li>
            <strong>{textos.etiquetaUbicacion}:</strong> {perfilProfesional.ubicacion[idioma]}
          </li>
          <li>
            <strong>{textos.etiquetaHorario}:</strong> {textos.horarioValor}
          </li>
        </ul>
      </div>

      <h2>{textos.formTitulo}</h2>

      {enviadoConExito && (
        <div className="alerta alerta--exito" role="status">
          <strong>{textos.exitoTitulo}</strong>
          <div>{textos.exitoTexto}</div>
        </div>
      )}

      <form onSubmit={manejarEnvio} noValidate className="caja">
        <div className="grupo-campo">
          <label htmlFor="contacto-nombre">{textos.campoNombre} *</label>
          <input
            id="contacto-nombre"
            name="nombre"
            type="text"
            className={`control-formulario ${errores.nombre ? 'control-formulario--error' : ''}`}
            placeholder={textos.placeholderNombre}
            value={formulario.nombre}
            onChange={manejarCambio}
          />
          {errores.nombre && <span className="texto-error">{errores.nombre}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="contacto-email">{textos.campoEmail} *</label>
          <input
            id="contacto-email"
            name="email"
            type="email"
            className={`control-formulario ${errores.email ? 'control-formulario--error' : ''}`}
            placeholder={textos.placeholderEmail}
            value={formulario.email}
            onChange={manejarCambio}
          />
          {errores.email && <span className="texto-error">{errores.email}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="contacto-empresa">{textos.campoEmpresa}</label>
          <input
            id="contacto-empresa"
            name="empresa"
            type="text"
            className="control-formulario"
            placeholder={textos.placeholderEmpresa}
            value={formulario.empresa}
            onChange={manejarCambio}
          />
        </div>

        <div className="grupo-campo">
          <label htmlFor="contacto-asunto">{textos.campoAsunto}</label>
          <select
            id="contacto-asunto"
            name="indiceAsunto"
            className="control-formulario"
            value={formulario.indiceAsunto}
            onChange={manejarCambio}
          >
            {textos.opcionesAsunto.map((opcion, indice) => (
              <option key={opcion} value={indice}>
                {opcion}
              </option>
            ))}
          </select>
        </div>

        <div className="grupo-campo">
          <label htmlFor="contacto-mensaje">{textos.campoMensaje} *</label>
          <textarea
            id="contacto-mensaje"
            name="mensaje"
            rows={4}
            className={`control-formulario ${errores.mensaje ? 'control-formulario--error' : ''}`}
            placeholder={textos.placeholderMensaje}
            value={formulario.mensaje}
            onChange={manejarCambio}
          />
          {errores.mensaje && <span className="texto-error">{errores.mensaje}</span>}
        </div>

        <div className="grupo-campo">
          <label className="casilla-linea">
            <input
              type="checkbox"
              name="aceptaPrivacidad"
              checked={formulario.aceptaPrivacidad}
              onChange={manejarCambio}
            />
            <span>{textos.campoPrivacidad}</span>
          </label>
          {errores.aceptaPrivacidad && (
            <span className="texto-error">{errores.aceptaPrivacidad}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primario">
          {textos.btnEnviar}
        </button>
      </form>

      <hr className="separador" />

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <h2 style={{ margin: 0 }}>
            {textos.historialTitulo} ({mensajesGuardados.length})
          </h2>
          {mensajesGuardados.length > 0 && (
            <button type="button" className="btn btn-pequeno" onClick={limpiarHistorial}>
              {textos.btnLimpiarHistorial}
            </button>
          )}
        </div>

        {mensajesGuardados.length === 0 ? (
          <p className="texto-suave">{textos.historialVacio}</p>
        ) : (
          mensajesGuardados.map((item) => (
            <article key={item.id} className="item-guardado">
              <div>
                <strong>{item.nombre}</strong> ({item.email})
                {item.empresa ? ` · ${item.empresa}` : ''}
              </div>
              <div className="texto-suave" style={{ fontSize: '13px' }}>
                {item.asunto} — {item.fecha}
              </div>
              <p style={{ margin: '6px 0' }}>{item.mensaje}</p>
              <button
                type="button"
                className="btn btn-pequeno"
                onClick={() => eliminarMensaje(item.id)}
              >
                {textos.btnEliminarItem}
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
