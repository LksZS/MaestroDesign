import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import SectionTransition from '../components/SectionTransition';
import BlurReveal from '../components/BlurReveal';

// ► Edite as etapas aqui
const STEPS = [
  { n: '01', title: 'Escuta', text: 'Imersão no negócio, no público e no que ainda não foi dito. Entendemos antes de desenhar.' },
  { n: '02', title: 'Estratégia', text: 'Posicionamento, narrativa e direção criativa. O mapa da partitura inteira.' },
  { n: '03', title: 'Design', text: 'Identidade, interface e sistema visual — explorados, lapidados e testados no mundo real.' },
  { n: '04', title: 'Motion & Código', text: 'Animação, 3D e front-end performático dão vida e ritmo a cada interação.' },
  { n: '05', title: 'Entrega & Evolução', text: 'Guidelines, handoff e acompanhamento contínuo para a marca seguir afinada.' },
];

function Step({
  step,
  index,
  total,
  progress,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const t = index / (total - 1);
  const active = useTransform(progress, [t - 0.12, t], [0, 1]);
  const opacity = useTransform(active, [0, 1], [0.25, 1]);
  const x = useTransform(active, [0, 1], [24, 0]);
  const scale = useTransform(active, [0, 1], [0.6, 1]);

  return (
    <li className="relative pb-24 pl-14 last:pb-0 md:pl-24">
      <motion.span
        aria-hidden
        style={{ scale, opacity }}
        className="absolute left-0 top-2 flex h-[2.1rem] w-[2.1rem] -translate-x-1/2 items-center justify-center rounded-full bg-volt shadow-[0_0_0_6px_rgba(47,107,255,0.18),0_0_30px_6px_rgba(47,107,255,0.55)]"
      >
        <span className="h-2 w-2 rounded-full bg-white" />
      </motion.span>
      <motion.div style={{ opacity, x }}>
        <span className="font-display text-sm tracking-[0.3em] text-volt">{step.n}</span>
        <h3 className="mt-2 font-display text-[clamp(2rem,4.5vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em]">
          {step.title}
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink/65">{step.text}</p>
      </motion.div>
    </li>
  );
}

export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.65', 'end 0.55'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <SectionTransition id="processo" variant="clip" tone="paper" className="px-5 py-[clamp(6rem,14vw,14rem)] sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-6 font-display text-xs uppercase tracking-[0.3em] text-volt">(04) — Processo</p>
          <BlurReveal
            text="Do silêncio à sinfonia."
            className="font-display text-[clamp(2.6rem,6.4vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          />
        </div>

        <div className="relative ml-4 md:ml-8">
          {/* trilho + linha azul que se desenha com o scroll */}
          <div aria-hidden className="absolute bottom-2 left-0 top-4 w-px -translate-x-1/2 bg-ink/15" />
          <motion.div
            aria-hidden
            style={{ scaleY: smooth }}
            className="absolute bottom-2 left-0 top-4 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-volt via-volt to-volt-soft shadow-[0_0_18px_3px_rgba(47,107,255,0.7)]"
          />
          <ol ref={list} className="relative">
            {STEPS.map((s, i) => (
              <Step key={s.n} step={s} index={i} total={STEPS.length} progress={smooth} />
            ))}
          </ol>
        </div>
      </div>
    </SectionTransition>
  );
}
