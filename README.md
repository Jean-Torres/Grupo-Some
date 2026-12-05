# Grupo SOME – Sitio web (página de Inicio)

React + Vite. Estilos en CSS por componente, iconos Lucide.

## Requisitos

- Node.js 18 o superior (recomendado 20+)
- npm

## Instalación y ejecución

```bash
npm install
npm run dev        # servidor local (http://localhost:5173)
npm run build      # compilación de producción en /dist
npm run preview    # probar la compilación localmente
```

## Estructura

```
public/            favicon e imágenes SVG (hero, proyectos, visión)
src/
  components/
    icons.js       único punto de entrada de iconos (lucide-react)
    layout/        Navbar, Footer
    ui/            Logo, Button, Reveal, SectionHeading
  sections/home/   Hero, About, ConnectionDiagram, Pillars, Projects, Vision
  pages/           Home, ComingSoon
  router/          Router mínimo (History API)
  hooks/           useInView
  data/site.js     navegación, pilares, proyectos, contacto y redes
  styles/          tokens.css (colores, tipografía), base.css
  App.jsx, main.jsx
```

## Cómo completar el contenido

- **Contacto y redes:** editar `src/data/site.js` (`contact` y `socials`). Mientras el valor esté vacío, el footer muestra "Por completar".
- **Logotipo oficial:** pasar su ruta en la propiedad `src` del componente `Logo` (`src/components/ui/Logo.jsx`).
- **Imágenes:** reemplazar los archivos de `public/images/` (o cambiar las rutas en `src/data/site.js` y las secciones).
- **Páginas nuevas:** crear la página en `src/pages/` y registrarla en el objeto `pages` de `src/App.jsx`.
- **Colores y tipografía:** `src/styles/tokens.css`.

## Despliegue

Es una SPA con rutas por History API: el hosting debe redirigir todas las rutas a `index.html`.
