import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Figure from '../components/Figure';
import { useIsDesktop, useIsTouch, usePrefersReducedMotion } from '../hooks/useMedia';
import { easings } from '../theme/tokens';

gsap.registerPlugin(ScrollTrigger);

// Three.js só é baixado em desktop com WebGL (code-splitting)
const HeroGlow = lazy(() => import('./HeroGlow'));

const LETTERS = 'MAESTRO'.split('');
// Blur por letra: letras laterais mais desfocadas (motion blur), centrais mais leves
const BLUR = [11, 7, 4, 2.5, 4, 7, 11];

const clamp = (v: number, min = -1, max = 1) => Math.max(min, Math.min(max, v));

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * HERO — 4 camadas com profundidades diferentes:
 *  1. outline "DESIGN" (fundo, mais lenta)
 *  2. "MAESTRO" desfocado, revelado letra por letra
 *  3. luz azul (CSS + WebGL opcional)
 *  4. figura nítida
 * Parallax: mouse (desktop) / giroscópio (mobile).
 * Scroll: a seção é fixada (pin, sem spacing) enquanto a próxima sobe por cima;
 * as letras laterais se afastam e a figura dá um leve zoom.
 */
export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const touch = useIsTouch();
  const desktop = useIsDesktop();
  const inView = useInView(root, { amount: 0.05 });
  const inViewRef = useRef(true);
  inViewRef.current = inView;
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    setWebgl(desktop && !reduce && supportsWebGL());
  }, [desktop, reduce]);

  /* ───────── Parallax (mouse / giroscópio) ───────── */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });
  const k = touch ? 0.45 : 1; // parallax reduzido no mobile
  const f = reduce ? 0 : 1;

  // ► Profundidade (px) de cada camada — ajuste para mais/menos parallax
  const bgX = useTransform(sx, (v) => v * -12 * k * f);
  const bgY = useTransform(sy, (v) => v * -8 * k * f);
  const txtX = useTransform(sx, (v) => v * -30 * k * f);
  const txtY = useTransform(sy, (v) => v * -14 * k * f);
  const lightX = useTransform(sx, (v) => v * -48 * k * f);
  const lightY = useTransform(sy, (v) => v * -20 * k * f);
  const figX = useTransform(sx, (v) => v * 18 * k * f);
  const figY = useTransform(sy, (v) => v * 8 * k * f);
  const figRotY = useTransform(sx, (v) => v * 3.5 * k * f);
  const figRotX = useTransform(sy, (v) => v * -2 * k * f);

  useEffect(() => {
    if (reduce) return;
    if (!touch) {
      const move = (e: PointerEvent) => {
        if (!inViewRef.current || e.pointerType !== 'mouse') return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener('pointermove', move, { passive: true });
      return () => window.removeEventListener('pointermove', move);
    }
    // Mobile: giroscópio (iOS exige permissão após um gesto do usuário)
    const onOrient = (e: DeviceOrientationEvent) => {
      if (!inViewRef.current || e.gamma == null) return;
      mx.set(clamp(e.gamma / 28));
      my.set(clamp(((e.beta ?? 45) - 45) / 28));
    };
    const attach = () => window.addEventListener('deviceorientation', onOrient, { passive: true });
    const DOE = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } })
      .DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') {
      const ask = () =>
        DOE.requestPermission!()
          .then((r) => r === 'granted' && attach())
          .catch(() => {});
      window.addEventListener('touchend', ask, { once: true });
      return () => {
        window.removeEventListener('touchend', ask);
        window.removeEventListener('deviceorientation', onOrient);
      };
    }
    attach();
    return () => window.removeEventListener('deviceorientation', onOrient);
  }, [reduce, touch, mx, my]);

  /* ───────── Scroll: pin + letras se afastando ───────── */
  useLayoutEffect(() => {
    if (reduce || !root.current) return;
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: root.current,
        start: 'top top',
        end: '+=100%',
      };
      // Mantém o hero fixo enquanto a próxima seção sobe por cima (sem espaçamento extra)
      ScrollTrigger.create({ ...trigger, pin: true, pinSpacing: false });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { ...trigger, scrub: true, invalidateOnRefresh: true },
      });
      tl.to(
        '[data-letter]',
        {
          x: (i: number) => (i - 3) * window.innerWidth * 0.12,
          opacity: 0.25,
        },
        0,
      )
        .to('[data-outline]', { yPercent: -14, opacity: 0.4 }, 0)
        .to('[data-figure]', { scale: 1.08, transformOrigin: '50% 100%' }, 0)
        .to('[data-streak]', { scaleY: 1.35, transformOrigin: '50% 0%' }, 0)
        .to('[data-design]', { opacity: 0, y: -20 }, 0)
        .to('[data-hero-ui]', { opacity: 0 }, 0)
        .to('[data-hero-fade]', { opacity: 0.6 }, 0);
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  /* ───────── Entrada ───────── */
  const state = ready ? 'show' : 'hidden';

  return (
    <section
      ref={root}
      id="top"
      className="relative z-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-paper text-ink"
      style={{ perspective: 1200 }}
      aria-label="Maestro Design"
    >
      {/* Fundo: brilho suave de estúdio */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 60% at 50% 40%, #f7f8fb 0%, #edeef2 55%, #e3e5ec 100%)',
        }}
      />

      {/* ─── Camada 1 · Outline "DESIGN" (mais profunda) ─── */}
      <motion.div aria-hidden style={{ x: bgX, y: bgY }} className="absolute inset-0">
        <div data-outline className="absolute inset-0">
          {[ -6, 50 ].map((top, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 2, ease: easings.expoOut, delay: i * 0.15 }}
              className="text-outline absolute left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.03em]"
              style={{
                top: `${top}%`,
                fontSize: 'clamp(9rem, 36vw, 46rem)',
                // ► cor/espessura do contorno
                ['--stroke' as string]: 'rgba(11,16,48,0.13)',
                ['--stroke-w' as string]: '1.5px',
              }}
            >
              DESIGN
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ─── Camada 2 · "MAESTRO" desfocado ─── */}
      <div className="absolute inset-0 z-10 flex items-center pb-[6svh]">
        <motion.div style={{ x: txtX, y: txtY }} className="w-full">
          <h1
            className="flex w-full select-none justify-center whitespace-nowrap font-display font-extrabold leading-[0.85] tracking-[-0.045em] text-ink"
            style={{ fontSize: 'clamp(5.2rem, 24vw, 32rem)' }}
            aria-label="Maestro"
          >
            {LETTERS.map((l, i) => (
              <span key={i} data-letter className="inline-block" aria-hidden>
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 60, filter: 'blur(34px)' }}
                  animate={
                    state === 'show'
                      ? { opacity: 1, y: 0, filter: `blur(${BLUR[i]}px)` }
                      : { opacity: 0, y: 60, filter: 'blur(34px)' }
                  }
                  transition={{ duration: 1.5, delay: 0.1 + i * 0.09, ease: easings.expoOut }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>
      </div>

      {/* ─── Camada 3 · Luz azul (fallback CSS + WebGL) ─── */}
      <motion.div
        aria-hidden
        style={{ x: lightX, y: lightY }}
        className="pointer-events-none absolute inset-0 z-[15]"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 0.5 }}
        >
          {/* halo central */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(45% 40% at 50% 55%, rgba(47,107,255,0.16), transparent 70%)',
            }}
          />
          {/* fachos nas bordas (motion blur azul) */}
          {[
            { left: '-1%', w: '11vw' },
            { right: '1%', w: '10vw' },
          ].map((s, i) => (
            <div
              key={i}
              data-streak
              className="absolute top-[47%] h-[62%]"
              style={{
                left: s.left,
                right: s.right,
                width: s.w,
                background:
                  'linear-gradient(to bottom, rgba(47,107,255,0.95) 0%, rgba(47,107,255,0.55) 35%, rgba(47,107,255,0.15) 75%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, #000 35%, #000 65%, transparent)',
                maskImage: 'linear-gradient(to right, transparent, #000 35%, #000 65%, transparent)',
              }}
            />
          ))}
          {/* brilho junto à legenda */}
          <div
            className="absolute right-[6%] top-[47%] h-[10vw] w-[16vw] max-w-[260px]"
            style={{
              background: 'radial-gradient(closest-side, rgba(47,107,255,0.4), transparent)',
            }}
          />
        </motion.div>
        {webgl && (
          <Suspense fallback={null}>
            <HeroGlow active={inView && ready} />
          </Suspense>
        )}
      </motion.div>

      {/* ─── Legenda "design" ─── */}
      <motion.div
        data-design
        initial={{ opacity: 0, x: 20 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1.2, delay: 1.4, ease: easings.expoOut }}
        className="absolute right-[7%] top-[63%] z-30 font-display font-light lowercase tracking-[0.04em] text-ink/80 md:right-auto md:left-[calc(50%+15vw)] md:top-[56%]"
        style={{ fontSize: 'clamp(1rem, 2vw, 2.1rem)' }}
      >
        design
      </motion.div>

      {/* ─── Camada 4 · Figura nítida ─── */}
      <motion.div
        aria-hidden={false}
        style={{ x: figX, y: figY, rotateY: figRotY, rotateX: figRotX, transformStyle: 'preserve-3d' }}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center"
      >
        <motion.div
          initial={{ y: '14%', opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.7, ease: easings.expoOut }}
        >
          <div data-figure className="will-change-transform">
            <Figure priority className="h-[56svh] w-auto max-w-none md:h-[86svh]" />
          </div>
        </motion.div>
      </motion.div>

      {/* ─── UI de rodapé ─── */}
      <div
        data-hero-ui
        className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-5 pb-6 font-display text-[0.7rem] uppercase tracking-[0.28em] text-ink/70 sm:px-8 lg:px-12"
      >
        <p className="max-w-[12rem] leading-relaxed">
          Branding · Interface
          <br />
          Motion · Direção de arte
        </p>
        <div className="flex flex-col items-center gap-3">
          <span className="[writing-mode:vertical-rl]">Scroll</span>
          <span className="scroll-line block h-10 w-px bg-ink/60" />
        </div>
        <p className="hidden max-w-[12rem] text-right leading-relaxed sm:block">
          Estúdio criativo
          <br />
          Est. 2016 — São Paulo
        </p>
      </div>

      {/* Escurecimento progressivo enquanto a próxima seção sobe */}
      <div data-hero-fade aria-hidden className="pointer-events-none absolute inset-0 z-40 bg-ink opacity-0" />
    </section>
  );
}
