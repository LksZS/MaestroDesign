import type { ReactNode } from 'react';

/** Texto com gradiente azul animado. `onDark` usa a versão clara para fundos azul-noite. */
export default function GradientText({
  children,
  onDark = false,
  className = '',
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return <span className={`gradient-text ${onDark ? 'gradient-text-light' : ''} ${className}`}>{children}</span>;
}
