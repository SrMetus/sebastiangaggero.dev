import type { Locale, Page } from './routes';

export interface PageMetadata {
  title: string;
  description: string;
  ogType: 'website' | 'article';
}

export const socialImage = {
  path: '/social-preview.png',
  width: 1200,
  height: 630,
  alt: {
    en: 'Sebastian Gaggero, Python Backend Developer.',
    es: 'Sebastian Gaggero, desarrollador backend Python.',
  } satisfies Record<Locale, string>,
};

export const metadata = {
  home: {
    en: {
      title: 'Sebastian Gaggero | Python Backend Developer',
      description:
        'Python backend developer focused on FastAPI, REST APIs and automation. Explore Sebastian Gaggero’s projects, engineering decisions and freelance services.',
      ogType: 'website',
    },
    es: {
      title: 'Sebastian Gaggero | Desarrollador Backend Python',
      description:
        'Desarrollador backend Python enfocado en FastAPI, APIs REST y automatización. Conoce mis proyectos, decisiones técnicas y servicios freelance.',
      ogType: 'website',
    },
  },
  surtrAlert: {
    en: {
      title: 'Surtr Alert: Python Case Study | Sebastian Gaggero',
      description:
        'Explore Surtr Alert’s WeeChat plugin design: event-driven Python, asynchronous notifications, per-server presence tracking and reliability testing on Linux.',
      ogType: 'article',
    },
    es: {
      title: 'Surtr Alert: caso de estudio con Python | Sebastian Gaggero',
      description:
        'Conoce el diseño de Surtr Alert para WeeChat: Python orientado a eventos, notificaciones asíncronas, presencia por servidor y pruebas de fiabilidad en Linux.',
      ogType: 'article',
    },
  },
  jobRadar: {
    en: {
      title: 'Job Radar: FastAPI Case Study | Sebastian Gaggero',
      description:
        'Explore Job Radar’s backend design: data ingestion, normalization, URL deduplication, PostgreSQL persistence and rule-based scoring with FastAPI.',
      ogType: 'article',
    },
    es: {
      title: 'Job Radar: caso de estudio con FastAPI | Sebastian Gaggero',
      description:
        'Conoce el diseño backend de Job Radar: ingesta y normalización de datos, deduplicación por URL, persistencia en PostgreSQL y scoring basado en reglas con FastAPI.',
      ogType: 'article',
    },
  },
} satisfies Record<Page, Record<Locale, PageMetadata>>;
