const es = {
  meta: {
    title: 'Eduardo Castro · Ingeniería en Sistemas Computacionales',
    description:
      'Portafolio de Eduardo Castro, desarrollador full-stack con interés en backend, desarrollo de producto y análisis de datos.',
  },
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    languageLabel: 'Idioma',
    toDark: 'Cambiar a modo oscuro',
    toLight: 'Cambiar a modo claro',
  },
  hero: {
    kicker: 'Hola, soy Taoreta',
    name: 'Eduardo Castro',
    role: 'Desarrollador full-stack · Ingeniería en Sistemas Computacionales, IPN ESCOM',
    summary:
      'Desarrollador full-stack con interés en backend, desarrollo de producto y análisis de datos. Disfruto resolver problemas y construir software eficiente y mantenible.',
    interests: ['Backend', 'Producto', 'Análisis de datos'],
    avatarAlt: 'Ilustración de perfil de un caballero',
    cta: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
  experience: {
    kicker: 'Trayectoria',
    title: 'Experiencia profesional',
    present: 'Actualidad',
    items: [
      {
        company: 'MAYia Inteligencia Artificial',
        role: 'Full-Stack & Applied AI Engineer',
        period: 'Noviembre 2026 – Actualidad',
        tags: ['Ollama', 'Qwen', 'IA local', 'Arquitectura', 'Documentación'],
        bullets: [
          'Participo en el desarrollo técnico, la arquitectura y la transición de demos y prototipos con IA a plataformas de software mantenibles y listas para producción.',
          'Desarrollé una demo de asistente de IA con modelos locales (Ollama, Qwen) que responde consultas con salida JSON validada, ejecutándose en una GPU de 8 GB.',
          'Documento proyectos con requerimientos y especificaciones orientadas a spec-driven development (SDD).',
        ],
      },
      {
        company: 'Algorithmics Satélite / Goku Lab',
        role: 'Instructor de Programación y Diseño de Videojuegos',
        period: 'Abril 2025 – Diciembre 2026',
        tags: ['Python', 'Scratch', 'Unity', 'Claude Code'],
        bullets: [
          'Impartí fundamentos de programación con Python, programación visual con Scratch y diseño de videojuegos con Unity a más de 20 alumnos, desde los 12 años hasta adultos mayores de 40, adaptando la metodología y el ritmo a cada grupo.',
          'Gradué a más de 15 alumnos de trayectorias completas de curso.',
          'Diseñé material didáctico (presentaciones, cuadernillos de ejercicios y guías de profesor) con apoyo de Claude Code: definía el objetivo, el alcance y el enfoque de cada pieza, y revisaba y corregía el resultado antes de usarlo en clase.',
          'Impartí además clases de física y fundamentos de diseño digital, y diseñé e impartí un curso de verano de programación para niños de menor edad.',
          'Administré horarios, planeación de clases y entrega de contenido para varios grupos simultáneos.',
        ],
      },
      {
        company: 'Dirección de Egresados y Servicio Social (DESS), IPN',
        role: 'Apoyo Administrativo y de Sistemas — Servicio Social',
        period: 'Noviembre 2025 – Julio 2026',
        tags: ['Plataforma institucional', 'Documentación', 'Capacitación'],
        bullets: [
          'Administré la plataforma institucional de Servicio Social del IPN, actualizando estatus y datos de prestadores y prestatarias.',
          'Gestioné recepción, revisión, entrega, organización y resguardo de documentación institucional.',
          'Fui punto de contacto directo con alumnos y personal administrativo, resolviendo dudas sobre su situación de servicio social por vía presencial y por correo electrónico.',
          'Capacité a 4 compañeros de nuevo ingreso en el uso del sistema institucional, los procedimientos de recepción y entrega de archivos, y la organización documental.',
        ],
      },
    ],
  },
  education: {
    kicker: 'Formación',
    title: 'Educación',
    items: [
      {
        school: 'Instituto Politécnico Nacional — ESCOM',
        degree: 'Ingeniería en Sistemas Computacionales',
        status: 'En proceso de titulación',
      },
      {
        school: 'IPN — CECyT #9 “Juan de Dios Bátiz”',
        degree: 'Técnico en Programación',
        status: 'Concluido',
      },
    ],
  },
  projects: {
    kicker: 'Trabajo',
    title: 'Proyectos',
    viewRepo: 'Ver repositorio',
    items: [
      {
        id: 'misty',
        title: 'Misty Design System',
        description:
          'Sistema de diseño agnóstico a la tecnología que combina cristal ligero y esmerilado (inspirado en Windows 7 Aero), una elevación sutil (inspirada en Material Design) y color en capas translúcidas al estilo de Arco: paletas OKLCH de 10 pasos con rellenos, bordes y tintes con alfa. Tokens W3C DTCG compilados con Style Dictionary, ocho Web Components con Lit (entre ellos campo, lista desplegable y diálogo) y un fondo con seis escenas, todo en claro y oscuro, con pruebas automáticas y verificación de contraste WCAG AA. Publicado en npm como @misty-ds.',
        highlights: ['Design tokens', 'Web Components (Lit)', 'WCAG AA', 'npm'],
        tech: ['JavaScript', 'HTML', 'CSS', 'Vite'],
        url: 'https://github.com/taoreta-ed/misty',
      },
      {
        id: 'portfolio',
        title: 'Portafolio personal',
        description:
          'Este sitio. Un portafolio bilingüe de una sola página hecho con React y Tailwind CSS sobre Misty: usa sus tokens, tipografías y componentes directamente desde npm. Se despliega en GitHub Pages con GitHub Actions.',
        highlights: ['Bilingüe ES/EN', 'Hecho con Misty', 'Despliegue con CI'],
        tech: ['React', 'Tailwind', 'Vite', 'JavaScript'],
        url: 'https://github.com/taoreta-ed/taoreta-ed',
      },
    ],
  },
  skills: {
    kicker: 'Herramientas',
    title: 'Habilidades',
    groups: {
      languages: 'Lenguajes',
      backend: 'Backend y datos',
      tools: 'Herramientas',
      ai: 'IA',
      cloud: 'Nube y metodologías',
    },
    items: {
      dataModeling: 'Modelado y normalización de datos',
      orms: 'ORMs',
      gcp: 'Google Cloud (certificado)',
      azure: 'Azure (básico)',
      agile: 'Metodologías ágiles / SCRUM',
      localModels: 'Modelos locales con Ollama',
      validatedJson: 'Salidas JSON validadas',
    },
  },
  certification: {
    kicker: 'Certificaciones',
    items: [
      {
        name: 'Google Cloud Computing Foundations',
        details: ['Fundamentos de Cloud Computing', 'Infraestructura', 'Redes y seguridad', 'Datos, ML e IA'],
      },
      {
        name: 'Claude Code in Action',
        details: ['Anthropic', 'Diciembre 2026'],
      },
    ],
  },
  languages: {
    title: 'Idiomas',
    items: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2' },
    ],
  },
  footer: {
    builtWith: 'Hecho con React, Tailwind y el sistema de diseño Misty.',
    source: 'Código fuente',
  },
};

export default es;
