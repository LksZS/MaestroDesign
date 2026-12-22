import { lazy, Suspense, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisProvider } from './providers/LenisProvider';
import Cursor from './components/Cursor';
import Grain from './components/Grain';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './sections/Hero';

// Code-splitting por seção (o Hero é crítico e fica no bundle principal)
const Manifesto = lazy(() => import('./sections/Manifesto'));
const Services = lazy(() => import('./sections/Services'));
const Portfolio = lazy(() => import('./sections/Portfolio'));
const Process = lazy(() => import('./sections/Process'));
const Numbers = lazy(() => import('./sections/Numbers'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

/** Recalcula os ScrollTriggers quando seções lazy/fontes terminam de carregar */
function RefreshTriggers() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 250);
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
    };
  }, []);
  return null;
}

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <LenisProvider>
      <Cursor />
      <Grain />
      <Navbar ready={ready} />
      <Preloader onStart={() => setReady(true)} />

      <main>
        <Hero ready={ready} />
        <Suspense fallback={<div className="relative z-10 h-[100svh] bg-ink" />}>
          <Manifesto />
          <Services />
          <Portfolio />
          <Process />
          <Numbers />
          <Contact />
          <Footer />
          <RefreshTriggers />
        </Suspense>
      </main>
    </LenisProvider>
  );
}
