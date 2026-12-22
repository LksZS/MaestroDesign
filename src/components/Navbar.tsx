import { motion } from 'framer-motion';
import { scrollToId, useLenis } from '../providers/LenisProvider';
import { easings } from '../theme/tokens';

const LINKS = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'portfolio', label: 'Trabalhos' },
  { id: 'processo', label: 'Processo' },
  { id: 'contato', label: 'Contato' },
];

/** Navbar com mix-blend-difference: legível sobre fundos claros e escuros */
export default function Navbar({ ready }: { ready: boolean }) {
  const lenis = useLenis();
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(lenis, id);
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: easings.expoOut, delay: 0.5 }}
      className="fixed inset-x-0 top-0 z-[80] flex items-center justify-between px-5 py-5 text-white mix-blend-difference sm:px-8 lg:px-12"
    >
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="flex items-baseline gap-2 font-display text-lg font-extrabold tracking-tight"
        aria-label="Maestro Design — topo"
      >
        MAESTRO<span className="text-xs font-light lowercase tracking-wider opacity-80">design</span>
      </a>

      <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={go(l.id)}
            className="group relative font-display text-sm uppercase tracking-[0.18em]"
          >
            {l.label}
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100" />
          </a>
        ))}
      </nav>

      <a
        href="#contato"
        onClick={go('contato')}
        className="rounded-full border border-white/70 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] md:hidden"
      >
        Contato
      </a>
    </motion.header>
  );
}
