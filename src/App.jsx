import { useEffect, useState } from 'react';
import './App.css';
import { BarraNavegacion } from './componentes/BarraNavegacion';
import { PiePagina } from './componentes/PiePagina';
import { perfilProfesional } from './datos/datosPortafoli';
import { textosUI } from './datos/textos';
import { Contacto } from './paginas/Contacto';
import { Inicio } from './paginas/Inicio';
import { Newsletter } from './paginas/Newsletter';
import { Proyectos } from './paginas/Proyectos';
import {
  guardarEnLocalStorage,
  leerDeLocalStorage,
} from './utilidades/almacenamiento';

const PAGINAS_VALIDAS = ['inicio', 'proyectos', 'contacto', 'newsletter'];
const CLAVE_IDIOMA = 'digitalevolution_idioma';

function obtenerPaginaDesdeHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return PAGINAS_VALIDAS.includes(hash) ? hash : 'inicio';
}

/**
 * Componente raíz de la aplicación SPA.
 * Gestiona la navegación entre páginas y el idioma (ES / CA) con useState y useEffect.
 */
export function App() {
  const [paginaActiva, setPaginaActiva] = useState(obtenerPaginaDesdeHash);
  const [idioma, setIdioma] = useState(() => leerDeLocalStorage(CLAVE_IDIOMA, 'es'));

  const textos = textosUI[idioma] || textosUI.es;

  // Sincroniza el hash de la URL cuando cambia la página activa y sube al inicio
  useEffect(() => {
    if (window.location.hash !== `#${paginaActiva}`) {
      window.location.hash = paginaActiva;
    }
    window.scrollTo(0, 0);
  }, [paginaActiva]);

  // Permite usar los botones Atrás/Adelante del navegador
  useEffect(() => {
    const manejarCambioHash = () => {
      setPaginaActiva(obtenerPaginaDesdeHash());
    };
    window.addEventListener('hashchange', manejarCambioHash);
    return () => window.removeEventListener('hashchange', manejarCambioHash);
  }, []);

  // Guarda el idioma en localStorage y actualiza el atributo lang y título del documento
  useEffect(() => {
    guardarEnLocalStorage(CLAVE_IDIOMA, idioma);
    document.documentElement.lang = idioma;
    const nombreSeccion = textos.nav[paginaActiva] || textos.nav.inicio;
    document.title = `${nombreSeccion} | ${perfilProfesional.empresa}`;
  }, [idioma, paginaActiva, textos]);

  const alternarIdioma = () => {
    setIdioma((prev) => (prev === 'es' ? 'ca' : 'es'));
  };

  const renderizarPagina = () => {
    switch (paginaActiva) {
      case 'proyectos':
        return <Proyectos idioma={idioma} textos={textos.proyectos} />;
      case 'contacto':
        return <Contacto idioma={idioma} textos={textos.contacto} />;
      case 'newsletter':
        return <Newsletter idioma={idioma} textos={textos.newsletter} />;
      case 'inicio':
      default:
        return (
          <Inicio
            idioma={idioma}
            textos={textos.inicio}
            onCambiarPagina={setPaginaActiva}
          />
        );
    }
  };

  return (
    <div className="aplicacion">
      <BarraNavegacion
        paginaActiva={paginaActiva}
        onCambiarPagina={setPaginaActiva}
        idioma={idioma}
        onCambiarIdioma={alternarIdioma}
        textos={textos.nav}
      />

      <main className="contenido-principal">{renderizarPagina()}</main>

      <PiePagina
        onCambiarPagina={setPaginaActiva}
        textosNav={textos.nav}
        textosFooter={textos.footer}
      />
    </div>
  );
}

export default App;
