import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EasterEggs from './components/EasterEggs';
import CVModal from './components/CVModal';

function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const openCV = () => setCvOpen(true);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-raised focus:px-4 focus:py-3 focus:font-semibold focus:text-text"
      >
        Skip to content
      </a>
      <Navigation onOpenCV={openCV} />
      <main id="main">
        {/* Colour blocks: the hero's hills flow into the sage of Projects, then an umber strip
            marks the end of each section. Contact and the footer share one umber block */}
        <Hero />
        <div className="band band-sage"><Projects /></div>
        <div className="band-end" aria-hidden="true" />
        <div className="band"><About /></div>
        <div className="band-end" aria-hidden="true" />
        <div className="band band-sage"><Skills /></div>
        <div className="band-end" aria-hidden="true" />
        <div className="band band-umber"><Contact onOpenCV={openCV} /></div>
      </main>
      <div className="band-umber"><Footer /></div>
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <EasterEggs />
    </>
  );
}

export default App;
