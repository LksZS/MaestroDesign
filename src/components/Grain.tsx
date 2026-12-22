import { useMedia } from '../hooks/useMedia';

/** Grain animado sutil. Desativado no mobile (<md) e com prefers-reduced-motion. */
export default function Grain() {
  const isDesktop = useMedia('(min-width: 768px)');
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  if (!isDesktop || reduce) return null;
  return <div aria-hidden className="grain" />;
}
