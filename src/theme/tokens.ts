/**
 * ──────────────────────────────────────────────────────────────
 *  MAESTRO DESIGN — TOKENS DO TEMA (fonte única da identidade)
 * ──────────────────────────────────────────────────────────────
 *  ► AJUSTE A IDENTIDADE VISUAL AQUI.
 *  Os mesmos valores de cor/fonte estão espelhados em `src/index.css`
 *  (bloco @theme) para virarem utilitários Tailwind (bg-paper, text-ink…).
 *  Se mudar uma cor aqui, mude lá também.
 */

export const colors = {
  paper: '#EDEEF2', // fundo off-white / cinza claro
  paperDeep: '#DDE0E8',
  ink: '#0B1030', // azul-noite — tipografia principal e seções escuras
  inkSoft: '#161C4A',
  volt: '#2F6BFF', // azul elétrico — halos, fachos, glows
  voltSoft: '#7FA6FF',
} as const;

export const fonts = {
  // Máximo de 2 famílias (performance). Trocar também no @font-face do CSS.
  display: '"Outfit Variable", "Outfit", system-ui, sans-serif',
  body: '"Inter Variable", "Inter", system-ui, sans-serif',
} as const;

/** Tipografia fluida com clamp(min, preferido, max) */
export const type = {
  hero: 'clamp(5.2rem, 24vw, 32rem)',
  giant: 'clamp(7rem, 30vw, 44rem)',
  h1: 'clamp(2.6rem, 7vw, 7rem)',
  h2: 'clamp(2rem, 5vw, 5rem)',
  manifesto: 'clamp(1.9rem, 5.2vw, 5.6rem)',
  body: 'clamp(1rem, 1.1vw, 1.2rem)',
} as const;

export const spacing = {
  gutter: 'clamp(1.25rem, 4vw, 4rem)',
  section: 'clamp(6rem, 14vw, 14rem)',
} as const;

/** Curvas de easing (cubic-bezier) usadas em todo o site */
export const easings = {
  expoOut: [0.16, 1, 0.3, 1] as [number, number, number, number],
  expoInOut: [0.87, 0, 0.13, 1] as [number, number, number, number],
  smooth: [0.65, 0, 0.35, 1] as [number, number, number, number],
} as const;

export const durations = {
  fast: 0.4,
  base: 0.9,
  slow: 1.4,
} as const;
