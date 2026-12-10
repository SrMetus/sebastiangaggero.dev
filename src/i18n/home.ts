import type { Locale } from './routes';

type ProjectDetail = { label: string; value: string };
type ProjectStage = { label: string; items: string[] };

export interface HomepageProjectContent {
  title: string;
  label: string;
  problem: string;
  summary: string;
  overviewLabel: string;
  overviewCaption: string;
  input: string;
  stages: [ProjectStage, ProjectStage, ProjectStage];
  notes: [ProjectDetail, ProjectDetail, ProjectDetail];
  metadata: [ProjectDetail, ProjectDetail, ProjectDetail];
  caseStudyLabel: string;
  externalLabel: string;
}

const en = {
  hero: {
    eyebrow: 'SYSTEMS · APIs · AUTOMATION',
    heading: 'Python Backend Developer',
    description:
      'I build backend systems, APIs and automation with Python to solve practical problems without unnecessary complexity.',
    exploreLabel: 'Explore projects',
    githubLabel: 'View GitHub',
    focusLabel: 'FOCUS',
    focus: 'FastAPI · REST APIs · Automation',
  },
  featuredJobRadar: {
    title: 'Job Radar',
    label: 'FEATURED SYSTEM',
    problem:
      'External job offers need a consistent structure before they can be compared, filtered and ranked.',
    summary:
      'Job Radar collects external job offers, normalizes their data and removes duplicates by URL. The application exposes structured results through a FastAPI REST API with filtering and pagination, while deterministic scoring rules keep ranking behavior predictable.',
    overviewLabel: 'SYSTEM OVERVIEW',
    overviewCaption: 'Logical responsibilities, not execution order.',
    input: 'External offers',
    stages: [
      {
        label: 'Prepare',
        items: ['ingestion', 'normalization', 'URL deduplication'],
      },
      {
        label: 'Persist',
        items: ['PostgreSQL'],
      },
      {
        label: 'Serve',
        items: ['REST API', 'filtering', 'pagination', 'deterministic scoring', 'frontend'],
      },
    ],
    notes: [
      {
        label: 'URL IDENTITY',
        value: 'Duplicate offers are identified through their source URL.',
      },
      {
        label: 'DETERMINISTIC SCORING',
        value: 'Defined scoring rules keep ranking behavior predictable and repeatable.',
      },
      {
        label: 'ENGINEERING EVIDENCE',
        value: 'OpenAPI documentation · pytest · GitHub Actions',
      },
    ],
    metadata: [
      { label: 'APPLICATION', value: 'Python 3.12 · FastAPI' },
      { label: 'DATA', value: 'PostgreSQL · SQLAlchemy · Alembic' },
      { label: 'DELIVERY', value: 'Docker' },
    ],
    caseStudyLabel: 'Read the engineering case study →',
    externalLabel: 'Open live project →',
  } satisfies HomepageProjectContent,
  selectedWork: {
    title: 'Surtr Alert',
    label: 'SELECTED WORK',
    problem: 'Relevant IRC activity can be easy to miss when attention is elsewhere.',
    summary:
      'Surtr Alert is a Python notification plugin for WeeChat on Linux. It adds local notifications for channel mentions, private messages and IRC notices, with optional alerts for friend presence.',
    overviewLabel: 'SYSTEM OVERVIEW',
    overviewCaption: 'Logical responsibilities, not execution order.',
    input: 'IRC events',
    stages: [
      {
        label: 'Capture',
        items: ['mentions', 'private messages', 'notices', 'friend presence'],
      },
      {
        label: 'Process',
        items: ['event parsing', 'filters', 'focus detection', 'cooldowns', 'privacy'],
      },
      {
        label: 'Deliver',
        items: ['notify-send', 'terminal', 'Zenity', 'local log', 'audio'],
      },
    ],
    notes: [
      { label: 'PRESENCE TRACKING', value: 'Per-server MONITOR and ISON.' },
      { label: 'ASYNC DELIVERY', value: 'Non-blocking notifications and audio playback.' },
      { label: 'ENGINEERING EVIDENCE', value: '350 automated tests · pytest · GitHub Actions' },
    ],
    metadata: [
      { label: 'APPLICATION', value: 'Python · WeeChat' },
      { label: 'PLATFORM', value: 'Linux · X11' },
      { label: 'RELEASE', value: 'v3.0.1 · MIT' },
    ],
    caseStudyLabel: 'Read the engineering case study →',
    externalLabel: 'View repository →',
  } satisfies HomepageProjectContent,
  services: {
    label: 'SERVICES',
    introduction:
      'I build backend systems and automation for workflows that need reliable logic, data handling or integration between services.',
    backendTitle: 'Backend & APIs',
    needLabel: 'THE NEED',
    backendNeed:
      'An application needs a backend to validate requests, apply business rules and store data.',
    solutionLabel: 'WHAT I CAN BUILD',
    backendSolution: 'Python and FastAPI services with REST endpoints and PostgreSQL persistence.',
    automationTitle: 'Automation',
    automationNeed:
      'Files need processing, data needs cleaning, or the same workflow keeps being repeated manually.',
    automationSolution:
      'Python automation for repeatable workflows, including scripts, browser automation and data processing when appropriate.',
    integrationsTitle: 'API Integrations',
    integrationsNeed:
      'Information needs to move between services with different APIs and data formats.',
    integrationsSolution:
      'Python integrations that fetch, transform and send data, with explicit handling of API failures.',
    toolsTitle: 'Internal Tools',
    toolsNeed: 'A team needs a focused tool for a specific operational process.',
    toolsSolution:
      'Small internal applications built around that workflow, with the necessary data handling and business logic kept in one place.',
  },
  capabilities: {
    label: 'CAPABILITIES',
    introduction:
      'A compact view of the tools and technical areas I use across backend development, automation and integrations.',
    automationLabel: 'Automation',
    automationTools: 'Python scripting · Playwright',
    automationWork: 'Data processing · browser workflows',
    workflowLabel: 'Engineering Workflow',
    integrationsLabel: 'Integrations',
    integrationTools: 'External APIs · JSON · authentication',
    integrationWork: 'Service-to-service data flows',
  },
  about: {
    label: 'ABOUT',
    backgroundLabel: 'Background',
    focusLabel: 'Current focus',
    focus: 'My current focus is Python backend development, REST APIs and automation.',
    approachLabel: 'Engineering approach',
    approach:
      'I start by understanding the problem and its constraints. I favor straightforward implementations and choose technologies for a specific need. I automate repetitive work and test the parts most likely to fail.',
  },
  howIWork: {
    label: 'HOW I WORK',
    understandTitle: 'Understand',
    understand:
      'Clarify the problem, constraints and expected behavior before choosing a solution.',
    scopeTitle: 'Scope',
    scope: 'Define what needs to be built now and what stays outside the current solution.',
    buildTitle: 'Build',
    build:
      'Keep the implementation straightforward and use technology only when it serves a specific need.',
    verifyTitle: 'Verify',
    verify:
      'Check the behavior most likely to fail and review the result against the expected behavior before considering the work complete.',
    deliverTitle: 'Deliver',
    deliver:
      'Leave the solution understandable, document what is useful, and make relevant limitations or next steps explicit.',
  },
  contact: {
    label: 'CONTACT',
    introduction:
      'If you’re hiring for Python backend work or need help with backend systems, automation or integrations, LinkedIn is the best place to reach me.',
    contactLabel: 'Contact on LinkedIn →',
    githubLabel: 'View GitHub →',
  },
};

export type HomeContent = typeof en;

export const home = {
  en,
  es: {
    hero: {
      eyebrow: 'SISTEMAS · APIs · AUTOMATIZACIÓN',
      heading: 'Desarrollador Backend Python',
      description:
        'Desarrollo sistemas backend, APIs y automatizaciones con Python para resolver problemas concretos sin complejidad innecesaria.',
      exploreLabel: 'Explorar proyectos',
      githubLabel: 'Ver GitHub',
      focusLabel: 'ENFOQUE',
      focus: 'FastAPI · REST APIs · Automatización',
    },
    featuredJobRadar: {
      title: 'Job Radar',
      label: 'SISTEMA DESTACADO',
      problem:
        'Las ofertas de empleo de distintas fuentes necesitan una estructura común para poder compararlas, filtrarlas y ordenarlas.',
      summary:
        'Job Radar recopila ofertas de empleo de fuentes externas, normaliza sus datos y elimina duplicados por URL. La aplicación expone los resultados estructurados mediante una REST API con FastAPI, con filtros y paginación. Las reglas de scoring deterministas permiten que el orden de los resultados sea predecible.',
      overviewLabel: 'VISIÓN DEL SISTEMA',
      overviewCaption: 'Responsabilidades lógicas, no orden de ejecución.',
      input: 'Ofertas externas',
      stages: [
        {
          label: 'Preparar',
          items: ['ingesta', 'normalización', 'deduplicación por URL'],
        },
        {
          label: 'Persistir',
          items: ['PostgreSQL'],
        },
        {
          label: 'Servir',
          items: ['REST API', 'filtrado', 'paginación', 'scoring determinista', 'frontend'],
        },
      ],
      notes: [
        {
          label: 'IDENTIDAD POR URL',
          value: 'Las ofertas duplicadas se identifican por su URL de origen.',
        },
        {
          label: 'SCORING DETERMINISTA',
          value:
            'Las reglas de scoring definidas permiten que el orden de los resultados sea predecible y repetible.',
        },
        {
          label: 'EVIDENCIA TÉCNICA',
          value: 'Documentación OpenAPI · pytest · GitHub Actions',
        },
      ],
      metadata: [
        { label: 'APLICACIÓN', value: 'Python 3.12 · FastAPI' },
        { label: 'DATOS', value: 'PostgreSQL · SQLAlchemy · Alembic' },
        { label: 'ENTREGA', value: 'Docker' },
      ],
      caseStudyLabel: 'Leer el caso de estudio técnico →',
      externalLabel: 'Abrir proyecto en línea →',
    } satisfies HomepageProjectContent,
    selectedWork: {
      title: 'Surtr Alert',
      label: 'OTROS PROYECTOS',
      problem:
        'Es fácil pasar por alto actividad relevante en IRC cuando la atención está en otra parte.',
      summary:
        'Surtr Alert es un plugin de notificaciones en Python para WeeChat en Linux. Añade notificaciones locales para menciones en canales, mensajes privados y avisos de IRC, con alertas opcionales de presencia de amigos.',
      overviewLabel: 'VISIÓN DEL SISTEMA',
      overviewCaption: 'Responsabilidades lógicas, no orden de ejecución.',
      input: 'Eventos de IRC',
      stages: [
        {
          label: 'Capturar',
          items: ['menciones', 'mensajes privados', 'avisos', 'presencia de amigos'],
        },
        {
          label: 'Procesar',
          items: [
            'análisis de eventos',
            'filtros',
            'detección de foco',
            'intervalos de espera',
            'privacidad',
          ],
        },
        {
          label: 'Entregar',
          items: ['notify-send', 'terminal', 'Zenity', 'registro local', 'audio'],
        },
      ],
      notes: [
        { label: 'SEGUIMIENTO DE PRESENCIA', value: 'MONITOR e ISON por servidor.' },
        {
          label: 'ENTREGA ASÍNCRONA',
          value: 'Notificaciones y reproducción de audio sin bloqueos.',
        },
        {
          label: 'EVIDENCIA TÉCNICA',
          value: '350 pruebas automatizadas · pytest · GitHub Actions',
        },
      ],
      metadata: [
        { label: 'APLICACIÓN', value: 'Python · WeeChat' },
        { label: 'PLATAFORMA', value: 'Linux · X11' },
        { label: 'VERSIÓN', value: 'v3.0.1 · MIT' },
      ],
      caseStudyLabel: 'Leer el caso de estudio técnico →',
      externalLabel: 'Ver repositorio →',
    } satisfies HomepageProjectContent,
    services: {
      label: 'SERVICIOS',
      introduction:
        'Desarrollo sistemas backend y automatizaciones para procesos que necesitan lógica fiable, manejo de datos o integración entre servicios.',
      backendTitle: 'Backend y APIs',
      needLabel: 'LA NECESIDAD',
      backendNeed:
        'Una aplicación necesita un backend que valide solicitudes, aplique reglas de negocio y almacene datos.',
      solutionLabel: 'QUÉ PUEDO DESARROLLAR',
      backendSolution:
        'Servicios con Python y FastAPI, endpoints REST y persistencia en PostgreSQL.',
      automationTitle: 'Automatización',
      automationNeed:
        'Hay archivos que procesar, datos que limpiar o un mismo proceso que se repite manualmente.',
      automationSolution:
        'Automatizaciones con Python para procesos repetibles: scripts, automatización del navegador y procesamiento de datos cuando corresponde.',
      integrationsTitle: 'Integraciones de APIs',
      integrationsNeed:
        'La información debe circular entre servicios con distintas APIs y formatos de datos.',
      integrationsSolution:
        'Integraciones con Python que obtienen, transforman y envían datos, con manejo explícito de fallos de las APIs.',
      toolsTitle: 'Herramientas internas',
      toolsNeed:
        'Un equipo necesita una herramienta concreta para un proceso operativo específico.',
      toolsSolution:
        'Pequeñas aplicaciones internas adaptadas a ese proceso, con el manejo de datos y la lógica de negocio necesarios en un solo lugar.',
    },
    capabilities: {
      label: 'CAPACIDADES',
      introduction:
        'Una síntesis de las herramientas y áreas técnicas que utilizo en desarrollo backend, automatización e integraciones.',
      automationLabel: 'Automatización',
      automationTools: 'Scripting en Python · Playwright',
      automationWork: 'Procesamiento de datos · flujos de trabajo en el navegador',
      workflowLabel: 'Prácticas y herramientas de desarrollo',
      integrationsLabel: 'Integraciones',
      integrationTools: 'APIs externas · JSON · autenticación',
      integrationWork: 'Flujos de datos entre servicios',
    },
    about: {
      label: 'SOBRE MÍ',
      backgroundLabel: 'Formación',
      focusLabel: 'Enfoque actual',
      focus:
        'Actualmente me centro en el desarrollo backend con Python, las REST APIs y la automatización.',
      approachLabel: 'Enfoque de ingeniería',
      approach:
        'Empiezo por entender el problema y sus restricciones. Prefiero implementaciones sencillas y elijo tecnologías para cubrir una necesidad concreta. Automatizo el trabajo repetitivo y pruebo las partes con mayor probabilidad de fallar.',
    },
    howIWork: {
      label: 'CÓMO TRABAJO',
      understandTitle: 'Entender',
      understand:
        'Aclarar el problema, las restricciones y el comportamiento esperado antes de elegir una solución.',
      scopeTitle: 'Delimitar',
      scope: 'Definir qué hay que construir ahora y qué queda fuera de la solución actual.',
      buildTitle: 'Construir',
      build:
        'Mantener una implementación sencilla y usar tecnología solo cuando responde a una necesidad concreta.',
      verifyTitle: 'Verificar',
      verify:
        'Comprobar lo que tiene más probabilidades de fallar y contrastar el resultado con el comportamiento esperado antes de dar el trabajo por terminado.',
      deliverTitle: 'Entregar',
      deliver:
        'Dejar una solución comprensible, documentar lo que sea útil y explicar las limitaciones relevantes o los próximos pasos.',
    },
    contact: {
      label: 'CONTACTO',
      introduction:
        'Si buscas a alguien para trabajar en backend con Python o necesitas ayuda con sistemas backend, automatización o integraciones, LinkedIn es el mejor canal para contactarme.',
      contactLabel: 'Contactar por LinkedIn →',
      githubLabel: 'Ver GitHub →',
    },
  },
} satisfies Record<Locale, HomeContent>;
