import { perfilProfesional } from '../datos/datosPortafoli';

const ANIO_ACTUAL = new Date().getFullYear();

/**
 * Pie de página sencillo.
 */
export function PiePagina({ onCambiarPagina, textosNav, textosFooter }) {
  return (
    <footer className="pie-pagina">
      <div>
        <strong>{perfilProfesional.empresa}</strong> — {textosFooter.descripcion}
      </div>

      <div className="pie-pagina__enlaces" aria-label={textosFooter.navegacion}>
        <button
          type="button"
          className="enlace-boton"
          onClick={() => onCambiarPagina('inicio')}
        >
          {textosNav.inicio}
        </button>
        <button
          type="button"
          className="enlace-boton"
          onClick={() => onCambiarPagina('proyectos')}
        >
          {textosNav.proyectos}
        </button>
        <button
          type="button"
          className="enlace-boton"
          onClick={() => onCambiarPagina('contacto')}
        >
          {textosNav.contacto}
        </button>
        <button
          type="button"
          className="enlace-boton"
          onClick={() => onCambiarPagina('newsletter')}
        >
          {textosNav.newsletter}
        </button>
      </div>

      <div>
        © {ANIO_ACTUAL} {perfilProfesional.nombre} · {textosFooter.derechos} ({textosFooter.tecnologias})
      </div>
    </footer>
  );
}
