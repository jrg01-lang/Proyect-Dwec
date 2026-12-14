import { perfilProfesional } from '../datos/datosPortafoli';

/**
 * Barra de navegación simple con selector de idioma (ES / CA).
 */
export function BarraNavegacion({
  paginaActiva,
  onCambiarPagina,
  idioma,
  onCambiarIdioma,
  textos,
}) {
  const elementosNav = [
    { id: 'inicio', etiqueta: textos.inicio },
    { id: 'proyectos', etiqueta: textos.proyectos },
    { id: 'contacto', etiqueta: textos.contacto },
    { id: 'newsletter', etiqueta: textos.newsletter },
  ];

  return (
    <header className="barra-navegacion">
      <div className="barra-navegacion__fila">
        <button
          type="button"
          className="marca"
          onClick={() => onCambiarPagina('inicio')}
        >
          <span className="marca__nombre">{perfilProfesional.empresa}</span>
          <span className="marca__sub">{perfilProfesional.nombre}</span>
        </button>

        <button
          type="button"
          className="btn btn-pequeno"
          onClick={onCambiarIdioma}
          title={textos.cambiarIdioma}
        >
          {idioma === 'es' ? 'Idioma: ES (cambiar a CA)' : 'Idioma: CA (canviar a ES)'}
        </button>
      </div>

      <nav aria-label="Navegación principal">
        <ul className="nav-enlaces">
          {elementosNav.map((item) => {
            const esActiva = paginaActiva === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`btn ${esActiva ? 'btn-activo' : ''}`}
                  onClick={() => onCambiarPagina(item.id)}
                  aria-current={esActiva ? 'page' : undefined}
                >
                  {item.etiqueta}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
