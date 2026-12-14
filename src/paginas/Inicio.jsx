import {
  equipoEmpresa,
  perfilProfesional,
  tecnologiasPrincipales,
} from '../datos/datosPortafoli';

/**
 * Página principal sencilla con presentación, equipo y tecnologías.
 */
export function Inicio({ idioma, textos, onCambiarPagina }) {
  return (
    <div>
      <section>
        <p className="texto-suave" style={{ margin: '0 0 4px' }}>
          {textos.insignia}
        </p>
        <h1>
          {textos.saludo} {perfilProfesional.nombre}
        </h1>
        <p>
          <strong>{perfilProfesional.rol[idioma]}</strong> — {perfilProfesional.empresa}
        </p>
        <p>{textos.descripcionHero}</p>

        <div className="caja">
          <div>
            <strong>{perfilProfesional.disponibilidad[idioma]}</strong> ·{' '}
            {perfilProfesional.ubicacion[idioma]}
          </div>
        </div>

        <div className="acciones-fila">
          <button
            type="button"
            className="btn btn-primario"
            onClick={() => onCambiarPagina('proyectos')}
          >
            {textos.btnProyectos}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onCambiarPagina('contacto')}
          >
            {textos.btnContacto}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onCambiarPagina('newsletter')}
          >
            {textos.btnNewsletter}
          </button>
        </div>
      </section>

      <hr className="separador" />

      <section>
        <h2>{textos.tituloSobreMi}</h2>
        <p>{textos.textoSobreMi}</p>
      </section>

      <hr className="separador" />

      <section>
        <h2>{textos.tituloEquipo}</h2>
        <p className="texto-suave">{textos.subtituloEquipo}</p>
        <ul>
          {equipoEmpresa.map((miembro) => (
            <li key={miembro.nombre}>
              <strong>{miembro.nombre}</strong> — {miembro.puesto[idioma]}
            </li>
          ))}
        </ul>
      </section>

      <hr className="separador" />

      <section>
        <h2>{textos.tituloStack}</h2>
        <p className="texto-suave">{textos.subtituloStack}</p>
        <ul>
          {tecnologiasPrincipales.map((tech) => (
            <li key={tech.nombre}>
              <strong>{tech.nombre}</strong> ({tech.categoria[idioma]}) — {tech.nivel}%
            </li>
          ))}
        </ul>
      </section>

      <hr className="separador" />

      <section>
        <h2>{textos.tituloServicios}</h2>
        {textos.servicios.map((servicio) => (
          <div key={servicio.titulo} className="caja">
            <h3>{servicio.titulo}</h3>
            <p style={{ margin: 0 }}>{servicio.texto}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
