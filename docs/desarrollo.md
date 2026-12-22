# Sobre este repositorio

Portafolio bilingüe (español e inglés) de una sola página, con modo claro y oscuro, hecho con React, Tailwind CSS y Vite sobre el sistema de diseño Misty, del que usa los tokens, las tipografías, el fondo y los componentes directamente desde npm (`@misty-ds/tokens` y `@misty-ds/web`).

El `README.md` de la raíz también es el perfil de GitHub, así que la documentación técnica va aquí.

## Desarrollo local

Requiere Node.js 22.

```bash
npm install
```

```bash
npm run dev
```

Para generar y revisar la versión de producción:

```bash
npm run build
```

```bash
npm run preview
```

## Estructura

- `src/components/`: secciones del sitio (header, experiencia, proyectos, habilidades, pie de página)
- `src/i18n/`: textos en `es.js` y `en.js`, y el contexto que cambia de idioma
- `src/theme/`: modo claro y oscuro con `@misty-ds/tokens/theme` (sigue al sistema hasta que se elige uno con el botón del navbar)
- `src/data/skills.js`: grupos de habilidades y sus íconos
- `public/`: favicon e imágenes
- `vite.config.mjs`: además de compilar, inserta en el `<head>` el script que fija el tema antes del primer pintado

El fondo Milky Way es `<misty-backdrop>`, de `@misty-ds/web/backdrop`.

## Actualizar Misty

`@misty-ds/tokens` y `@misty-ds/web` se actualizan juntos y a la misma versión. Mientras sean `0.x`, una versión *minor* puede cambiar la API o el aspecto: revisa el [CHANGELOG](https://github.com/taoreta-ed/misty/blob/main/packages/web/CHANGELOG.md).

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila el sitio y publica `dist/` en la rama `gh-pages`, de donde lo sirve GitHub Pages en [taoreta-ed.github.io/taoreta-ed](https://taoreta-ed.github.io/taoreta-ed).
