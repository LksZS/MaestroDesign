import { useEffect, useState } from 'react';
import { AnimatePresence, motion, animate } from 'framer-motion';
import Figure from './Figure';
import { useLenis } from '../providers/LenisProvider';
import { easings } from '../theme/tokens';

const LETTERS = 'MAESTRO'.split('');

/**
 * Preloader cinematográfico: "MAESTRO" se revela (blur → nítido),
 * depois a figura sobe por máscara, e a cortina abre para o hero.
 * `onStart` dispara quando a cortina começa a abrir (hero inicia sua entrada).
 */
export default function Preloader({ onStart }: { onStart: () => void }) {
  const lenis = useLenis();
  const [visible, setVisible] = useState(true);
  const [figure, setFigure] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale = reduce ? 0.25 : 1;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';

    const counter = animate(0, 100, {
      duration: 3 * scale,
      ease: 'easeInOut',
      onUpdate: (v) => setCount(Math.round(v)),
    });
    const t1 = setTimeout(() => setFigure(true), 1500 * scale);
    const t2 = setTimeout(() => {
      setVisible(false);
      onStart();
    }, 3400 * scale);
    const t3 = setTimeout(() => {
      document.documentElement.style.overflow = '';
      lenis?.start();
    }, 4400 * scale);

    return () => {
      counter.stop();
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.documentElement.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-hidden bg-ink text-paper"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 1.1, ease: easings.expoInOut }}
          role="status"
          aria-label="Carregando"
        >
          {/* halo azul */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 60%, rgba(47,107,255,0.35), transparent 70%)',
            }}
          />
          {/* figura — revelada por máscara depois das letras */}
          <motion.div
            aria-hidden
            className="absolute bottom-0 flex justify-center"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: 40 }}
            animate={figure ? { clipPath: 'inset(0% 0% 0% 0%)', y: 0 } : {}}
            transition={{ duration: 1.3, ease: easings.expoOut }}
          >
            <Figure className="h-[62svh] w-auto max-w-none opacity-90 md:h-[78svh]" priority />
          </motion.div>

          {/* MAESTRO */}
          <h1
            className="relative z-10 flex font-display text-[clamp(3rem,15vw,15rem)] font-extrabold leading-none tracking-[-0.04em] mix-blend-difference"
            aria-hidden
          >
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 50, filter: 'blur(28px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, delay: 0.15 + i * 0.09, ease: easings.expoOut }}
              >
                {l}
              </motion.span>
            ))}
          </h1>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 font-display text-xs uppercase tracking-[0.3em] sm:p-10">
            <span className="tabular-nums">{String(count).padStart(3, '0')}</span>
            <span className="lowercase tracking-[0.2em] opacity-70">design</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-10 h-px bg-white/10">
            <div className="h-full origin-left bg-volt" style={{ transform: `scaleX(${count / 100})` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
