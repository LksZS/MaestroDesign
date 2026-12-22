import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import SectionTransition from '../components/SectionTransition';

// ► Edite o texto do manifesto aqui. Palavras em HIGHLIGHT acendem em azul.
const TEXT =
  'Não desenhamos apenas marcas. Regemos identidades, sistemas e experiências como uma orquestra — cada detalhe afinado, cada silêncio intencional, cada pixel em seu compasso.';
const HIGHLIGHT = new Set(['identidades,', 'orquestra', 'afinado,', 'intencional,']);

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const hl = HIGHLIGHT.has(word.toLowerCase().replace('—', ''));
  const opacity = useTransform(progress, range, [0.14, 1]);
  const color = useTransform(progress, range, ['#3b4378', hl ? '#6d97ff' : '#edeef2']);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity, color }} className="inline-block">
        {word}
      </motion.span>
    </span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const words = TEXT.split(' ');

  return (
    <SectionTransition id="manifesto" variant="clip" tone="ink">
      {/* halo azul de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 40% at 85% 20%, rgba(47,107,255,0.22), transparent 70%), radial-gradient(40% 40% at 5% 90%, rgba(47,107,255,0.14), transparent 70%)',
        }}
      />
      <div ref={ref} className="relative h-[240svh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center px-5 sm:px-8 lg:px-12">
          <p className="mb-8 font-display text-xs uppercase tracking-[0.3em] text-volt-soft">(01) — Manifesto</p>
          <p
            className="max-w-[18ch] font-display font-semibold leading-[1.04] tracking-[-0.03em] sm:max-w-[22ch] lg:max-w-[26ch]"
            style={{ fontSize: 'clamp(1.9rem, 5.2vw, 5.6rem)' }}
          >
            {words.map((w, i) => {
              const start = (i / words.length) * 0.85;
              return <Word key={i} word={w} range={[start, start + 0.12]} progress={scrollYProgress} />;
            })}
          </p>
        </div>
      </div>
    </SectionTransition>
  );
}
