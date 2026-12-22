import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import SectionTransition from '../components/SectionTransition';
import GradientText from '../components/GradientText';
import { usePrefersReducedMotion } from '../hooks/useMedia';

// ► Edite os números aqui
const STATS = [
  { value: 180, suffix: '+', label: 'Projetos entregues' },
  { value: 64, suffix: '', label: 'Marcas regidas' },
  { value: 23, suffix: '', label: 'Prêmios de design' },
  { value: 97, suffix: '%', label: 'Clientes recorrentes' },
];

/** Contador animado ao entrar na viewport (escreve direto no DOM, sem re-render) */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = String(value);
      return;
    }
    if (!inView) return;
    const c = animate(0, value, {
      duration: 2.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => c.stop();
  }, [inView, value, reduce]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

export default function Numbers() {
  return (
    <SectionTransition id="numeros" variant="curtain" tone="ink" className="overflow-hidden px-5 py-[clamp(6rem,12vw,12rem)] sm:px-8 lg:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(55% 60% at 50% 120%, rgba(47,107,255,0.45), transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-[1600px]">
        <p className="mb-14 font-display text-xs uppercase tracking-[0.3em] text-volt-soft">(05) — Números</p>
        <dl className="grid grid-cols-2 gap-y-16 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`border-l border-white/15 pl-5 sm:pl-8 ${i % 2 === 0 ? '' : ''}`}>
              <dd className="font-display text-[clamp(3.2rem,9vw,9rem)] font-extrabold leading-none tracking-[-0.05em]">
                <GradientText onDark>
                  <Counter value={s.value} suffix={s.suffix} />
                </GradientText>
              </dd>
              <dt className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60 sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </SectionTransition>
  );
}
