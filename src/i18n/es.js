const es = {
  meta: {
    title: 'Eduardo Hernández Castro · Ingeniería en Sistemas Computacionales',
    description:
      'Portafolio de Eduardo Hernández Castro, estudiante de Ingeniería en Sistemas Computacionales en IPN ESCOM, interesado en backend, desarrollo de producto y análisis de datos.',
  },
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    languageLabel: 'Idioma',
  },
  hero: {
    kicker: 'Hola, soy Taoreta',
    name: 'Eduardo Hernández Castro',
    role: 'Estudiante de Ingeniería en Sistemas Computacionales · IPN ESCOM',
    summary:
      'Me interesan el desarrollo backend, el desarrollo de producto y el análisis de datos. Disfruto resolver problemas y construir software eficiente y mantenible. Llevo más de un año enseñando programación a públicos de edades muy distintas mientras combino la carrera y el servicio social: un contexto que me ha exigido adaptarme rápido, aprender de forma autónoma y sostener el ritmo bajo presión.',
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
        company: 'Algorithmics Satélite / Goku Lab',
        role: 'Instructor de Programación y Diseño de Videojuegos',
        period: 'Abril 2025 – Actualidad',
        tags: ['Python', 'Scratch', 'Roblox Studio', 'Unity', 'Claude Code'],
        bullets: [
          'Enseño fundamentos de programación en Python, programación visual con Scratch y diseño de videojuegos con Roblox Studio y Unity a más de 20 estudiantes, desde niños de 12 años hasta adultos de más de 40, adaptando la metodología y el ritmo a cada grupo.',
          'Aproximadamente 10 estudiantes han completado conmigo rutas de curso completas.',
          'Diseño materiales didácticos (presentaciones, cuadernos de ejercicios y guías para instructores) con Claude Code: defino el objetivo, el alcance y el enfoque de cada pieza, y reviso y corrijo el resultado antes de usarlo en clase.',
          'También impartí fundamentos de física y diseño digital, y diseñé e impartí un curso de verano de programación para niños más pequeños.',
          'Gestiono horarios, planeación de clases y entrega de contenidos para varios grupos simultáneos.',
        ],
      },
      {
        company: 'Dirección de Egresados y Servicio Social (DESS), IPN',
        role: 'Apoyo Administrativo y de Sistemas — Servicio Social',
        period: 'Noviembre 2025 – Julio 2026',
        tags: ['Plataforma institucional', 'Documentación', 'Capacitación'],
        bullets: [
          'Administré la plataforma institucional de Servicio Social del IPN, actualizando estatus y registros de estudiantes y organizaciones receptoras.',
          'Me encargué de la recepción, revisión, entrega, organización y resguardo seguro de documentación institucional.',
          'Fui punto de contacto directo para estudiantes y responsables de las escuelas, resolviendo dudas sobre trámites y estatus del servicio social en persona y por correo.',
          'Capacité a 4 nuevos integrantes del equipo en el uso de la plataforma, los procedimientos de recepción y entrega de documentos y la organización de archivos.',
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
        status: 'Materias concluyen en enero de 2027',
      },
      {
        school: 'IPN — CECyT #9 “Juan de Dios Bátiz”',
        degree: 'Técnico en Programación',
        status: 'Egresado',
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
          'Sistema de diseño agnóstico a la tecnología que combina cristal ligero y esmerilado (inspirado en Windows 7 Aero), una elevación sutil (inspirada en Material Design) y color en capas translúcidas al estilo de Arco: paletas OKLCH de 10 pasos con rellenos, bordes y tintes con alfa. Tokens W3C DTCG compilados con Style Dictionary, Web Components con Lit integrados con formularios, verificación automática de contraste WCAG AA y un laboratorio visual con calibración en vivo. Publicado en npm como @misty-ds.',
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
      cloud: 'Cloud y metodologías',
    },
    items: {
      dataModeling: 'Modelado y normalización de datos',
      orms: 'ORMs',
      gcp: 'Google Cloud (certificado)',
      azure: 'Azure (básico)',
      agile: 'Agile / SCRUM',
    },
  },
  certification: {
    kicker: 'Credenciales',
    title: 'Certificación',
    name: 'Google Cloud Computing Foundations',
    modules: [
      'Fundamentos de Cloud Computing',
      'Infraestructura',
      'Redes y seguridad',
      'Datos, ML e IA',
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
