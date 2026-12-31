const en = {
  meta: {
    title: 'Eduardo Castro · Computer Systems Engineering',
    description:
      'Portfolio of Eduardo Castro, full-stack developer interested in backend, product development and data analysis.',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    languageLabel: 'Language',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  hero: {
    kicker: 'Hi, I’m Taoreta',
    name: 'Eduardo Castro',
    role: 'Full-stack developer · Computer Systems Engineering, IPN ESCOM',
    summary:
      'Full-stack developer interested in backend, product development and data analysis. I enjoy solving problems and building efficient, maintainable software.',
    interests: ['Backend', 'Product', 'Data analysis'],
    avatarAlt: 'Profile illustration of a knight',
    cta: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
  experience: {
    kicker: 'Career',
    title: 'Professional experience',
    present: 'Present',
    items: [
      {
        company: 'MAYia Inteligencia Artificial',
        role: 'Full-Stack & Applied AI Engineer',
        period: 'November 2026 – Present',
        tags: ['Ollama', 'Qwen', 'Local AI', 'Architecture', 'Documentation'],
        bullets: [
          'Contribute to the technical development, architecture, and transition of AI-powered demos and prototypes into maintainable, production-ready software platforms.',
          'Built a demo AI assistant with local models (Ollama, Qwen) that answers queries with validated JSON output, running on an 8 GB GPU.',
          'Document projects with requirements and specifications geared toward spec-driven development (SDD).',
        ],
      },
      {
        company: 'Algorithmics Satélite / Goku Lab',
        role: 'Programming & Game Design Instructor',
        period: 'April 2025 – December 2026',
        tags: ['Python', 'Scratch', 'Unity', 'Claude Code'],
        bullets: [
          'Taught programming fundamentals in Python, visual programming with Scratch, and game design with Unity to over 20 students ranging from 12-year-olds to adults over 40, adapting methodology and pace to each group.',
          'Graduated more than 15 students through complete course tracks.',
          'Designed teaching materials (slide decks, exercise workbooks and instructor guides) with Claude Code: defined the objective, scope and approach for each piece, then reviewed and corrected the output before using it in class.',
          'Also taught physics and digital design fundamentals, and designed and delivered a summer programming course for younger children.',
          'Managed scheduling, lesson planning and content delivery across multiple concurrent groups.',
        ],
      },
      {
        company: 'Dirección de Egresados y Servicio Social (DESS), IPN',
        role: 'Administrative & Systems Support — Social Service',
        period: 'November 2025 – July 2026',
        tags: ['Institutional platform', 'Documentation', 'Training'],
        bullets: [
          'Administered IPN’s institutional Social Service platform, updating status and records for student participants and host organizations.',
          'Handled intake, review, delivery, organization and secure storage of institutional documentation.',
          'Served as direct point of contact for students and school administrators, resolving procedural inquiries about social service status in person and by email.',
          'Trained 4 incoming team members on the institutional platform, document intake and delivery procedures, and file organization.',
        ],
      },
    ],
  },
  education: {
    kicker: 'Education',
    title: 'Education',
    items: [
      {
        school: 'Instituto Politécnico Nacional — ESCOM',
        degree: 'B.Sc. in Computer Systems Engineering',
        status: 'Degree completion in progress',
      },
      {
        school: 'IPN — CECyT #9 “Juan de Dios Bátiz”',
        degree: 'Programming Technician',
        status: 'Graduated',
      },
    ],
  },
  projects: {
    kicker: 'Work',
    title: 'Projects',
    viewRepo: 'View repository',
    items: [
      {
        id: 'misty',
        title: 'Misty Design System',
        description:
          'Technology-agnostic design system that blends light frosted glass (inspired by Windows 7 Aero), subtle elevation (inspired by Material Design) and Arco-style layered translucent color: 10-step OKLCH palettes with alpha fills, borders and tints. W3C DTCG tokens compiled with Style Dictionary, eight Web Components built with Lit (including input, select and dialog) and a backdrop with six scenes, all in light and dark, with automated tests and a WCAG AA contrast check. Published on npm as @misty-ds.',
        highlights: ['Design tokens', 'Web Components (Lit)', 'WCAG AA', 'npm'],
        tech: ['JavaScript', 'HTML', 'CSS', 'Vite'],
        url: 'https://github.com/taoreta-ed/misty',
      },
      {
        id: 'portfolio',
        title: 'Personal portfolio',
        description:
          'This site. A bilingual single-page portfolio built with React and Tailwind CSS on top of Misty, using its tokens, typefaces and components straight from npm. Deployed to GitHub Pages with GitHub Actions.',
        highlights: ['Bilingual ES/EN', 'Built on Misty', 'CI deploy'],
        tech: ['React', 'Tailwind', 'Vite', 'JavaScript'],
        url: 'https://github.com/taoreta-ed/taoreta-ed',
      },
    ],
  },
  skills: {
    kicker: 'Toolbox',
    title: 'Skills',
    groups: {
      languages: 'Languages',
      backend: 'Backend & data',
      tools: 'Tools',
      ai: 'AI',
      cloud: 'Cloud & methodologies',
    },
    items: {
      dataModeling: 'Data modeling & normalization',
      orms: 'ORMs',
      gcp: 'Google Cloud (certified)',
      azure: 'Azure (basic)',
      agile: 'Agile / SCRUM',
      localModels: 'Local models with Ollama',
      validatedJson: 'Validated JSON output',
    },
  },
  certification: {
    kicker: 'Certifications',
    items: [
      {
        name: 'Google Cloud Computing Foundations',
        details: ['Cloud Computing Fundamentals', 'Infrastructure', 'Networking & Security', 'Data, ML & AI'],
      },
      {
        name: 'Claude Code in Action',
        details: ['Anthropic', 'December 2026'],
      },
    ],
  },
  languages: {
    title: 'Spoken languages',
    items: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2' },
    ],
  },
  footer: {
    builtWith: 'Built with React, Tailwind and the Misty design system.',
    source: 'Source code',
  },
};

export default en;
