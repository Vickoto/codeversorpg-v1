// 'use client' no es obligatorio aquí si lo importas desde componentes client
'use client';
import { useRef, useEffect } from 'react';

/**
 * useRenderCounter(name)
 * Hook ligero para contar renders de un componente.
 * Debes añadirlo solo en los componentes que quieras monitorear.
 *
 * Ejemplo:
 *  const renders = useRenderCounter('CombatStatsPanel');
 */
export function useRenderCounter(name: string) {
  const ref = useRef<number>(0);

  // increment on every render
  ref.current += 1;

  useEffect(() => {
    // expose count for Diagnostic Core via window.__RENDER_COUNTS__
    if (!(window as any).__RENDER_COUNTS__) (window as any).__RENDER_COUNTS__ = {};
    (window as any).__RENDER_COUNTS__[name] = ref.current;

    // don't cleanup the export so others can read the latest count
    // but keep a small timeout to avoid leak growth
    const t = setTimeout(() => {
      // no-op, just allow count to settle
    }, 5000);

    return () => clearTimeout(t);
  });

  return ref.current;
}
