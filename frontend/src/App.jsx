import React, { useRef, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Catalogue from './components/Catalogue';
import ServiceDetail from './components/ServiceDetail';
import Tools from './components/Tools';
import MonCV from './components/MonCV';
import Contact from './components/Contact';
import Banner from './components/Banner';

function HomePage() {
  const catalogueRef = useRef(null);
  const competencesRef = useRef(null);
  const cvRef = useRef(null);
  const contactRef = useRef(null);
  const location = useLocation();

  const scrollToCatalogue = () => {
    catalogueRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Gère les ancres (#catalogue, #contact…) après navigation
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <>
      <div id="accueil">
        <Home scrollToCatalogue={scrollToCatalogue} />
      </div>
      <div id="catalogue" ref={catalogueRef}>
        <Catalogue />
      </div>
      <div id="competences" ref={competencesRef}>
        <Tools />
      </div>
      <div id="cv" ref={cvRef}>
        <MonCV />
      </div>
      <div id="contact" ref={contactRef}>
        <Contact />
      </div>
    </>
  );
}

function App() {
  return (
    <div className="flex w-full bg-[#1a2241] overflow-x-hidden relative">
      <div className="z-50 relative">
        <Banner />
      </div>
      <main className="flex-1 flex flex-col w-full overflow-x-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/offres/:slug" element={<ServiceDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
