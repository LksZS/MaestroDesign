import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { frame, cancelFrame } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Smooth scroll (Lenis) sincronizado com:
 *  - Framer Motion: o loop do Lenis roda no `frame` do Motion (mesmo rAF das animações);
 *    useScroll/useTransform leem o scroll nativo já suavizado.
 *  - GSAP ScrollTrigger: cada evento de scroll do Lenis chama ScrollTrigger.update.
 * Com prefers-reduced-motion o Lenis não é instanciado (scroll nativo).
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const instance = new Lenis({
      lerp: 0.09, // ► menor = mais "pesado"/cinematográfico
      smoothWheel: true,
      syncTouch: false, // no touch mantém o scroll nativo (melhor INP)
    });

    instance.on('scroll', ScrollTrigger.update);
    const update = ({ timestamp }: { timestamp: number }) => instance.raf(timestamp);
    frame.update(update, true);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);
    return () => {
      cancelFrame(update);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Rola até uma âncora usando Lenis (ou scroll nativo como fallback) */
export function scrollToId(lenis: Lenis | null, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: 'smooth' });
}
