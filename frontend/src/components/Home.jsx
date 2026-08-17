import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { services } from '../data/services';

const MotionDiv = motion.div;

const Home = ({ scrollToCatalogue }) => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen w-full text-white relative overflow-hidden md:pl-64 pb-24 md:pb-0">
      <MotionDiv
        className="absolute right-2 top-1/3 md:right-[10%] md:top-1/4 text-white text-6xl md:text-9xl opacity-80 z-0 select-none pointer-events-none"
        initial={{ y: 0 }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        &lt;/&gt;
      </MotionDiv>

      <div className="absolute top-20 right-[20%] w-2 h-2 bg-blue-300 rounded-full animate-pulse pointer-events-none"></div>
      <div className="absolute top-40 right-[5%] w-2 h-2 bg-blue-300 rounded-full animate-pulse pointer-events-none"></div>
      <div className="absolute top-60 right-[15%] w-2 h-2 bg-blue-300 rounded-full animate-pulse pointer-events-none"></div>
      <div className="absolute top-80 right-[8%] w-2 h-2 bg-blue-300 rounded-full animate-pulse pointer-events-none"></div>

      <div className="w-full px-4 md:px-8 lg:px-16 pt-24 md:pt-32 relative z-10 max-w-full md:max-w-[calc(100%-2rem)]">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-light mb-4">
            {t('home.hello')}
            <span className="block w-32 h-1.5 bg-yellow-400 mt-2"></span>
          </h2>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight">
            {t('home.iam')}
          </h1>

          <div className="mb-10">
            <h3 className="text-3xl md:text-4xl font-semibold text-yellow-400">
              {t('home.job')}
            </h3>
            <div className="text-gray-400 text-xl">&lt;/&gt;</div>
          </div>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-12">
            {t('home.description')}
          </p>
        </div>

        {/* Accueil : aperçu des services uniquement — pas d'images de projets */}
        <div className="max-w-4xl">
          <h3 className="text-xl font-semibold text-yellow-400 mb-2">
            {t('home.services_title')}
          </h3>
          <p className="text-gray-400 mb-6">{t('home.services_hint')}</p>
          <ul className="flex flex-col gap-3 mb-8">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/offres/${service.id}`}
                  className="flex items-center gap-3 text-gray-200 hover:text-yellow-400 transition-colors group"
                >
                  <span className="text-xl" aria-hidden>
                    {service.icon}
                  </span>
                  <span className="font-medium group-hover:underline underline-offset-4">
                    {t(service.titleKey)}
                  </span>
                  <span className="text-yellow-400/70 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={scrollToCatalogue}
            className="text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            {t('home.see_catalogue')} →
          </button>
        </div>
      </div>

      <div
        onClick={scrollToCatalogue}
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce z-20"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') scrollToCatalogue?.();
        }}
        aria-label={t('home.see_catalogue')}
      >
        <svg
          className="w-8 h-8 md:w-10 md:h-10 text-yellow-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
};

export default Home;
