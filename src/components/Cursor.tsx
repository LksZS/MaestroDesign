import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMedia } from '../hooks/useMedia';

type CursorState = 'idle' | 'link' | 'label' | 'down';

/**
 * Cursor customizado: ponto + anel + glow azul.
 * Muda de estado sobre a, button, input e [data-cursor].
 * Use data-cursor-label="Ver" para exibir um texto dentro do anel.
 * Só é montado com mouse (hover: hover) — nunca em mobile.
 */
export default function Cursor() {
  const enabled = useMedia('(hover: hover) and (pointer: fine)');
  const [state, setState] = useState<CursorState>('idle');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const dotX = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 180, damping: 20, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 180, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('custom-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        'a,button,input,textarea,[data-cursor]',
      );
      if (!t) {
        setState('idle');
        setLabel('');
        return;
      }
      const l = t.dataset.cursorLabel;
      setLabel(l ?? '');
      setState(l ? 'label' : 'link');
    };
    const down = () => setState((s) => (s === 'idle' ? 'down' : s));
    const up = () => setState((s) => (s === 'down' ? 'idle' : s));
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseover', over, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      document.documentElement.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('mouseover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringScale = state === 'label' ? 2.6 : state === 'link' ? 1.7 : state === 'down' ? 0.7 : 1;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Glow azul (gradiente radial — sem filter, barato) */}
      <motion.div
        className="absolute left-0 top-0 h-[260px] w-[260px] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(47,107,255,0.30) 0%, rgba(47,107,255,0.10) 40%, transparent 70%)',
        }}
        animate={{ scale: state === 'idle' ? 0.8 : 1.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Anel */}
      <motion.div
        className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-volt"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: ringScale,
          backgroundColor: state === 'label' ? 'rgba(47,107,255,0.92)' : 'rgba(47,107,255,0)',
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <span
          className="font-display text-[7px] font-semibold uppercase tracking-widest text-white transition-opacity duration-200"
          style={{ opacity: state === 'label' ? 1 : 0 }}
        >
          {label}
        </span>
      </motion.div>
      {/* Ponto */}
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: state === 'idle' || state === 'down' ? 1 : 0 }}
      />
    </div>
  );
}
