import { useEffect, useState } from 'react';
import { edicionesNewsletter } from '../datos/datosPortafoli';
import {
  guardarEnLocalStorage,
  leerDeLocalStorage,
} from '../utilidades/almacenamiento';

const CLAVE_SUSCRIPTORES = 'digitalevolution_suscriptores_newsletter';

/**
 * Página sencilla del newsletter mensual con registro en localStorage.
 */
export function Newsletter({ idioma, textos }) {
  const [suscriptores, setSuscriptores] = useState(() =>
    leerDeLocalStorage(CLAVE_SUSCRIPTORES, []),
  );

  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    indicePerfil: 0,
    intereses: [0],
    aceptaEnvio: false,
  });

  const [errores, setErrores] = useState({});
  const [mensajeEstado, setMensajeEstado] = useState(null);

  useEffect(() => {
    guardarEnLocalStorage(CLAVE_SUSCRIPTORES, suscriptores);
  }, [suscriptores]);

  const alternarInteres = (indice) => {
    setFormulario((prev) => {
      const existe = prev.intereses.includes(indice);
      const actualizados = existe
        ? prev.intereses.filter((item) => item !== indice)
        : [...prev.intereses, indice];
      return { ...prev, intereses: actualizados };
    });

    if (errores.intereses) {
      setErrores((prev) => ({ ...prev, intereses: undefined }));
    }
  };

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name === 'indicePerfil' ? Number(value) : value,
    }));

    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formulario.nombre.trim().length < 2) {
      nuevosErrores.nombre = textos.errores.nombre;
    }
    if (!patronEmail.test(formulario.email.trim())) {
      nuevosErrores.email = textos.errores.email;
    }
    if (formulario.intereses.length === 0) {
      nuevosErrores.intereses = textos.errores.intereses;
    }
    if (!formulario.aceptaEnvio) {
      nuevosErrores.aceptaEnvio = textos.errores.acepto;
    }

    return nuevosErrores;
  };

  const manejarSuscripcion = (evento) => {
    evento.preventDefault();
    const erroresDetectados = validar();

    if (Object.keys(erroresDetectados).length > 0) {
      setErrores(erroresDetectados);
      setMensajeEstado(null);
      return;
    }

    const emailNormalizado = formulario.email.trim().toLowerCase();
    const yaExiste = suscriptores.some(
      (s) => s.email.toLowerCase() === emailNormalizado,
    );

    if (yaExiste) {
      setMensajeEstado({ tipo: 'error', texto: textos.errorDuplicado });
      return;
    }

    const nuevoSuscriptor = {
      id: Date.now(),
      nombre: formulario.nombre.trim(),
      email: emailNormalizado,
      perfil: textos.perfiles[formulario.indicePerfil] || textos.perfiles[0],
      intereses: formulario.intereses.map((idx) => textos.interesesOpciones[idx]),
      fecha: new Date().toLocaleDateString(idioma === 'ca' ? 'ca-ES' : 'es-ES'),
    };

    setSuscriptores((prev) => [nuevoSuscriptor, ...prev]);
    setMensajeEstado({ tipo: 'exito', texto: textos.exitoTexto });
    setErrores({});
    setFormulario({
      nombre: '',
      email: '',
      indicePerfil: 0,
      intereses: [0],
      aceptaEnvio: false,
    });
  };

  const darDeBaja = (id) => {
    setSuscriptores((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h1>{textos.titulo}</h1>
      <p className="texto-suave">{textos.subtitulo}</p>

      <h2>{textos.formTitulo}</h2>

      {mensajeEstado && (
        <div
          className={`alerta ${
            mensajeEstado.tipo === 'exito' ? 'alerta--exito' : 'alerta--error'
          }`}
          role="status"
        >
          {mensajeEstado.tipo === 'exito' && <strong>{textos.exitoTitulo} </strong>}
          <span>{mensajeEstado.texto}</span>
        </div>
      )}

      <form onSubmit={manejarSuscripcion} noValidate className="caja">
        <div className="grupo-campo">
          <label htmlFor="newsletter-nombre">{textos.campoNombre} *</label>
          <input
            id="newsletter-nombre"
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
          <label htmlFor="newsletter-email">{textos.campoEmail} *</label>
          <input
            id="newsletter-email"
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
          <label htmlFor="newsletter-perfil">{textos.campoPerfil}</label>
          <select
            id="newsletter-perfil"
            name="indicePerfil"
            className="control-formulario"
            value={formulario.indicePerfil}
            onChange={manejarCambio}
          >
            {textos.perfiles.map((perfil, indice) => (
              <option key={perfil} value={indice}>
                {perfil}
              </option>
            ))}
          </select>
        </div>

        <div className="grupo-campo">
          <label>{textos.campoIntereses} *</label>
          {textos.interesesOpciones.map((tema, indice) => {
            const seleccionado = formulario.intereses.includes(indice);
            return (
              <label key={tema} className="casilla-linea" style={{ marginBottom: '4px' }}>
                <input
                  type="checkbox"
                  checked={seleccionado}
                  onChange={() => alternarInteres(indice)}
                />
                <span>{tema}</span>
              </label>
            );
          })}
          {errores.intereses && <span className="texto-error">{errores.intereses}</span>}
        </div>

        <div className="grupo-campo">
          <label className="casilla-linea">
            <input
              type="checkbox"
              name="aceptaEnvio"
              checked={formulario.aceptaEnvio}
              onChange={manejarCambio}
            />
            <span>{textos.campoAcepto}</span>
          </label>
          {errores.aceptaEnvio && <span className="texto-error">{errores.aceptaEnvio}</span>}
        </div>

        <button type="submit" className="btn btn-primario">
          {textos.btnSuscribir}
        </button>
      </form>

      <hr className="separador" />

      <section>
        <h2>{textos.archivoTitulo}</h2>
        {edicionesNewsletter.map((edicion) => (
          <article key={edicion.id} className="caja">
            <div className="texto-suave" style={{ fontSize: '12px', marginBottom: '4px' }}>
              {edicion.numero} · {edicion.categoria} · {edicion.fecha[idioma]}
            </div>
            <h3>{edicion.titulo[idioma]}</h3>
            <p style={{ margin: '0 0 6px' }}>{edicion.resumen[idioma]}</p>
            <ul style={{ margin: 0, paddingLeft: '18px' }}>
              {edicion.puntosClave[idioma].map((punto) => (
                <li key={punto}>{punto}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <hr className="separador" />

      <section>
        <h2>
          {textos.suscriptoresTitulo} ({suscriptores.length})
        </h2>
        {suscriptores.length === 0 ? (
          <p className="texto-suave">{textos.suscriptoresVacio}</p>
        ) : (
          suscriptores.map((sub) => (
            <article key={sub.id} className="item-guardado">
              <div>
                <strong>{sub.nombre}</strong> ({sub.email}) — {sub.perfil}
              </div>
              <div className="texto-suave" style={{ fontSize: '13px', margin: '4px 0 6px' }}>
                {sub.intereses.join(', ')} · {sub.fecha}
              </div>
              <button
                type="button"
                className="btn btn-pequeno"
                onClick={() => darDeBaja(sub.id)}
              >
                {textos.btnDarseBaja}
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
