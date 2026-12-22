import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useMedia';

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Marquee infinito. A velocidade aumenta com a velocidade do scroll.
 * Pausa fora da viewport (useInView) e fica estático com prefers-reduced-motion.
 */
function Marquee({ text, base, outline }: { text: string; base: number; outline: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(vel, [0, 1000], [0, 4], { clamp: false });
  const dir = useRef(base < 0 ? -1 : 1);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    let move = dir.current * Math.abs(base) * (delta / 1000);
    const b = boost.get();
    if (b < 0) dir.current = -Math.sign(base) || -1;
    else if (b > 0) dir.current = Math.sign(base) || 1;
    move += dir.current * move * Math.abs(b);
    baseX.set(baseX.get() + move);
  });

  const item = (
    <span
      className={`px-[2vw] font-display font-extrabold uppercase leading-[0.95] tracking-[-0.04em] ${outline ? 'text-outline' : 'text-paper'}`}
      style={{
        fontSize: 'clamp(4rem, 13vw, 14rem)',
        ['--stroke' as string]: 'rgba(237,238,242,0.55)',
      }}
    >
      {text} <span className="text-volt">✦</span>
    </span>
  );

  return (
    <div ref={ref} className="overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} aria-hidden={i > 0} className="flex">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-ink pb-8 pt-[clamp(4rem,8vw,8rem)] text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 50% at 50% 0%, rgba(47,107,255,0.25), transparent 70%)' }}
      />
      <div className="relative">
        <Marquee text="MAESTRO DESIGN" base={-1.4} outline />
        <Marquee text="MAESTRO DESIGN" base={1.4} outline={false} />
      </div>
      <div className="relative mt-14 flex flex-col items-start justify-between gap-6 px-5 text-xs uppercase tracking-[0.2em] text-white/50 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p>© 2026 Maestro Design. Todos os direitos reservados.</p>
        <ul className="flex gap-6">
          {['Instagram', 'Behance', 'LinkedIn'].map((l) => (
            <li key={l}>
              <a href="#" className="transition-colors hover:text-volt-soft">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
