import { useSyncExternalStore } from 'react';

/** Assina uma media query de forma segura (SSR-safe) */
export function useMedia(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', cb);
      return () => mql.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useIsTouch = () => useMedia('(hover: none), (pointer: coarse)');
export const usePrefersReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
export const useIsDesktop = () => useMedia('(min-width: 1024px)');
