/**
 * Datos principales del portafoli (perfil, stack, proyectos plantilla y newsletter).
 * Puedes editar aquí tu nombre, proyectos reales o enlaces cuando quieras.
 */

export const perfilProfesional = {
  nombre: 'Julen Rogel',
  iniciales: 'JR',
  empresa: 'DigitalEvolution S.A.',
  rol: {
    es: 'Desarrollador Web Full-Stack',
    ca: 'Desenvolupador Web Full-Stack',
  },
  subtitulo: {
    es: 'Cofundador en DigitalEvolution S.A. · Especialista en aplicaciones web modernas con React, PHP, Java y SQL.',
    ca: 'Cofundador a DigitalEvolution S.A. · Especialista en aplicacions web modernes amb React, PHP, Java i SQL.',
  },
  ubicacion: {
    es: 'Palma / Illes Balears (Remoto)',
    ca: 'Palma / Illes Balears (Remot)',
  },
  disponibilidad: {
    es: 'Disponible para nuevos proyectos',
    ca: 'Disponible per a nous projectes',
  },
  correo: 'julen@digitalevolution-sa.dev',
  telefono: '+34 600 123 456',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  estadisticas: [
    { valor: '4', etiqueta: { es: 'Socios fundadores CFGS', ca: 'Socis fundadors CFGS' } },
    { valor: '6+', etiqueta: { es: 'Proyectos entregados', ca: 'Projectes lliurats' } },
    { valor: '100%', etiqueta: { es: 'Código limpio y responsive', ca: 'Codi net i responsive' } },
  ],
};

export const tecnologiasPrincipales = [
  { nombre: 'HTML5', categoria: { es: 'Frontend', ca: 'Frontend' }, nivel: 95 },
  { nombre: 'CSS3', categoria: { es: 'Frontend', ca: 'Frontend' }, nivel: 90 },
  { nombre: 'JavaScript', categoria: { es: 'Frontend', ca: 'Frontend' }, nivel: 90 },
  { nombre: 'React', categoria: { es: 'Frontend', ca: 'Frontend' }, nivel: 85 },
  { nombre: 'PHP', categoria: { es: 'Backend', ca: 'Backend' }, nivel: 82 },
  { nombre: 'Java', categoria: { es: 'Backend', ca: 'Backend' }, nivel: 80 },
  { nombre: 'SQL', categoria: { es: 'Base de datos', ca: 'Base de dades' }, nivel: 85 },
  { nombre: 'Git & GitHub', categoria: { es: 'Herramientas', ca: 'Eines' }, nivel: 90 },
];

export const equipoEmpresa = [
  {
    nombre: 'Julen Rogel',
    puesto: { es: 'Full-Stack & React', ca: 'Full-Stack i React' },
  },
  {
    nombre: 'Marc Soler',
    puesto: { es: 'Backend PHP & APIs', ca: 'Backend PHP i APIs' },
  },
  {
    nombre: 'Laura Pons',
    puesto: { es: 'UI/UX & CSS Avanzado', ca: 'UI/UX i CSS Avançat' },
  },
  {
    nombre: 'Àlex Ribas',
    puesto: { es: 'Java & Bases de Datos SQL', ca: 'Java i Bases de Dades SQL' },
  },
];

/**
 * Proyectos de plantilla: sustituye título, descripción, tecnologías y enlaces
 * cuando tengas definidos tus proyectos definitivos.
 */
export const proyectosPlantilla = [
  {
    id: 'proyecto-1',
    categoria: 'Full-Stack',
    colorTarjeta: 'azul',
    etiquetaVisual: 'ERP · Cloud',
    anio: '2026',
    titulo: {
      es: 'Gestor de Reservas CloudBooking',
      ca: 'Gestor de Reserves CloudBooking',
    },
    descripcion: {
      es: 'Plataforma web para pymes que permite gestionar citas, clientes y facturación mensual con panel interactivo.',
      ca: 'Plataforma web per a pimes que permet gestionar cites, clients i facturació mensual amb panell interactiu.',
    },
    tecnologias: ['React', 'PHP', 'SQL', 'CSS3'],
    autor: 'Julen Rogel · DigitalEvolution S.A.',
    repositorio: 'https://github.com/',
    demo: '#proyectos',
  },
  {
    id: 'proyecto-2',
    categoria: 'Frontend',
    colorTarjeta: 'indigo',
    etiquetaVisual: 'SPA · React',
    anio: '2026',
    titulo: {
      es: 'Panel Analítico EcoMetrics',
      ca: 'Panell Analític EcoMetrics',
    },
    descripcion: {
      es: 'Aplicación SPA para visualizar métricas de consumo energético en tiempo real con filtros dinámicos y exportación.',
      ca: 'Aplicació SPA per visualitzar mètriques de consum energètic en temps real amb filtres dinàmics i exportació.',
    },
    tecnologias: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    autor: 'Julen Rogel & Laura Pons',
    repositorio: 'https://github.com/',
    demo: '#proyectos',
  },
  {
    id: 'proyecto-3',
    categoria: 'Backend',
    colorTarjeta: 'esmeralda',
    etiquetaVisual: 'API · Java',
    anio: '2025',
    titulo: {
      es: 'API de Inventario LogiTrack',
      ca: 'API d’Inventari LogiTrack',
    },
    descripcion: {
      es: 'Servicio backend robusto para control de stock en almacenes con autenticación, roles de usuario y consultas SQL optimizadas.',
      ca: 'Servei backend robust per al control d’estoc en magatzems amb autenticació, rols d’usuari i consultes SQL optimitzades.',
    },
    tecnologias: ['Java', 'SQL', 'Git', 'REST API'],
    autor: 'Julen Rogel & Àlex Ribas',
    repositorio: 'https://github.com/',
    demo: '#proyectos',
  },
  {
    id: 'proyecto-4',
    categoria: 'Full-Stack',
    colorTarjeta: 'violeta',
    etiquetaVisual: 'E-Learning',
    anio: '2025',
    titulo: {
      es: 'Campus Virtual DAW Academy',
      ca: 'Campus Virtual DAW Academy',
    },
    descripcion: {
      es: 'Portal formativo con seguimiento de módulos, entregas de prácticas y mensajería interna entre docentes y alumnado.',
      ca: 'Portal formatiu amb seguiment de mòduls, lliuraments de pràctiques i missatgeria interna entre docents i alumnat.',
    },
    tecnologias: ['PHP', 'JavaScript', 'SQL', 'HTML5'],
    autor: 'Equipo DigitalEvolution S.A.',
    repositorio: 'https://github.com/',
    demo: '#proyectos',
  },
];

/**
 * Ediciones mensuales ficticias sobre novedades tecnológicas para la página de Newsletter.
 */
export const edicionesNewsletter = [
  {
    id: 'edicion-03',
    numero: '#03',
    fecha: { es: 'Diciembre 2026', ca: 'Desembre 2026' },
    categoria: 'Frontend & React',
    titulo: {
      es: 'React 19, Vite y el auge de las interfaces ultrarrápidas',
      ca: 'React 19, Vite i l’auge de les interfícies ultraràpides',
    },
    resumen: {
      es: 'Analizamos cómo las mejoras del compilador, la carga instantánea con Vite y los componentes modulares reducen tiempos de desarrollo en equipos pequeños.',
      ca: 'Analitzem com les millores del compilador, la càrrega instantània amb Vite i els components modulars redueixen temps de desenvolupament en equips petits.',
    },
    puntosClave: {
      es: ['Empaquetado rápido con Vite', 'Estado limpio con Hooks', 'Buenas prácticas de accesibilidad'],
      ca: ['Empaquetament ràpid amb Vite', 'Estat net amb Hooks', 'Bones pràctiques d’accessibilitat'],
    },
  },
  {
    id: 'edicion-02',
    numero: '#02',
    fecha: { es: 'Noviembre 2026', ca: 'Novembre 2026' },
    categoria: 'IA & Productividad',
    titulo: {
      es: 'Asistentes de código y pruebas automáticas en el flujo diario',
      ca: 'Assistents de codi i proves automàtiques en el flux diari',
    },
    resumen: {
      es: 'Cómo integrar revisión automática, linters y flujos de integración continua con GitHub y Netlify sin perder el control sobre la arquitectura.',
      ca: 'Com integrar revisió automàtica, linters i fluxos d’integració contínua amb GitHub i Netlify sense perdre el control sobre l’arquitectura.',
    },
    puntosClave: {
      es: ['CI/CD directo desde GitHub', 'Validación previa al despliegue', 'Revisión de Pull Requests'],
      ca: ['CI/CD directe des de GitHub', 'Validació prèvia al desplegament', 'Revisió de Pull Requests'],
    },
  },
  {
    id: 'edicion-01',
    numero: '#01',
    fecha: { es: 'Octubre 2026', ca: 'Octubre 2026' },
    categoria: 'Backend & SQL',
    titulo: {
      es: 'Optimización de APIs en PHP/Java y consultas SQL seguras',
      ca: 'Optimització d’APIs en PHP/Java i consultes SQL segures',
    },
    resumen: {
      es: 'Repasamos técnicas esenciales contra inyección SQL, diseño de endpoints claros y cómo conectar clientes React con servidores tradicionales.',
      ca: 'Repassem tècniques essencials contra injecció SQL, disseny d’endpoints clars i com connectar clients React amb servidors tradicionals.',
    },
    puntosClave: {
      es: ['Consultas preparadas en SQL', 'Respuestas JSON consistentes', 'Separación Frontend / Backend'],
      ca: ['Consultes preparades en SQL', 'Respostes JSON consistents', 'Separació Frontend / Backend'],
    },
  },
];
