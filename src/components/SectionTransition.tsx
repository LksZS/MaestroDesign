import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useMedia';

type Variant = 'clip' | 'curtain' | 'none';
type Tone = 'paper' | 'ink';

/**
 * Wrapper de seção com transição de entrada atrelada ao scroll:
 *  - clip:    a seção "sobe" com cantos arredondados e se expande até 100%
 *  - curtain: cortina que abre do centro + faixa com blur que se dissipa
 *  - none:    sem transição (só a troca de fundo)
 * Também controla a troca de fundo off-white ↔ azul-noite (tone).
 */
export default function SectionTransition({
  id,
  variant = 'clip',
  tone = 'paper',
  className = '',
  children,
}: {
  id?: string;
  variant?: Variant;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] });

  const clipPath = useTransform(scrollYProgress, (p) => {
    if (reduce || variant === 'none' || p >= 0.999) return 'none';
    const a = 1 - p;
    if (variant === 'clip') {
      return `inset(${(12 * a).toFixed(2)}% ${(7 * a).toFixed(2)}% 0% ${(7 * a).toFixed(2)}% round ${(4 * a).toFixed(2)}rem ${(4 * a).toFixed(2)}rem 0 0)`;
    }
    return `inset(0% ${(50 * a).toFixed(2)}% 0% ${(50 * a).toFixed(2)}%)`;
  });
  const blurOpacity = useTransform(scrollYProgress, [0.1, 0.9], [1, 0]);

  const toneClass = tone === 'ink' ? 'bg-ink text-paper' : 'bg-paper text-ink';

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ clipPath }}
      className={`relative z-10 ${toneClass} ${className}`}
    >
      {variant === 'curtain' && !reduce && (
        <motion.div
          aria-hidden
          style={{
            opacity: blurOpacity,
            maskImage: 'linear-gradient(to bottom, #000, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent)',
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[40vh] backdrop-blur-2xl"
        />
      )}
      {children}
    </motion.section>
  );
}
