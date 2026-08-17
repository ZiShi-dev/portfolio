import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { services } from '../data/services';

/**
 * Catalogue · Offres — affiche uniquement les services proposés
 * (aucun aperçu / image de projet ici).
 */
export default function Catalogue() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen w-full text-white py-16 md:pl-64 bg-[#1a2241] overflow-hidden">
      <div className="w-full px-4 md:px-8 lg:px-16 mb-12 max-w-full md:max-w-[calc(100%-2rem)]">
        <h2 className="text-4xl font-bold mb-2 flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            📦
          </span>{' '}
          {t('catalogue.title')}
        </h2>
        <p className="text-yellow-400/90 text-lg mt-1">{t('catalogue.subtitle')}</p>
        <span className="block w-24 h-1.5 bg-yellow-400 mt-3 mb-4"></span>
        <p className="text-gray-300 max-w-2xl">{t('catalogue.intro')}</p>
      </div>

      <div className="w-full px-4 md:px-8 lg:px-16 max-w-full md:max-w-[calc(100%-2rem)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/offres/${service.id}`}
              className="group block bg-[#1e2b4d] rounded-3xl p-8 shadow-xl border border-transparent hover:border-yellow-400/40 hover:shadow-yellow-400/20 hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              <div className="text-4xl mb-4" aria-hidden>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-3 group-hover:text-yellow-300 transition-colors">
                {t(service.titleKey)}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">{t(service.shortKey)}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 group-hover:gap-3 transition-all">
                {t('catalogue.see_offer')}
                <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
