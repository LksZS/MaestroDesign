import figureAvif from '../assets/figure.avif';
import figureWebp from '../assets/figure.webp';
import figureSmWebp from '../assets/figure-sm.webp';

/**
 * Personagem (balaclava branca) — recorte com alpha.
 * AVIF → WebP, com srcset (480w / 1100w) e lazy opcional.
 * ► Para trocar a figura: substitua os arquivos em src/assets/figure.*
 */
export default function Figure({
  className = '',
  priority = false,
  alt = 'Figura anônima de balaclava branca — Maestro Design',
}: {
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <picture>
      <source srcSet={figureAvif} type="image/avif" />
      <source srcSet={`${figureSmWebp} 480w, ${figureWebp} 1100w`} sizes="(max-width: 768px) 80vw, 60vw" type="image/webp" />
      <img
        src={figureWebp}
        width={1100}
        height={900}
        alt={alt}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        draggable={false}
        className={className}
      />
    </picture>
  );
}
