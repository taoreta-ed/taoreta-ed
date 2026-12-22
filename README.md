# Hola, soy Taoreta

Soy Eduardo Castro, estudiante de Ingeniería en Sistemas Computacionales en el IPN ESCOM, me interesa el desarrollo backend, el desarrollo de producto y el análisis de datos.

Actualmente trabajo como Full-Stack & Applied AI Engineer en MAYia Inteligencia Artificial, donde llevo demos y prototipos con IA a plataformas mantenibles y listas para producción.

## Proyectos

- [Misty Design System](https://github.com/taoreta-ed/misty): sistema de diseño con tokens W3C DTCG, Web Components con Lit y verificación automática de contraste WCAG AA, publicado en npm como `@misty-ds`.
- [Portafolio personal](https://taoreta-ed.github.io/taoreta-ed): el sitio de este repositorio.

## Herramientas

- **Lenguajes:** JavaScript, Python, Java, C, Dart, Kotlin, HTML, CSS
- **Backend y datos:** Node.js, Express.js, MySQL, Firebase, Matplotlib
- **Herramientas:** Git, GitHub, GitLab, Postman, Linux (Ubuntu), Claude Code, Flutter, Unity
- **IA:** modelos locales con Ollama, salidas JSON validadas
- **Nube:** Google Cloud (certificado en Cloud Computing Foundations), Azure (básico)

## Contacto

- [LinkedIn](https://www.linkedin.com/in/taoreta-ed/)
- [GitHub](https://github.com/taoreta-ed)

## Sobre este repositorio

Portafolio bilingüe (español e inglés) de una sola página, con modo claro y oscuro, hecho con React, Tailwind CSS y Vite sobre el sistema de diseño Misty, del que usa los tokens, las tipografías y los componentes directamente desde npm (`@misty-ds/tokens` y `@misty-ds/web`).

### Desarrollo local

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

### Estructura

- `src/components/`: secciones del sitio (header, experiencia, proyectos, habilidades, pie de página)
- `src/i18n/`: textos en `es.js` y `en.js`, y el contexto que cambia de idioma
- `src/theme/`: modo claro y oscuro (sigue al sistema hasta que se elige uno con el botón del navbar) y el fondo Milky Way
- `src/data/skills.js`: grupos de habilidades y sus íconos
- `public/`: favicon e imágenes

### Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila el sitio y publica `dist/` en la rama `gh-pages`, de donde lo sirve GitHub Pages en [taoreta-ed.github.io/taoreta-ed](https://taoreta-ed.github.io/taoreta-ed).
