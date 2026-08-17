import React, { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { getServiceById, getProjectPreviewUrl } from '../data/services';

function ProjectPreview({ project, visitLabel }) {
  const [failed, setFailed] = useState(false);
  const previewUrl = getProjectPreviewUrl(project.liveUrl);

  return (
    <article className="bg-[#1e2b4d] rounded-2xl overflow-hidden shadow-lg border border-white/5">
      <div className="w-full h-48 md:h-56 bg-[#15203a] overflow-hidden relative">
        {!failed && previewUrl ? (
          <img
            src={previewUrl}
            alt={`Aperçu de ${project.title}`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 px-4 text-center">
            <span className="text-3xl mb-2" aria-hidden>
              🌐
            </span>
            <span className="text-sm break-all">{project.liveUrl}</span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h4 className="text-lg font-bold text-white">{project.title}</h4>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-[#1a2241] font-bold py-2 px-4 rounded-lg transition-colors"
        >
          {visitLabel}
          <FaExternalLinkAlt className="text-sm" />
        </a>
      </div>
    </article>
  );
}

/**
 * Page détail d'une offre : description du service + liens projets
 * et images issues de l'URL live de chaque projet.
 */
export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const service = getServiceById(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const projects = service.projects || [];

  return (
    <div className="min-h-screen w-full text-white py-16 md:pl-64 bg-[#1a2241] overflow-hidden">
      <div className="w-full px-4 md:px-8 lg:px-16 max-w-full md:max-w-[calc(100%-2rem)]">
        <Link
          to="/#catalogue"
          className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 mb-8 font-semibold transition-colors"
        >
          <FaArrowLeft />
          {t('catalogue.back')}
        </Link>

        <div className="mb-10">
          <div className="text-5xl mb-4" aria-hidden>
            {service.icon}
          </div>
          <p className="text-yellow-400/80 text-sm uppercase tracking-widest mb-2">
            {t('catalogue.subtitle')}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{t(service.titleKey)}</h1>
          <span className="block w-24 h-1.5 bg-yellow-400 mb-6"></span>
          <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
            {t(service.descriptionKey)}
          </p>
        </div>

        {service.featuresKeys?.length > 0 && (
          <section className="mb-14">
            <h2 className="text-2xl font-bold mb-5 text-white">{t('catalogue.includes')}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
              {service.featuresKeys.map((key) => (
                <li
                  key={key}
                  className="flex items-start gap-3 text-gray-200 bg-[#1e2b4d]/60 rounded-xl px-4 py-3"
                >
                  <span className="text-yellow-400 mt-0.5" aria-hidden>
                    ✓
                  </span>
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-bold mb-2 text-white">{t('catalogue.related_projects')}</h2>
          <p className="text-gray-400 mb-8 max-w-2xl">{t('catalogue.related_hint')}</p>

          {projects.length === 0 ? (
            <p className="text-gray-400 italic">{t('catalogue.no_projects')}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectPreview
                  key={project.id}
                  project={project}
                  visitLabel={t('catalogue.visit_project')}
                />
              ))}
            </div>
          )}
        </section>

        <div className="mt-14">
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-[#1a2241] font-bold py-3 px-8 rounded-lg shadow-md transition-all hover:-translate-y-0.5"
          >
            {t('catalogue.cta_contact')}
          </Link>
        </div>
      </div>
    </div>
  );
}
