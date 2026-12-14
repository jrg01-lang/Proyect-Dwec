# Portafoli Professional — DigitalEvolution S.A.

Proyecto de aprendizaje para la asignatura **Desenvolupament Web en Entorn Client (DWEC - Unit 2: React)** de **2º DAW**.

## Características principales

- **SPA en React + Vite** utilizando JavaScript (`.jsx`) y CSS estándar.
- **Navegación SPA** entre 4 páginas mediante `useState` y `useEffect` (sincronizada con hash en la URL):
  1. **Inicio (Landing Page):** Presentación profesional, contexto de *DigitalEvolution S.A.*, equipo fundador y stack tecnológico.
  2. **Proyectos:** Plantilla de proyectos filtrable por categoría (`Frontend`, `Full-Stack`, `Backend`) y modal de vista previa.
  3. **Contacto:** Formulario validado en cliente con guardado simulado e historial persistente en `localStorage`.
  4. **Newsletter:** Suscripción mensual sobre novedades tecnológicas con validación, control de duplicados en `localStorage` y archivo de ediciones.
- **Bilingüe (Castellano / Catalán):** Selector de idioma en la barra superior persistido en `localStorage`.
- **Iconos:** `react-icons` declarado en `package.json`.

## Instalación y ejecución en local

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Personalización de proyectos y perfil

Todos los datos del perfil profesional, tecnologías, proyectos plantilla y ediciones del newsletter están centralizados en:

- `src/datos/datosPortafoli.js`
- `src/datos/textos.js`
