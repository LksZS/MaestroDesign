import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTransition from '../components/SectionTransition';
import ProjectArt from '../components/ProjectArt';
import GradientText from '../components/GradientText';
import { useMedia, usePrefersReducedMotion } from '../hooks/useMedia';
import { easings } from '../theme/tokens';

gsap.registerPlugin(ScrollTrigger);

// ► Edite os projetos aqui
const PROJECTS = [
  { name: 'Aura', cat: 'Branding', year: '2025' },
  { name: 'Noir', cat: 'Interface · Web', year: '2025' },
  { name: 'Volt', cat: 'Identidade', year: '2024' },
  { name: 'Orbe', cat: 'Direção de arte', year: '2024' },
  { name: 'Kino', cat: 'Motion', year: '2023' },
  { name: 'Solo', cat: 'Campanha', year: '2023' },
];

/**
 * PORTFÓLIO — desktop: pin + translateX atrelado ao scroll vertical (GSAP ScrollTrigger).
 * Mobile / reduced-motion: carrossel nativo com swipe (scroll-snap).
 */
export default function Portfolio() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const wide = useMedia('(min-width: 768px)');
  const horizontal = wide && !reduce;

  useLayoutEffect(() => {
    if (!horizontal || !section.current || !track.current) return;
    const ctx = gsap.context(() => {
      const dist = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, section);
    return () => ctx.revert();
  }, [horizontal]);

  return (
    <SectionTransition id="portfolio" variant="curtain" tone="ink">
      <div
        ref={section}
        className={`relative flex flex-col justify-center bg-ink ${horizontal ? 'h-[100svh] overflow-hidden' : 'py-24'}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(45% 50% at 10% 100%, rgba(47,107,255,0.22), transparent 70%)' }}
        />

        <div
          ref={track}
          className={`relative flex items-center gap-5 px-5 sm:px-8 md:gap-[3vw] lg:px-12 ${
            horizontal ? 'w-max' : 'no-scrollbar snap-x snap-mandatory overflow-x-auto'
          }`}
        >
          {/* Painel de abertura */}
          <div className="w-[82vw] shrink-0 snap-center md:w-[34vw] md:pr-10">
            <p className="mb-6 font-display text-xs uppercase tracking-[0.3em] text-volt-soft">(03) — Portfólio</p>
            <h2 className="font-display text-[clamp(2.6rem,6.4vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              Trabalhos <GradientText onDark>selecionados</GradientText>
            </h2>
            <p className="mt-6 max-w-sm text-white/60">
              {horizontal ? 'Role para percorrer a galeria →' : 'Deslize para o lado →'}
            </p>
          </div>

          {PROJECTS.map((p, i) => (
            <article
              key={p.name}
              className="group w-[78vw] shrink-0 snap-center md:w-[34vw] xl:w-[28vw]"
              data-cursor
              data-cursor-label="Ver"
            >
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.3, ease: easings.expoOut }}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl"
              >
                <div className="absolute inset-0 transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-110">
                  <ProjectArt variant={i} />
                </div>
              </motion.div>
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-display text-[clamp(1.5rem,2.2vw,2.2rem)] font-bold tracking-[-0.03em]">
                  <span className="mr-3 text-sm font-normal text-volt-soft">0{i + 1}</span>
                  {p.name}
                </h3>
                <span className="text-xs uppercase tracking-widest text-white/50">
                  {p.cat} · {p.year}
                </span>
              </div>
            </article>
          ))}
          <div className="w-[8vw] shrink-0" aria-hidden />
        </div>

        {horizontal && (
          <div className="absolute inset-x-12 bottom-8 h-px bg-white/15">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-volt shadow-[0_0_12px_2px_rgba(47,107,255,.8)]" />
          </div>
        )}
      </div>
    </SectionTransition>
  );
}
