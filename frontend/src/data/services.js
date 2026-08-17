/**
 * Catalogue des services proposés.
 * Les projets liés ne s'affichent que sur la page détail :
 * - liens vers le site live
 * - images générées depuis l'URL du projet (aperçu du site réel)
 */

export const services = [
  {
    id: 'site-vitrine',
    icon: '🖥️',
    titleKey: 'catalogue.services.vitrine.title',
    shortKey: 'catalogue.services.vitrine.short',
    descriptionKey: 'catalogue.services.vitrine.description',
    featuresKeys: [
      'catalogue.services.vitrine.features.responsive',
      'catalogue.services.vitrine.features.seo',
      'catalogue.services.vitrine.features.perf',
    ],
    projects: [
      {
        id: 'dash-static',
        title: 'Dashboard Analytics',
        liveUrl: 'https://dashboard-analytics-demo.com',
      },
    ],
  },
  {
    id: 'application-web',
    icon: '⚙️',
    titleKey: 'catalogue.services.app.title',
    shortKey: 'catalogue.services.app.short',
    descriptionKey: 'catalogue.services.app.description',
    featuresKeys: [
      'catalogue.services.app.features.fullstack',
      'catalogue.services.app.features.api',
      'catalogue.services.app.features.auth',
    ],
    projects: [
      {
        id: 'dash-full',
        title: 'Dashboard Analytics',
        liveUrl: 'https://dashboard-analytics-demo.com',
      },
    ],
  },
  {
    id: 'interface-react',
    icon: '✨',
    titleKey: 'catalogue.services.react.title',
    shortKey: 'catalogue.services.react.short',
    descriptionKey: 'catalogue.services.react.description',
    featuresKeys: [
      'catalogue.services.react.features.ui',
      'catalogue.services.react.features.anim',
      'catalogue.services.react.features.access',
    ],
    projects: [],
  },
  {
    id: 'maintenance',
    icon: '🛠️',
    titleKey: 'catalogue.services.maintenance.title',
    shortKey: 'catalogue.services.maintenance.short',
    descriptionKey: 'catalogue.services.maintenance.description',
    featuresKeys: [
      'catalogue.services.maintenance.features.fix',
      'catalogue.services.maintenance.features.bugfix',
      'catalogue.services.maintenance.features.evol',
    ],
    projects: [],
  },
];

export function getServiceById(id) {
  return services.find((s) => s.id === id);
}

/** Aperçu visuel du site réel à partir de son URL (pas d'image locale de projet). */
export function getProjectPreviewUrl(liveUrl, { width = 1200, height = 750 } = {}) {
  if (!liveUrl) return null;
  return `https://image.thum.io/get/width/${width}/crop/${height}/${liveUrl}`;
}
