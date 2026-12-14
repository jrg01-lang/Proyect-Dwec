import { useState } from 'react';
import { proyectosPlantilla } from '../datos/datosPortafoli';

/**
 * Página sencilla de proyectos con filtro por categoría y detalle desplegable.
 */
export function Proyectos({ idioma, textos }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [idAbierto, setIdAbierto] = useState(null);

  const categorias = ['Todos', 'Frontend', 'Full-Stack', 'Backend'];

  const proyectosFiltrados =
    categoriaActiva === 'Todos'
      ? proyectosPlantilla
      : proyectosPlantilla.filter((p) => p.categoria === categoriaActiva);

  return (
    <div>
      <h1>{textos.titulo}</h1>
      <p className="texto-suave">{textos.subtitulo}</p>

      <div className="caja">
        <small>{textos.notaPlantilla}</small>
      </div>

      <div className="acciones-fila" role="group" aria-label="Filtrar proyectos" style={{ marginBottom: '14px' }}>
        {categorias.map((categoria) => {
          const etiqueta = categoria === 'Todos' ? textos.filtroTodos : categoria;
          const activo = categoriaActiva === categoria;
          return (
            <button
              key={categoria}
              type="button"
              className={`btn ${activo ? 'btn-activo' : ''}`}
              onClick={() => setCategoriaActiva(categoria)}
            >
              {etiqueta}
            </button>
          );
        })}
      </div>

      {proyectosFiltrados.length === 0 ? (
        <p>{textos.sinResultados}</p>
      ) : (
        proyectosFiltrados.map((proyecto) => {
          const abierto = idAbierto === proyecto.id;
          return (
            <article key={proyecto.id} className="caja">
              <div className="texto-suave" style={{ fontSize: '12px', marginBottom: '4px' }}>
                [{proyecto.categoria}] · {proyecto.etiquetaVisual} · {proyecto.anio}
              </div>
              <h3>{proyecto.titulo[idioma]}</h3>
              <p style={{ margin: '0 0 8px' }}>{proyecto.descripcion[idioma]}</p>
              <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                <strong>Tech:</strong> {proyecto.tecnologias.join(', ')}
              </div>

              <div className="acciones-fila">
                <a
                  href={proyecto.repositorio}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-pequeno"
                >
                  {textos.verCodigo}
                </a>
                <button
                  type="button"
                  className="btn btn-primario btn-pequeno"
                  onClick={() => setIdAbierto(abierto ? null : proyecto.id)}
                >
                  {abierto ? textos.modalCerrar : textos.verDemo}
                </button>
              </div>

              {abierto && (
                <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #ccc', fontSize: '13px' }}>
                  <div>
                    <strong>{textos.modalAutor}</strong> {proyecto.autor}
                  </div>
                  <div>
                    <strong>{textos.modalAnio}</strong> {proyecto.anio}
                  </div>
                  <p className="texto-suave" style={{ margin: '4px 0 0' }}>
                    {textos.modalNotaDemo}
                  </p>
                </div>
              )}
            </article>
          );
        })
      )}
    </div>
  );
}
