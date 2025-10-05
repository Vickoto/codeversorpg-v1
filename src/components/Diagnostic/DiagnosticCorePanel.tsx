'use client';
import { useState, useEffect } from 'react';
import { useDiagnosticCore } from '@/hooks/useDiagnosticCore';

/**
 * Panel visual discreto para mostrar eventos del Diagnostic Core.
 * Colócalo dentro del layout (no flotante absoluto encima de todo).
 */
export default function DiagnosticCorePanel({ monitored = [] }: { monitored?: string[] }) {
  const [logs, setLogs] = useState<string[]>([]);
  const core = useDiagnosticCore({ monitoredComponents: monitored, thresholdRenders: 8, intervalMs: 1200 });

  useEffect(() => {
    // listen to forge-log events (emitted by core)
    const handler = (e: CustomEvent) => {
      const detail = e.detail ?? String(e);
      setLogs((p) => [...p.slice(-18), detail]);
    };
    window.addEventListener('forge-log', handler as EventListener);

    // also pull initial console reports if available
    const initial = core.getRecent();
    if (initial.length > 0) setLogs((p) => [...p, ...initial]);

    return () => window.removeEventListener('forge-log', handler as EventListener);
  }, []);

  return (
    <div className="bg-neutral-900/80 text-white rounded-lg p-3 shadow-md border border-neutral-700 w-full">
      <h4 className="font-semibold text-sm mb-2">Diagnostic Core</h4>
      <div className="text-xs max-h-40 overflow-y-auto space-y-1">
        {logs.length === 0 ? (
          <div className="text-neutral-400">Sin eventos recientes.</div>
        ) : (
          logs.slice().reverse().map((l, i) => (
            <div key={i} className="text-xs border-b border-neutral-800 py-1">
              {l}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
