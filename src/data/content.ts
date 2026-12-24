export type Locale = 'es' | 'en';

export type Project = {
  name: string;
  type: 'own' | 'client';
  description: string;
  stack: string;
  href: string;
  /** Slug of the article about this project, if there is one. */
  article?: string;
  /** GitHub stars, rounded down. Shown as "25+". */
  stars?: number;
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  href: string | null;
  bullets: string[];
  stack: string;
  current?: boolean;
};

export type SiteCopy = {
  locale: Locale;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  email: string;
  cv: string;
  footer: string;
  location: string;
  nav: Record<'intro' | 'work' | 'experience' | 'writing' | 'contact', string>;
  labels: Record<
    | 'selected' | 'projectCount' | 'own' | 'client' | 'stack' | 'stars' | 'visit' | 'readArticle'
    | 'downloadCv' | 'email' | 'copyEmail' | 'emailCopied' | 'availability' | 'current' | 'company' | 'allArticles'
    | 'switchToDarkTheme' | 'switchToLightTheme',
    string
  >;
  a11y: Record<'skip' | 'primaryNav' | 'home' | 'menu' | 'language' | 'newTab', string>;
  blog: Record<
    'title' | 'description' | 'heading' | 'articleCount' | 'back' | 'contents' | 'updated' | 'minutes' | 'keepReading' | 'otherLanguage' | 'rss',
    string
  >;
  projects: Project[];
  experience: ExperienceEntry[];
};

/** Keeps each "·" attached to the word before it, so no line starts with a dot. */
export const bindDots = (text: string) => text.replaceAll(' ·', '\u00a0·');

/** Each language is named in its own language, so its readers recognise it. */
export const languageNames: Record<Locale, string> = { es: 'Español', en: 'English' };

export const SITE_NAME = 'Nicolas Del Rosario';

export const social = {
  github: 'https://github.com/nicolasdelrosario',
  linkedin: 'https://www.linkedin.com/in/nicolasdelrosario/',
};

export const paths: Record<Locale, { home: string; blog: string; rss: string }> = {
  es: { home: '/', blog: '/blog/', rss: '/rss.xml' },
  en: { home: '/en/', blog: '/en/blog/', rss: '/en/rss.xml' },
};

export const content: Record<Locale, SiteCopy> = {
  es: {
    locale: 'es',
    title: 'Nicolas Del Rosario — Desarrollador Full Stack IA',
    description: 'Portfolio de Nicolas Del Rosario, desarrollador Full Stack IA en Lima, Perú. Software, automatización y productos digitales confiables.',
    eyebrow: 'Desarrollador de software · Lima, Perú',
    intro: 'Construyo software que hace simples los procesos complejos.',
    email: 'delrosariolozanonicolas@gmail.com',
    cv: '/CV.pdf',
    footer: 'Software con criterio.',
    location: 'Lima, Perú',
    nav: { intro: 'Inicio', work: 'Trabajo', experience: 'Experiencia', writing: 'Blog', contact: 'Contacto' },
    labels: {
      selected: 'Trabajo seleccionado',
      projectCount: 'proyectos',
      own: 'Propio',
      client: 'Cliente',
      stack: 'Stack',
      stars: 'estrellas en GitHub',
      visit: 'Visitar proyecto',
      readArticle: 'Leer artículo',
      downloadCv: 'Descargar CV',
      email: 'Escríbeme',
      copyEmail: 'Copiar email',
      emailCopied: 'Email copiado',
      availability: 'Abierto a nuevas oportunidades',
      current: 'Actual',
      company: 'sitio web de la empresa',
      allArticles: 'Ver el blog',
      switchToDarkTheme: 'Tema oscuro',
      switchToLightTheme: 'Tema claro',
    },
    a11y: {
      skip: 'Saltar al contenido',
      primaryNav: 'Navegación principal',
      home: 'Nicolas Del Rosario, inicio',
      menu: 'Menú',
      language: 'Idioma',
      newTab: 'se abre en una pestaña nueva',
    },
    blog: {
      title: 'Blog',
      description: 'Notas sobre software, herramientas y procesos de desarrollo.',
      heading: 'Artículos',
      articleCount: 'artículos',
      back: 'Volver al blog',
      contents: 'En este artículo',
      updated: 'Actualizado el',
      minutes: 'min de lectura',
      keepReading: 'Seguir leyendo',
      otherLanguage: 'Read in English',
      rss: 'RSS',
    },
    projects: [
      { name: 'WhatsApp n8n Server', type: 'own', description: 'Gateway autoalojado que conecta WhatsApp con n8n: varias sesiones, multimedia, broadcasts en cola y webhooks firmados.', stack: 'TypeScript · Hono · OpenAPI / Scalar · Docker · PostgreSQL', href: 'https://github.com/nicolasdelrosario/whatsapp-n8n-server', article: 'whatsapp-n8n-server', stars: 25 },
      { name: 'Inventra', type: 'own', description: 'SaaS multi-tenant de inventarios para PyMEs.', stack: 'Next.js · Elysia · Bun · Drizzle · PostgreSQL', href: 'https://inventra.nicolasdelrosario.com' },
    ],
    experience: [
      { role: 'Desarrollador Full Stack', company: 'Soluciones Digitales Group', period: 'jun 2026 – Presente', href: 'https://www.soluciones-digitales.com/', bullets: ['Software comercial para todo el flujo de ventas de telecomunicaciones: desde la precalificación y el alta del cliente hasta la propuesta, contrato, instalación y órdenes de trabajo.', 'Desarrollo guiado por especificaciones, IA aplicada y MCPs para convertir procesos de negocio en herramientas claras y mantenibles.'], stack: 'Full stack · Spec-driven development · IA aplicada · MCPs', current: true },
      { role: 'Desarrollador Full Stack', company: 'LainDS', period: 'feb 2026 – may 2026', href: null, bullets: ['Plataforma integral de matrículas académicas con inscripción, pagos y administración digitalizados.', 'Construcción de dashboards internos y una arquitectura modular, cuidando el rendimiento de frontend y backend.'], stack: 'Prisma · MongoDB · Frontend · Backend' },
      { role: 'Desarrollador Full Stack Junior', company: 'LetyMind', period: 'nov 2024 – nov 2025', href: 'https://letymind.com/', bullets: ['Sistemas internos y APIs para operaciones administrativas, con integraciones SQL y NoSQL.', 'Automatizaciones de WhatsApp con n8n, Chatwoot y Evolution API; observabilidad con Grafana, Prometheus y Node Exporter.', 'Documentación técnica y materiales de onboarding para facilitar el trabajo del equipo.'], stack: 'Node.js · n8n · SQL/NoSQL · Observabilidad' },
      { role: 'Practicante Frontend', company: 'EasyHotel', period: 'feb 2024 – jul 2024', href: 'https://www.easyhotel.pe/', bullets: ['Componentes responsive con React y TypeScript para flujos de reserva.', 'Colaboración en la experiencia de checkout y conversión, además de mejoras de rendimiento mediante lazy loading.'], stack: 'React · TypeScript · Responsive UI · Performance' },
    ],
  },
  en: {
    locale: 'en',
    title: 'Nicolas Del Rosario — Full-stack software developer in Lima',
    description: 'Portfolio of Nicolas Del Rosario, a full-stack software developer in Lima, Peru. Software, automation and reliable digital products.',
    eyebrow: 'Software developer · Lima, Peru',
    intro: 'I build software that makes complex processes simple.',
    email: 'delrosariolozanonicolas@gmail.com',
    cv: '/CV-en.pdf',
    footer: 'Software built with judgment.',
    location: 'Lima, Peru',
    nav: { intro: 'Home', work: 'Work', experience: 'Experience', writing: 'Blog', contact: 'Contact' },
    labels: {
      selected: 'Selected work',
      projectCount: 'projects',
      own: 'Own',
      client: 'Client',
      stack: 'Stack',
      stars: 'GitHub stars',
      visit: 'Visit project',
      readArticle: 'Read article',
      downloadCv: 'Download CV',
      email: 'Email me',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      availability: 'Open to new opportunities',
      current: 'Current',
      company: 'company website',
      allArticles: 'Visit the blog',
      switchToDarkTheme: 'Dark theme',
      switchToLightTheme: 'Light theme',
    },
    a11y: {
      skip: 'Skip to content',
      primaryNav: 'Primary navigation',
      home: 'Nicolas Del Rosario, home',
      menu: 'Menu',
      language: 'Language',
      newTab: 'opens in a new tab',
    },
    blog: {
      title: 'Blog',
      description: 'Notes on software, tools and development processes.',
      heading: 'Articles',
      articleCount: 'articles',
      back: 'Back to blog',
      contents: 'In this article',
      updated: 'Updated',
      minutes: 'min read',
      keepReading: 'Keep reading',
      otherLanguage: 'Leer en español',
      rss: 'RSS',
    },
    projects: [
      { name: 'WhatsApp n8n Server', type: 'own', description: 'Self-hosted gateway that connects WhatsApp to n8n: multiple sessions, media, queued broadcasts and signed webhooks.', stack: 'TypeScript · Hono · OpenAPI / Scalar · Docker · PostgreSQL', href: 'https://github.com/nicolasdelrosario/whatsapp-n8n-server', article: 'whatsapp-n8n-server', stars: 25 },
      { name: 'Inventra', type: 'own', description: 'Multi-tenant inventory SaaS for small and medium businesses.', stack: 'Next.js · Elysia · Bun · Drizzle · PostgreSQL', href: 'https://inventra.nicolasdelrosario.com' },
    ],
    experience: [
      { role: 'Full Stack Developer', company: 'Soluciones Digitales Group', period: 'Jun 2026 – Present', href: 'https://www.soluciones-digitales.com/', bullets: ['Commercial software for the full telecom sales flow: from prequalification and new customer through proposal, contract, installation and work orders.', 'Spec-driven development, applied AI and MCPs to turn business processes into clear, maintainable tools.'], stack: 'Full stack · Spec-driven development · Applied AI · MCPs', current: true },
      { role: 'Full Stack Developer', company: 'LainDS', period: 'Feb 2026 – May 2026', href: null, bullets: ['End-to-end academic enrollment platform with digitized enrollment, payments and administration.', 'Built internal dashboards and a modular architecture while improving frontend and backend performance.'], stack: 'Prisma · MongoDB · Frontend · Backend' },
      { role: 'Junior Full Stack Developer', company: 'LetyMind', period: 'Nov 2024 – Nov 2025', href: 'https://letymind.com/', bullets: ['Built internal systems and APIs for admin operations, with SQL and NoSQL integrations.', 'Created WhatsApp automations with n8n, Chatwoot and Evolution API; added observability with Grafana, Prometheus and Node Exporter.', 'Wrote technical documentation and onboarding materials to support the team.'], stack: 'Node.js · n8n · SQL/NoSQL · Observability' },
      { role: 'Frontend Intern', company: 'EasyHotel', period: 'Feb 2024 – Jul 2024', href: 'https://www.easyhotel.pe/', bullets: ['Built responsive React and TypeScript components for booking flows.', 'Collaborated on checkout UX and conversion, and improved performance through lazy loading.'], stack: 'React · TypeScript · Responsive UI · Performance' },
    ],
  },
};
