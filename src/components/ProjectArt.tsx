import Figure from './Figure';

/**
 * Peças do portfólio geradas em CSS/SVG (leves, sem imagens pesadas).
 * ► Para usar fotos reais: troque o retorno por <img src=... srcSet=... loading="lazy" />
 *   (AVIF/WebP) mantendo o container absolute inset-0.
 */
export default function ProjectArt({ variant }: { variant: number }) {
  switch (variant) {
    case 0: // AURA
      return (
        <div className="absolute inset-0" style={{ background: 'radial-gradient(80% 70% at 30% 80%, #2f6bff, #0b1030 70%)' }}>
          <span className="text-outline absolute -bottom-[8%] -left-[4%] font-display text-[clamp(14rem,32vw,30rem)] font-extrabold leading-none" style={{ ['--stroke' as string]: 'rgba(255,255,255,0.55)' }}>
            A
          </span>
          <div className="absolute right-[12%] top-[14%] h-24 w-24 rounded-full bg-white/90 blur-[2px]" />
        </div>
      );
    case 1: // NOIR
      return (
        <div className="absolute inset-0 bg-[#0b1030]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgba(127,166,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(127,166,255,.25) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
          <div className="absolute left-1/2 top-1/2 h-[60%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt-soft/70" />
          <div className="absolute left-1/2 top-1/2 h-[34%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/90 shadow-[0_0_80px_20px_rgba(47,107,255,.6)]" />
        </div>
      );
    case 2: // VOLT
      return (
        <div className="absolute inset-0 bg-volt">
          <div className="absolute inset-[14%] bg-paper" style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0, 78% 0, 50% 52%, 22% 0)' }} />
          <div className="absolute bottom-[8%] right-[8%] font-display text-xs uppercase tracking-[0.3em] text-white/80">Volt®</div>
        </div>
      );
    case 3: // ORBE
      return (
        <div className="absolute inset-0 bg-paper-deep">
          {[90, 68, 46, 24].map((s, i) => (
            <div
              key={s}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/50"
              style={{ width: `${s}%`, aspectRatio: '1', background: i === 3 ? '#0b1030' : 'transparent' }}
            />
          ))}
          <div className="absolute left-[62%] top-[26%] h-5 w-5 rounded-full bg-volt shadow-[0_0_30px_8px_rgba(47,107,255,.7)]" />
        </div>
      );
    case 4: // KINO
      return (
        <div
          className="absolute inset-0"
          style={{ background: 'repeating-linear-gradient(90deg,#0b1030 0 14px,#161c4a 14px 28px)' }}
        >
          <div className="absolute inset-y-0 left-[34%] w-[16%] bg-gradient-to-b from-volt via-volt/80 to-transparent" />
          <div className="absolute inset-y-0 left-[54%] w-[3%] bg-white/80" />
          <span className="absolute bottom-[6%] left-[6%] font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none text-paper">KINO</span>
        </div>
      );
    default: // SOLO — a figura
      return (
        <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(160deg,#eef0f6,#cfd5e6)' }}>
          <span className="text-outline absolute -top-[4%] left-1/2 -translate-x-1/2 font-display text-[clamp(10rem,24vw,22rem)] font-extrabold leading-none" style={{ ['--stroke' as string]: 'rgba(11,16,48,.18)' }}>
            SOLO
          </span>
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            <Figure className="h-[78%] w-auto max-w-none" alt="Figura Maestro — projeto Solo" />
          </div>
        </div>
      );
  }
}
